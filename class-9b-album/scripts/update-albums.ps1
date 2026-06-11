# Scans photos/ folders and updates photo lists in data/albums.json
# Run: powershell -ExecutionPolicy Bypass -File scripts\update-albums.ps1

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$photosDir = Join-Path $root "photos"
$albumsFile = Join-Path $root "data\albums.json"
$imageExt = '\.(jpe?g|png|gif|webp|avif)$'

$json = [System.IO.File]::ReadAllText($albumsFile, [System.Text.UTF8Encoding]::new($false))
$data = $json | ConvertFrom-Json

foreach ($album in $data.albums) {
    $dir = Join-Path $photosDir $album.id
    $files = @()
    if (Test-Path $dir) {
        $files = @(Get-ChildItem $dir -File |
            Where-Object { $_.Name -match $imageExt } |
            Sort-Object Name |
            ForEach-Object { $_.Name })
    }

    $photosJson = if ($files.Count -eq 0) {
        "[]"
    } else {
        $inner = ($files | ForEach-Object { '        "' + ($_ -replace '\\', '\\\\' -replace '"', '\"') + '"' }) -join ",`n"
        "[`n$inner`n      ]"
    }

    $pattern = '("id"\s*:\s*"' + [regex]::Escape($album.id) + '"[^}]*"photos"\s*:\s*)\[[^\]]*\]'
    $json = [regex]::Replace($json, $pattern, '${1}' + $photosJson, 1)
}

[System.IO.File]::WriteAllText($albumsFile, $json, [System.Text.UTF8Encoding]::new($false))

Write-Host "albums.json updated" -ForegroundColor Green
foreach ($album in $data.albums) {
    $dir = Join-Path $photosDir $album.id
    $count = 0
    if (Test-Path $dir) {
        $count = @(Get-ChildItem $dir -File | Where-Object { $_.Name -match $imageExt }).Count
    }
    Write-Host "  $($album.id): $count photos"
}
