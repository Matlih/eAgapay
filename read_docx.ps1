Copy-Item "c:\Users\matlih\eGovHackathon2026\eAgapay\medical-assistance-requirements-overlap.docx" "c:\Users\matlih\eGovHackathon2026\eAgapay\medical-assistance-requirements-overlap.zip" -Force
Expand-Archive -Path "c:\Users\matlih\eGovHackathon2026\eAgapay\medical-assistance-requirements-overlap.zip" -DestinationPath "c:\Users\matlih\eGovHackathon2026\eAgapay\temp_docx" -Force
$xml = [xml](Get-Content "c:\Users\matlih\eGovHackathon2026\eAgapay\temp_docx\word\document.xml")
$text = ($xml.SelectNodes("//*[local-name()='t']") | ForEach-Object { $_.InnerText }) -join "`n"
Write-Output $text
Remove-Item -Recurse -Force "c:\Users\matlih\eGovHackathon2026\eAgapay\temp_docx"
Remove-Item -Force "c:\Users\matlih\eGovHackathon2026\eAgapay\medical-assistance-requirements-overlap.zip"
