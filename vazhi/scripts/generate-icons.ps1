Add-Type -AssemblyName System.Drawing
foreach ($size in @(192,512)) {
 $bitmap=New-Object System.Drawing.Bitmap $size,$size
 $graphics=[System.Drawing.Graphics]::FromImage($bitmap)
 $graphics.SmoothingMode=[System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
 $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#176b55'))
 $pen=New-Object System.Drawing.Pen ([System.Drawing.Color]::White),($size*0.048)
 $pen.StartCap=[System.Drawing.Drawing2D.LineCap]::Round
 $pen.EndCap=[System.Drawing.Drawing2D.LineCap]::Round
 $graphics.DrawEllipse($pen,($size*.25),($size*.205),($size*.125),($size*.125))
 $graphics.DrawEllipse($pen,($size*.625),($size*.67),($size*.125),($size*.125))
 $path=New-Object System.Drawing.Drawing2D.GraphicsPath
 $path.AddLine(($size*.375),($size*.2675),($size*.59),($size*.2675))
 $path.AddBezier(($size*.59),($size*.2675),($size*.81),($size*.2675),($size*.81),($size*.50),($size*.59),($size*.50))
 $path.AddLine(($size*.59),($size*.5),($size*.41),($size*.5))
 $path.AddBezier(($size*.41),($size*.5),($size*.19),($size*.5),($size*.19),($size*.7325),($size*.41),($size*.7325))
 $path.AddLine(($size*.41),($size*.7325),($size*.625),($size*.7325))
 $graphics.DrawPath($pen,$path)
 $bitmap.Save((Join-Path (Get-Location) "public\icon-$size.png"),[System.Drawing.Imaging.ImageFormat]::Png)
 $path.Dispose();$pen.Dispose();$graphics.Dispose();$bitmap.Dispose()
}
