# Copie BANQUE IMAGES\shopayo -> Shopayado 1\frontend\public\images (mapping explicite)
# Shopayado 1 — Chimères

$ScriptPath = if ($PSCommandPath) { $PSCommandPath } else { $MyInvocation.MyCommand.Path }
$ScriptDir = [System.IO.Path]::GetDirectoryName($ScriptPath)
$dir = $ScriptDir
while ($dir -and [System.IO.Path]::GetFileName($dir) -ne "Shopayado 1") { $dir = [System.IO.Path]::GetDirectoryName($dir) }
if (-not $dir) { Write-Error "Dossier Shopayado 1 introuvable."; exit 1 }
$Shopayado1Root = $dir
$WorkspaceRoot = [System.IO.Path]::GetDirectoryName($Shopayado1Root)
$Shopayo = Join-Path (Join-Path $WorkspaceRoot "BANQUE IMAGES") "shopayo"
$Carousel = Join-Path $Shopayo "carroussel"
$FrontendRoot = Join-Path $Shopayado1Root "frontend"
$Target = Join-Path (Join-Path $FrontendRoot "public") "images"
$TargetCarousel = Join-Path $Target "carousel"

if (-not (Test-Path $Target)) { New-Item -ItemType Directory -Path $Target -Force | Out-Null }
if (-not (Test-Path $TargetCarousel)) { New-Item -ItemType Directory -Path $TargetCarousel -Force | Out-Null }

$mapping = @(
    @{ src = "presentation .png"; dest = "hero.png" },
    @{ src = "proprietaire.png"; dest = "about.png" },
    @{ src = "dessin.png"; dest = "gallery-1.png" },
    @{ src = "dessin2.png"; dest = "gallery-2.png" },
    @{ src = "dessin3.png"; dest = "gallery-3.png" },
    @{ src = "dessin4.png"; dest = "gallery-4.png" },
    @{ src = "boutique.png"; dest = "gallery-5.png" },
    @{ pattern = "Capture*124951.png"; dest = "gallery-6.png" }
)

foreach ($m in $mapping) {
    $srcPath = $null
    if ($m.src) { $srcPath = Join-Path $Shopayo $m.src }
    elseif ($m.pattern) { $found = Get-ChildItem -Path $Shopayo -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -like $m.pattern } | Select-Object -First 1; if ($found) { $srcPath = $found.FullName } }
    if ($srcPath -and (Test-Path $srcPath)) {
        Copy-Item -Path $srcPath -Destination (Join-Path $Target $m.dest) -Force
        Write-Host "Copie: $([System.IO.Path]::GetFileName($srcPath)) -> $($m.dest)"
    }
}

# Carousel: prefer -logo.png if present, else copy all from carroussel
$logoMapping = @(
    @{ src = "mypresquile-logo.png"; dest = "mypresquile-logo.png" },
    @{ src = "mapcarta-logo.png"; dest = "mapcarta-logo.png" },
    @{ src = "google-maps-logo.png"; dest = "google-maps-logo.png" }
)
foreach ($m in $logoMapping) {
    $srcPath = Join-Path $Carousel $m.src
    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination (Join-Path $TargetCarousel $m.dest) -Force
        Write-Host "Carousel: $($m.dest)"
    }
}
# Fallback: copy all files from carroussel
if (Test-Path $Carousel) {
    Get-ChildItem -Path $Carousel -File -ErrorAction SilentlyContinue | ForEach-Object {
        $dest = Join-Path $TargetCarousel $_.Name
        Copy-Item -Path $_.FullName -Destination $dest -Force
        Write-Host "Carousel: $($_.Name)"
    }
}

Write-Host "Termine. Images: $Target" -ForegroundColor Green
