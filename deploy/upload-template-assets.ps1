[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('development', 'staging', 'production')]
    [string]$Target,
    [switch]$Apply,
    [string]$PublisherEnv,
    [string]$ConfirmProduction
)

$ErrorActionPreference = 'Stop'
$repoRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
if (-not $PublisherEnv) { $PublisherEnv = ".env.publisher.$Target" }
$publisherPath = if ([System.IO.Path]::IsPathRooted($PublisherEnv)) { $PublisherEnv } else { Join-Path $repoRoot $PublisherEnv }
if (-not (Test-Path -LiteralPath $publisherPath -PathType Leaf)) {
    throw "Publisher env not found: $publisherPath. Create it from deploy/$Target/publisher.env.example without overwriting an existing secret file."
}
if ($Target -eq 'production' -and $Apply -and $ConfirmProduction -ne 'weddingletter.id') {
    throw 'Production upload requires -ConfirmProduction weddingletter.id'
}

function Invoke-Catalog([string[]]$CatalogArguments) {
    & npm.cmd @CatalogArguments
    if ($LASTEXITCODE -ne 0) { throw "Catalog command failed (exit $LASTEXITCODE); stopped before the next step." }
}

Push-Location $repoRoot
try {
    $packet = Join-Path $repoRoot 'output/template-asset-migration/assets-only.json'
    Invoke-Catalog -CatalogArguments @('run', 'catalog:assets', '--workspace', 'apps/api')
    Invoke-Catalog -CatalogArguments @('run', 'catalog:check', '--workspace', 'apps/api', '--', '--file', $packet)
    $destination = @('--file', $packet, '--publisher-env', $publisherPath, '--target', $Target)
    if ($Apply) {
        $destination += '--apply'
        if ($Target -eq 'production') { $destination += @('--confirm-production', 'weddingletter.id') }
    }
    Invoke-Catalog -CatalogArguments (@('run', 'catalog:sync', '--workspace', 'apps/api', '--') + $destination)
    if ($Apply) {
        Invoke-Catalog -CatalogArguments (@('run', 'catalog:verify', '--workspace', 'apps/api', '--') + $destination)
        Write-Output "Asset upload and verification finished for $Target. No catalog metadata was published."
    } else {
        Write-Output 'Dry run complete. No bucket or database was changed. Add -Apply to upload.'
    }
} finally {
    Pop-Location
}
