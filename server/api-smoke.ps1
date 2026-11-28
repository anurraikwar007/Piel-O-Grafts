$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:4000/api'
Write-Host 'Checking API health...' -ForegroundColor Cyan
$health = Invoke-RestMethod "$base/health"
if (-not $health.ok) { throw 'Health endpoint did not return ok=true' }
Write-Host "OK: $($health.service)" -ForegroundColor Green
Write-Host 'Checking diagnostics...' -ForegroundColor Cyan
$diag = Invoke-RestMethod "$base/diagnostics"
Write-Host "OK: storage=$($diag.storage); leads=$($diag.counts.leads); appointments=$($diag.counts.appointments)" -ForegroundColor Green
Write-Host 'Checking lead list...' -ForegroundColor Cyan
$leads = Invoke-RestMethod "$base/leads"
Write-Host "OK: GET /leads returned $($leads.Count) records" -ForegroundColor Green
Write-Host 'Checking appointment list...' -ForegroundColor Cyan
$appointments = Invoke-RestMethod "$base/appointments"
Write-Host "OK: GET /appointments returned $($appointments.Count) records" -ForegroundColor Green
Write-Host 'All API GET checks passed. Try a booking from the frontend to verify POST + CRM lead creation.' -ForegroundColor Green
