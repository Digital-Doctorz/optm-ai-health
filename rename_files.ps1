$script = @"
Set-Location "src/pages"
$files = Get-ChildItem "*-delhi.*"
foreach ($f in $files) {
    $newName = $f.Name.Replace("-delhi", "")
    Write-Host "Renaming $($f.Name) -> $newName"
    Rename-Item $f.FullName "$newName"
}

$files = Get-ChildItem "*-kolkata.*"
foreach ($f in $files) {
    $newName = $f.Name.Replace("-kolkata", "")
    Write-Host "Renaming $($f.Name) -> $newName"
    Rename-Item $f.FullName "$newName"
}

$files = Get-ChildItem "*-panchkula.*"
foreach ($f in $files) {
    $newName = $f.Name.Replace("-panchkula", "")
    Write-Host "Renaming $($f.Name) -> $newName"
    Rename-Item $f.FullName "$newName"
}
"@; powershell -Command $script