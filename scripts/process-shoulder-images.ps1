Add-Type -AssemblyName System.Drawing

$srcDir = "C:/Users/trade/.gemini/antigravity/brain/cbe0cd56-8535-4295-ab3b-6687449c74f4/.user_uploaded"
$dstDir = "g:/Projects_and_Code/Antigravity builds/OPTM -Website/optm-ai-health/public/images/clinical"
$artDir = "C:/Users/trade/.gemini/antigravity/brain/cbe0cd56-8535-4295-ab3b-6687449c74f4"

if (-not (Test-Path $dstDir)) {
    New-Item -ItemType Directory -Path $dstDir -Force
}

$beforeSrc = Join-Path $srcDir "media_1795190097889_e6a5c437.jpg"
$afterSrc = Join-Path $srcDir "media_1795190097778_e6658551.jpg"

$imgBefore = [System.Drawing.Image]::FromFile($beforeSrc)
$imgAfter = [System.Drawing.Image]::FromFile($afterSrc)

Write-Output "BEFORE Image: $($imgBefore.Width) x $($imgBefore.Height)"
Write-Output "AFTER Image: $($imgAfter.Width) x $($imgAfter.Height)"

$imgBefore.Dispose()
$imgAfter.Dispose()

function Resize-Image {
    param (
        [string]$inputPath,
        [string]$outputPath,
        [int]$targetWidth,
        [int]$targetHeight
    )

    $srcImg = [System.Drawing.Image]::FromFile($inputPath)
    $srcW = $srcImg.Width
    $srcH = $srcImg.Height
    $srcAspect = $srcW / $srcH
    $targetAspect = $targetWidth / $targetHeight

    $destBitmap = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
    $graphics = [System.Drawing.Graphics]::FromImage($destBitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.Clear([System.Drawing.Color]::Black)

    if ($srcAspect -gt $targetAspect) {
        $renderW = $targetWidth
        $renderH = [int]($targetWidth / $srcAspect)
        $destX = 0
        $destY = [int](($targetHeight - $renderH) / 2)
    } else {
        $renderH = $targetHeight
        $renderW = [int]($targetHeight * $srcAspect)
        $destX = [int](($targetWidth - $renderW) / 2)
        $destY = 0
    }

    $destRect = New-Object System.Drawing.Rectangle($destX, $destY, $renderW, $renderH)
    $graphics.DrawImage($srcImg, $destRect, 0, 0, $srcW, $srcH, [System.Drawing.GraphicsUnit]::Pixel)

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)

    $destBitmap.Save($outputPath, $jpegCodec, $encoderParams)

    $graphics.Dispose()
    $destBitmap.Dispose()
    $srcImg.Dispose()

    Write-Output "Saved: $outputPath ($targetWidth x $targetHeight)"
}

$beforeOut = Join-Path $dstDir "frozen-shoulder-stage2-xray-before.jpg"
$afterOut = Join-Path $dstDir "frozen-shoulder-stage2-xray-after.jpg"

Resize-Image -inputPath $beforeSrc -outputPath $beforeOut -targetWidth 1200 -targetHeight 900
Resize-Image -inputPath $afterSrc -outputPath $afterOut -targetWidth 1200 -targetHeight 900

Copy-Item $beforeOut (Join-Path $artDir "frozen-shoulder-stage2-xray-before.jpg") -Force
Copy-Item $afterOut (Join-Path $artDir "frozen-shoulder-stage2-xray-after.jpg") -Force

Write-Output "Frozen shoulder image processing complete."
