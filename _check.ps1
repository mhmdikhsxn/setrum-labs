$lines = Get-Content -LiteralPath 'c:\tka\src\components\HomeView.tsx'
Write-Output ('COUNT=' + $lines.Count)
Write-Output ($lines[240..247] -join ' | ')
Write-Output '---RAW TAIL---'
$lines = Get-Content -LiteralPath 'c:\tka\src\components\HomeView.tsx'
Write-Output ('COUNT=' + $lines.Count)
for ($i = 320; $i -lt $lines.Count; $i++) {
  Write-Output ("{0}: {1}" -f ($i + 1), $lines[$i])
}