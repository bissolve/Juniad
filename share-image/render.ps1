# Re-renders the social share image after editing thumbnail.html.
# Run from this folder:  powershell -ExecutionPolicy Bypass -File render.ps1
$here = $PSScriptRoot
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars `
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --allow-file-access-from-files `
  "--screenshot=$here\render.png" "file:///$($here -replace '\\','/')/thumbnail.html"
python -c "from PIL import Image; Image.open(r'$here\render.png').convert('RGB').save(r'$here\..\junaid-jumana-nikah\og-image.jpg','JPEG',quality=86,optimize=True,progressive=True)"
Remove-Item "$here\render.png"
