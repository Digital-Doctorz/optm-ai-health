$script = @"
Set-Location "src/pages"
$files = Get-ChildItem "*-*delhi.*"
foreach ($file in $files) {
    $newName = $file.Name.Replace("*-*delhi", "")
    Write-Host "Renaming $($file.Name) to $newName"
    Rename-Item $file.FullName "src/pages/$newName"
}
"@; powershell -Command $script