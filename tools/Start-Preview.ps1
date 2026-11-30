# Optional static preview; requires Python 3. No server-side application execution.
$Root = Join-Path $PSScriptRoot '..\website'
$Python = Get-Command python -ErrorAction SilentlyContinue
if (-not $Python) { throw 'Python 3 not found. Open website/index.html directly instead.' }
Write-Host 'Open http://127.0.0.1:8080/ in your browser. Press Ctrl+C to stop.'
& $Python.Source -m http.server 8080 --bind 127.0.0.1 --directory $Root
