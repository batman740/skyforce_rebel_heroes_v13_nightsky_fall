# Run from your "ghj" folder:  powershell -ExecutionPolicy Bypass -File ..\<this-folder>\update-android.ps1
$src = $PSScriptRoot
$dst = Join-Path (Get-Location) 'ghj.www'
if (-not (Test-Path $dst)) { Write-Host 'ERROR: run this from the ghj folder (ghj.www not found).' -ForegroundColor Red; exit 1 }
Get-ChildItem $dst -File | Remove-Item -Force
Copy-Item "$src\index.html","$src\manifest.webmanifest","$src\icon-192.png","$src\icon-512.png" $dst -Force
Copy-Item "$src\*.js" $dst -Force
Copy-Item "$src\fonts" $dst -Recurse -Force
Copy-Item "$src\vendor" $dst -Recurse -Force
$build = (Select-String -Path "$dst\index.html" -Pattern 'BUILD-ID: (\S+)').Matches.Groups[1].Value
Write-Host "Copied game build: $build" -ForegroundColor Green
$g = Join-Path (Get-Location) 'android\app\build.gradle'
if (Test-Path $g) {
  $t = Get-Content $g -Raw
  $m = [regex]::Match($t, 'versionCode\s+(\d+)')
  if ($m.Success) { $n = [int]$m.Groups[1].Value + 1; $t = $t -replace 'versionCode\s+\d+', "versionCode $n"; Set-Content $g $t -NoNewline; Write-Host "versionCode is now $n" -ForegroundColor Green }
}
Copy-Item "$src\capacitor-assets" (Join-Path (Get-Location) 'assets') -Recurse -Force
npx capacitor-assets generate --android
npx cap sync
Write-Host 'Done. Now run: npx cap open android  (then press the green Run button)' -ForegroundColor Cyan
