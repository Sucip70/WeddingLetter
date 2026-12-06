const SELECTOR = '.wl-reveal:not(.is-in)';

// Editor updates can insert reveal targets after the initial render (e.g. a
// paragraph becomes yearly articles). Observe those nodes without replaying
// elements that have already appeared or rescanning on every text edit/tick.
export function observeRevealElements(root: HTMLElement, { enabled, embedded }: { enabled: boolean; embedded: boolean }) {
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = enabled && !reduced && typeof IntersectionObserver === 'function';
  const pending = new Set<Element>();
  const io: IntersectionObserver | null = animate ? new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      pending.delete(entry.target);
      io?.unobserve(entry.target);
    }
  }, { root: embedded ? root : null, threshold: 0.1, rootMargin: '0px 0px -5% 0px' }) : null;

  const register = (element: Element) => {
    if (!element.matches(SELECTOR) || !root.contains(element) || pending.has(element)) return;
    if (io) { pending.add(element); io.observe(element); }
    else element.classList.add('is-in');
  };
  const visit = (node: Node, callback: (element: Element) => void) => {
    if (node.nodeType !== 1) return;
    const element = node as Element;
    callback(element);
    element.querySelectorAll('.wl-reveal').forEach(callback);
  };
  root.querySelectorAll(SELECTOR).forEach(register);
  const mutations = typeof MutationObserver === 'function' ? new MutationObserver((records) => {
    for (const record of records) record.removedNodes.forEach(node => visit(node, element => {
      if (pending.delete(element)) io?.unobserve(element);
    }));
    for (const record of records) record.addedNodes.forEach(node => visit(node, register));
  }) : null;
  mutations?.observe(root, { childList: true, subtree: true });
  return () => { mutations?.disconnect(); io?.disconnect(); pending.clear(); };
}
