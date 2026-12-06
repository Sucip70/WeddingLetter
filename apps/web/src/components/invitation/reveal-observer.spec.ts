import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { observeRevealElements } from './reveal-observer';

class ElementStub {
  nodeType = 1;
  children: ElementStub[] = [];
  classes: Set<string>;
  constructor(...classes: string[]) { this.classes = new Set(classes); }
  classList = { add: (name: string) => { this.classes.add(name); }, contains: (name: string) => this.classes.has(name) };
  matches(selector: string) { return this.classes.has('wl-reveal') && (!selector.includes(':not') || !this.classes.has('is-in')); }
  querySelectorAll(selector: string): ElementStub[] { return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]); }
  contains(element: ElementStub): boolean { return this === element || this.children.some(child => child.contains(element)); }
}
const asRoot = (root: ElementStub) => root as unknown as HTMLElement;
let intersect: (entries: { target: ElementStub; isIntersecting: boolean }[]) => void;
let mutate: (records: { addedNodes: unknown[]; removedNodes: unknown[] }[]) => void;
const io = { observe: vi.fn(), unobserve: vi.fn(), disconnect: vi.fn() };
const mo = { observe: vi.fn(), disconnect: vi.fn() };

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })));
  vi.stubGlobal('IntersectionObserver', vi.fn(function(callback) { intersect = callback; return io; }));
  vi.stubGlobal('MutationObserver', vi.fn(function(callback) { mutate = callback; return mo; }));
});
afterEach(() => vi.unstubAllGlobals());

describe('dynamic invitation reveals', () => {
  it('observes existing targets and retains the current embedded animation settings', () => {
    const root = new ElementStub(), article = new ElementStub('wl-reveal'); root.children.push(article);
    observeRevealElements(asRoot(root), { enabled: true, embedded: true });
    expect(io.observe).toHaveBeenCalledWith(article);
    expect(IntersectionObserver).toHaveBeenCalledWith(expect.any(Function), { root, threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    intersect([{ target: article, isIntersecting: true }]);
    expect(article.classList.contains('is-in')).toBe(true);
    expect(io.unobserve).toHaveBeenCalledWith(article);
  });
  it('registers yearly articles inserted after a plain story was rendered', () => {
    const root = new ElementStub();
    observeRevealElements(asRoot(root), { enabled: true, embedded: false });
    const list = new ElementStub(), first = new ElementStub('wl-reveal'), second = new ElementStub('wl-reveal');
    list.children.push(first, second); root.children.push(list);
    mutate([{ addedNodes: [list], removedNodes: [] }]);
    expect(io.observe.mock.calls.map(([el]) => el)).toEqual([first, second]);
    intersect([{ target: first, isIntersecting: true }, { target: second, isIntersecting: true }]);
    expect([first, second].every(el => el.classList.contains('is-in'))).toBe(true);
  });
  it('observes appended years once without hiding or replaying an existing year', () => {
    const root = new ElementStub(), first = new ElementStub('wl-reveal', 'is-in'); root.children.push(first);
    observeRevealElements(asRoot(root), { enabled: true, embedded: true });
    const next = new ElementStub('wl-reveal'); root.children.push(next);
    mutate([{ addedNodes: [next], removedNodes: [] }]);
    mutate([{ addedNodes: [next], removedNodes: [] }]);
    expect(io.observe).toHaveBeenCalledTimes(1);
    expect(first.classList.contains('is-in')).toBe(true);
  });
  it('unobserves removed articles and ignores text-only edits/countdown ticks', () => {
    const root = new ElementStub(), article = new ElementStub('wl-reveal'); root.children.push(article);
    observeRevealElements(asRoot(root), { enabled: true, embedded: true });
    root.children = [];
    mutate([{ addedNodes: [{ nodeType: 3 }], removedNodes: [article] }]);
    expect(io.unobserve).toHaveBeenCalledWith(article);
    expect(io.observe).toHaveBeenCalledTimes(1);
    expect(mo.observe).toHaveBeenCalledWith(root, { childList: true, subtree: true });
  });
  it.each(['disabled', 'reduced-motion', 'unsupported'] as const)('keeps initial and newly inserted content visible with %s animations', mode => {
    if (mode === 'reduced-motion') vi.stubGlobal('matchMedia', () => ({ matches: true }));
    if (mode === 'unsupported') vi.stubGlobal('IntersectionObserver', undefined);
    const root = new ElementStub(), first = new ElementStub('wl-reveal'); root.children.push(first);
    observeRevealElements(asRoot(root), { enabled: mode !== 'disabled', embedded: false });
    const next = new ElementStub('wl-reveal'); root.children.push(next);
    mutate([{ addedNodes: [next], removedNodes: [] }]);
    expect(first.classList.contains('is-in')).toBe(true);
    expect(next.classList.contains('is-in')).toBe(true);
    expect(io.observe).not.toHaveBeenCalled();
  });
  it('disconnects both observers on cleanup', () => {
    const stop = observeRevealElements(asRoot(new ElementStub()), { enabled: true, embedded: true });
    stop();
    expect(io.disconnect).toHaveBeenCalledOnce(); expect(mo.disconnect).toHaveBeenCalledOnce();
  });
});
