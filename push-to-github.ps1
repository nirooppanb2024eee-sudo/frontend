param(
  [string]$Remote = "https://github.com/nirooppanb2024eee-sudo/frontend.git",
  [string]$Branch = "main"
)

Set-StrictMode -Version Latest
Push-Location (Split-Path -Parent $MyInvocation.MyCommand.Path)

if (-not (Test-Path .git)) {
  git init
}

# show status
git status

# add all changes
git add .

# commit if there are staged changes
try {
  $commitOutput = git commit -m "Initial commit" 2>&1
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Commit returned non-zero exit code; message: $commitOutput"
  }
} catch {
  Write-Host "No changes to commit or commit failed: $_"
}

# set branch and remote
git branch -M $Branch
Remove-Item -ErrorAction SilentlyContinue -Force .git/refs/remotes/origin 2>$null
git remote remove origin 2>$null
git remote add origin $Remote

# push
git push -u origin $Branch

Pop-Location
