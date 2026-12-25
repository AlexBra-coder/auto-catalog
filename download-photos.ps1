param([int]$Start=0,[int]$Count=30,[string[]]$Extra,[switch]$Replace)
$ErrorActionPreference='Stop'
$models=[regex]::Matches([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'app.js')), "\['[^']+','([^']+)'(?=,\d|\])") | ForEach-Object {$_.Groups[1].Value} | Where-Object {$_ -notmatch '^https?://|\.html$'}
$dir=Join-Path $PSScriptRoot images
if($Extra){$models=$Extra}
New-Item -ItemType Directory -Force $dir | Out-Null
Add-Type -AssemblyName System.Drawing
$ua='PortMotorsSite/1.0 (Wikimedia Commons photo attribution)'
foreach($m in ($models | Select-Object -Skip $Start -First $Count)) {
 $key=$m.ToLowerInvariant().Replace(' ','-')
 if(!$Replace -and (Test-Path (Join-Path $dir "$key.jpg"))){continue}
 try {
  $term=switch($m){'Geely Monjaro'{'Xingyue L'} 'BYD Atto 3'{'BYD Yuan Plus'} default{$m}}
  $q=[uri]::EscapeDataString($term+' front filetype:bitmap')
  $url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=$q&gsrnamespace=6&gsrlimit=16&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&format=json"
  $pages=((Invoke-WebRequest $url -UseBasicParsing -UserAgent $ua -TimeoutSec 12).Content|ConvertFrom-Json).query.pages.psobject.Properties.Value
  $candidates=$pages | Where-Object {$_.imageinfo -and $_.imageinfo[0].width -ge 600 -and $_.imageinfo[0].width -gt $_.imageinfo[0].height -and $_.title -match '\.jpe?g$' -and $_.title -notmatch 'interior|rear|logo|engine|back view' -and ($m -ne 'Geely Monjaro' -or $_.title -match 'Xingyue L|Monjaro|KX11') -and $_.imageinfo[0].extmetadata.LicenseShortName.value -match 'CC BY|CC0|Public domain'} | Sort-Object @{Expression={if($_.title -match 'front|01| 1\.') {0}else{1}}},index
  $im=$null; $tmp=Join-Path $dir "$key.tmp"
  foreach($p in $candidates){
   if($p.title -notmatch 'front|frontal|avant|vorne') {continue}
   $i=$p.imageinfo[0]
   $source=[uri]::EscapeDataString([uri]::UnescapeDataString($i.url.Split('?')[0]))
   try {
    Invoke-WebRequest "https://wsrv.nl/?url=$source&w=1000&output=jpg" -UseBasicParsing -UserAgent $ua -TimeoutSec 8 -OutFile $tmp
    $im=[Drawing.Image]::FromFile($tmp); break
   } catch {if(Test-Path $tmp){Remove-Item -LiteralPath $tmp}}
  }
  if(!$im){throw 'No downloadable photo'}
  try {
   $w=[Math]::Min($im.Width,1400)
   $b=[Drawing.Bitmap]::new($im,$w,[int]($w*$im.Height/$im.Width))
   try {$b.Save((Join-Path $dir "$key.jpg"),[Drawing.Imaging.ImageFormat]::Jpeg)} finally {$b.Dispose()}
  } finally {$im.Dispose(); Remove-Item -LiteralPath $tmp}
  $a=[Net.WebUtility]::HtmlDecode(($i.extmetadata.Artist.value -replace '<[^>]+>','')) -replace '\s+',' '
  "$key.jpg | $($p.title) | $a | $($i.extmetadata.LicenseShortName.value) | $($i.descriptionurl) | Resized and re-encoded; website crops to fit." | Set-Content -Encoding UTF8 (Join-Path $dir "$key.credit")
  Write-Output "$key OK"
 } catch {Write-Warning "$m : $($_.Exception.Message)"}
}