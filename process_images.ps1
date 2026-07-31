Add-Type -AssemblyName System.Drawing

# Process User Elon Musk Image -> elon_user_cutout.png (Transparent Dark BG)
$elonUserPath = "c:\OIBSIP task\task 2\assets\elon_user_src.jpg"
if (Test-Path $elonUserPath) {
    $srcBmp = [System.Drawing.Bitmap]::FromFile($elonUserPath)
    $bmp = New-Object System.Drawing.Bitmap($srcBmp.Width, $srcBmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.DrawImage($srcBmp, 0, 0, $srcBmp.Width, $srcBmp.Height)
    $g.Dispose()
    $srcBmp.Dispose()

    for ($y = 0; $y -lt $bmp.Height; $y++) {
        for ($x = 0; $x -lt $bmp.Width; $x++) {
            $pixel = $bmp.GetPixel($x, $y)
            $r = $pixel.R
            $gCol = $pixel.G
            $b = $pixel.B
            $brightness = 0.299 * $r + 0.587 * $gCol + 0.114 * $b

            if ($brightness -lt 45) {
                $bmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
            }
        }
    }

    $outPath = "c:\OIBSIP task\task 2\assets\elon_user_cutout.png"
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Output "Saved elon_user_cutout.png"
}
