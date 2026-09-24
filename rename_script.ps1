$files = Get-ChildItem "src/pages/*-delhi.*"
foreach ($file in $files) {
    $newName = $file.Name.Replace("-delhi", "")
    Write-Host "Renaming $($file.Name) to $newName"
    Rename-Item $file.FullName "src/pages/$newName"
}

$files = Get-ChildItem "src/pages/*-kolkata.*"
foreach ($file in $files) {
    $newName = $file.Name.Replace("-kolkata", "")
    Write-Host "Renaming $($file.Name) to $newName"
    Rename-Item $file.FullName "src/pages/$newName"
}

$files = Get-ChildItem "src/pages/*-panchkula.*"
foreach ($file in $files) {
    $newName = $file.Name.Replace("-panchkula", "")
    Write-Host "Renaming $($file.Name) to $newName"
    Rename-Item $file.FullName "src/pages/$newName"
}