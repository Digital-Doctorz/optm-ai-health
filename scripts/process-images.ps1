Add-Type -AssemblyName System.Drawing

$srcDir = "C:/Users/trade/.gemini/antigravity/brain/cbe0cd56-8535-4295-ab3b-6687449c74f4/.user_uploaded"
$dstDir = "g:/Projects_and_Code/Antigravity builds/OPTM -Website/optm-ai-health/public/images/clinical"

if (-not (Test-Path $dstDir)) {
    New-Item -ItemType Directory -Path $dstDir -Force
}

$beforeSrc = Join-Path $srcDir "media_1795188600410_44fe1ffd.jpg"
$afterSrc = Join-Path $srcDir "media_1795188600277_bb6173fc.jpg"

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

    # Create target bitmap with black background (typical for medical X-rays)
    $destBitmap = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight)
    $graphics = [System.Drawing.Graphics]::FromImage($destBitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.Clear([System.Drawing.Color]::Black)

    # Calculate centered position to preserve aspect ratio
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

    # Save as high quality JPEG (95)
    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)

    $destBitmap.Save($outputPath, $jpegCodec, $encoderParams)

    $graphics.Dispose()
    $destBitmap.Dispose()
    $srcImg.Dispose()

    Write-Output "Saved: $outputPath ($targetWidth x $targetHeight)"
}

# Generate crisp 1200x900 (4:3) images for both before and after
Resize-Image -inputPath $beforeSrc -outputPath (Join-Path $dstDir "knee-oa-grade3-xray-before.jpg") -targetWidth 1200 -targetHeight 900
Resize-Image -inputPath $afterSrc -outputPath (Join-Path $dstDir "knee-oa-grade3-xray-after.jpg") -targetWidth 1200 -targetHeight 900

# Also generate smaller optimized versions (800x600) for faster mobile loading if needed
Resize-Image -inputPath $beforeSrc -outputPath (Join-Path $dstDir "knee-oa-grade3-xray-before-800.jpg") -targetWidth 800 -targetHeight 600
Resize-Image -inputPath $afterSrc -outputPath (Join-Path $dstDir "knee-oa-grade3-xray-after-800.jpg") -targetWidth 800 -targetHeight 600

Write-Output "Image processing complete."
