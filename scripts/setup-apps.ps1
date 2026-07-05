Remove-Item -Recurse -Force apps/web -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/admin -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force apps/mobile -ErrorAction SilentlyContinue

Write-Host "Creating web app..."
npx -y create-next-app@latest apps/web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --skip-install --empty

Write-Host "Creating admin app..."
npx -y create-next-app@latest apps/admin --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --skip-install --empty

Write-Host "Creating mobile app..."
npx -y create-expo-app@latest apps/mobile -t expo-template-blank-typescript --yes

$services = @("auth", "institution", "configuration", "calendar", "faculty", "student", "subject", "resource", "timetable", "examination", "notification", "audit", "ai", "report")
Set-Location services
foreach ($svc in $services) {
    Write-Host "Creating service: $svc"
    Remove-Item -Recurse -Force $svc -ErrorAction SilentlyContinue
    npx -y @nestjs/cli new $svc --skip-install --package-manager pnpm --strict
}
Set-Location ..

Write-Host "Scaffolding complete!"
