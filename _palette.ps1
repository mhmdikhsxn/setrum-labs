$files = @(
  'c:\tka\src\components\StatsView.tsx',
  'c:\tka\src\components\PesertaView.tsx',
  'c:\tka\src\components\InfoView.tsx',
  'c:\tka\src\app\details\[slug]\page.tsx',
  'c:\tka\src\components\StudentDetailModal.tsx',
  'c:\tka\src\components\CategoryBadge.tsx'
)
foreach ($f in $files) {
  $c = Get-Content -LiteralPath $f -Raw
  $c = $c.Replace('#f4f4f5','#f5f7fa').Replace('#a1a1aa','#9aa3b2').Replace('#111111','#07080b').Replace('#181818','#1b1b1b').Replace('#222222','#151922').Replace('#141414','#0c0e13').Replace('#262626','#151922').Replace('#2c2c2c','rgba(255,255,255,0.1)').Replace('#1e1e1e','#151922').Replace('#2a2a2a','#1c1f28')
  Set-Content -LiteralPath $f -Value $c -NoNewline
}
Write-Output 'DONE'