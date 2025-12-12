# Save this as fix-exports.ps1 or paste into PowerShell and run
$paths = @(".\src\pages", ".\src\components")
$files = @()
foreach ($p in $paths) {
  if (Test-Path $p) {
    $files += Get-ChildItem -Path $p -Filter *.jsx -Recurse -File
  }
}
if ($files.Count -eq 0) {
  Write-Host "No .jsx files found in src/pages or src/components. Adjust paths if needed."
  return
}

foreach ($f in $files) {
  $text = Get-Content $f.FullName -Raw
  # skip if already has export default
  if ($text -match "export\s+default") {
    Write-Host "SKIP (already has export default): $($f.FullName)"
    continue
  }
  # find first top-level function name: function Name(
  $m = [regex]::Match($text, '^\s*function\s+([A-Z][A-Za-z0-9_]*)\s*\(', [System.Text.RegularExpressions.RegexOptions]::Multiline)
  if (-not $m.Success) {
    Write-Host "NO top-level function found (skipping): $($f.FullName)"
    continue
  }
  $name = $m.Groups[1].Value
  Write-Host "ADDING export default $name; to $($f.FullName)"
  # backup
  Copy-Item -Path $f.FullName -Destination ($f.FullName + ".bak") -Force
  # append export default line at end
  Add-Content -Path $f.FullName -Value "`n`nexport default $name;"
}
Write-Host "Done. Backups created with .bak extension. Please run app and check console for remaining errors."
