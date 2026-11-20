Add-Type -AssemblyName System.Drawing

$srcDir = "C:/Users/trade/.gemini/antigravity/brain/cbe0cd56-8535-4295-ab3b-6687449c74f4/.user_uploaded"
$dstDir = "g:/Projects_and_Code/Antigravity builds/OPTM -Website/optm-ai-health/public/images/clinical"

$beforeSrc = Join-Path $srcDir "media_1795189849411_af0b7217.png"
$afterSrc = Join-Path $srcDir "media_1795189849224_e16d03f9.jpg"

$imgBefore = [System.Drawing.Image]::FromFile($beforeSrc)
$imgAfter = [System.Drawing.Image]::FromFile($afterSrc)

Write-Output "BEFORE Image: $($imgBefore.Width) x $($imgBefore.Height)"
Write-Output "AFTER Image: $($imgAfter.Width) x $($imgAfter.Height)"

$imgBefore.Dispose()
$imgAfter.Dispose()
