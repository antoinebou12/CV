# Fast local tests (unit + quality gates, no Hugo deploy / Docker).
# Usage: pwsh -NoProfile -ExecutionPolicy Bypass -File scripts/ci/run-tests.ps1
$ErrorActionPreference = 'Stop'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Set-Location $RepoRoot

python -m pip install --upgrade pip -q
pip install -r requirements.txt -q
pip install -r requirements-ci.txt -q

python scripts/tests/test_merge_root_sitemap.py
if ($LASTEXITCODE -ne 0) { throw 'test_merge_root_sitemap failed' }

python scripts/tests/test_render_resume_md.py
if ($LASTEXITCODE -ne 0) { throw 'test_render_resume_md failed' }

python scripts/tests/test_spellcheck.py
if ($LASTEXITCODE -ne 0) { throw 'test_spellcheck failed' }

foreach ($script in @('build_cv_page.py', 'build_resume.py', 'generate_cv.py', 'build_agent_home.py', 'generate_podcasts.py', 'generate_project_videos.py', 'travel_photos.py')) {
    python "scripts/build/$script" --check
    if ($LASTEXITCODE -ne 0) { throw "$script --check failed (run it without --check, then commit the result)" }
}

python scripts/verify/validate_cv_data.py
if ($LASTEXITCODE -ne 0) { throw 'validate_cv_data failed' }

Write-Host "`nAll local tests passed." -ForegroundColor Green
