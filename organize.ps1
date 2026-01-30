
# Create directories
New-Item -ItemType Directory -Force -Path "assets/css" | Out-Null
New-Item -ItemType Directory -Force -Path "assets/js" | Out-Null
New-Item -ItemType Directory -Force -Path "assets/images/slider" | Out-Null
New-Item -ItemType Directory -Force -Path "assets/vendor" | Out-Null
New-Item -ItemType Directory -Force -Path "assets/documents" | Out-Null

# Move core
if (Test-Path "core") { 
    Write-Host "Moving core..."
    Move-Item -Path "core" -Destination "assets/vendor/core" 
}

# Move modules
if (Test-Path "modules") { 
    Write-Host "Moving modules..."
    Move-Item -Path "modules" -Destination "assets/vendor/modules" 
}

# Move themes
if (Test-Path "themes") { 
    Write-Host "Moving themes..."
    Move-Item -Path "themes" -Destination "assets/vendor/themes" 
}

# Move add.css
if (Test-Path "assets/vendor/themes/add.css") { 
    Write-Host "Moving add.css..."
    Move-Item -Path "assets/vendor/themes/add.css" -Destination "assets/css/add.css" 
}

# Move images
if (Test-Path "images") { 
    Write-Host "Moving images..."
    Move-Item -Path "images/*" -Destination "assets/images" 
    Remove-Item -Path "images" -Force
}

# Move slide images
if (Test-Path "slide") {
    Write-Host "Moving slide images..."
    Move-Item -Path "slide/*" -Destination "assets/images/slider"
    Remove-Item -Path "slide" -Force
}

# Move documents
if (Test-Path "documents") {
    Write-Host "Moving documents..."
    Move-Item -Path "documents/*" -Destination "assets/documents"
    Remove-Item -Path "documents" -Force
}

Write-Host "Reorganization complete!"
