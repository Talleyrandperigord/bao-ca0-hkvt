# Gom ma nguon tham khao de "Embiggen Your Eyes" vao repo bao cao
# Chay trong terminal VS Code, tai thu muc goc cua repo B-O-C-O-GI-K-GTHKVT

$ErrorActionPreference = "Stop"

# Kiem tra dang dung trong mot repo Git
if (-not (Test-Path ".git")) {
    Write-Host "Hay mo terminal tai thu muc goc cua repo B-O-C-O-GI-K-GTHKVT roi chay lai." -ForegroundColor Red
    exit 1
}

# Lay ban moi nhat tu GitHub truoc (vd README da tao tren web)
git pull

$repos = [ordered]@{
    "eyes-to-the-sky"     = "https://github.com/lucascvarani/uga-hubble.git"
    "cosmo-scope"         = "https://github.com/Alfa5nm/CosmoScope_v2.git"
    "procyon-explorer"    = "https://github.com/mhhamad/Procyon-Explorer.git"
    "solaria"             = "https://github.com/Guillhermm/solaria.git"
    "deep-zoom-heatmap"   = "https://github.com/larytehp737/just-for-fun-nasa-space-app-chall.git"
    "embiggen-rust"       = "https://github.com/Wilovy09/NASA-embiggen-your-eyes.git"
}

New-Item -ItemType Directory -Force -Path "tham-khao" | Out-Null

foreach ($name in $repos.Keys) {
    $dest = Join-Path "tham-khao" $name
    if (Test-Path $dest) {
        Write-Host "Bo qua $name (da co)" -ForegroundColor Yellow
        continue
    }
    Write-Host "Dang tai $name ..." -ForegroundColor Cyan
    try {
        git clone --depth 1 $repos[$name] $dest
        Remove-Item -Recurse -Force (Join-Path $dest ".git")
    } catch {
        Write-Host "Loi khi tai $name : $_" -ForegroundColor Red
    }
}

# Canh bao file lon hon 95 MB (GitHub chan file > 100 MB)
$big = Get-ChildItem -Path "tham-khao" -Recurse -File | Where-Object { $_.Length -gt 95MB }
if ($big) {
    Write-Host "Cac file qua lon, se bi xoa khoi ban sao de push duoc:" -ForegroundColor Yellow
    $big | ForEach-Object { Write-Host (" - " + $_.FullName + " (" + [math]::Round($_.Length/1MB) + " MB)"); Remove-Item $_.FullName -Force }
}

# README cho thu muc tham khao
@"
# Ma nguon tham khao - de "Embiggen Your Eyes!" (NASA Space Apps 2025)

Thu muc nay chua BAN SAO ma nguon cua cac doi khac, chi dung de hoc tap va tham khao.
Moi quyen thuoc ve tac gia goc. Kiem tra file LICENSE trong tung thu muc truoc khi dung lai code.
Day KHONG phai phan nhom tu thuc hien.

| Thu muc | Du an | Nguon goc |
|---|---|---|
| eyes-to-the-sky | Eyes to the Sky (Global Finalist, Brazil) | https://github.com/lucascvarani/uga-hubble |
| cosmo-scope | Cosmo Scope (Global Finalist, Bangladesh) | https://github.com/Alfa5nm/CosmoScope_v2 |
| procyon-explorer | Procyon Explorer (Jordan) | https://github.com/mhhamad/Procyon-Explorer |
| solaria | Solaria (Brazil) | https://github.com/Guillhermm/solaria |
| deep-zoom-heatmap | just-for-fun-nasa-space-app-chall | https://github.com/larytehp737/just-for-fun-nasa-space-app-chall |
| embiggen-rust | NASA-embiggen-your-eyes | https://github.com/Wilovy09/NASA-embiggen-your-eyes |

Ngay sao chep: $(Get-Date -Format "dd/MM/yyyy")
"@ | Out-File -Encoding utf8 (Join-Path "tham-khao" "README.md")

git add tham-khao
git commit -m "Them ma nguon tham khao cac doi Embiggen Your Eyes 2025"
git push

Write-Host "Xong! Tai lai trang repo tren GitHub de kiem tra thu muc tham-khao." -ForegroundColor Green
