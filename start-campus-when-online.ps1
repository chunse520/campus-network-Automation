$ErrorActionPreference = 'SilentlyContinue'
$portalHost = '10.8.8.117'
$portalUrl = 'http://10.8.8.117/srun_portal_pc?ac_id=1&theme=pro&campus_autoclose=1'
$edgeCandidates = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
    "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
)
$edge = $edgeCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $edge) { exit 2 }

# Check once at startup. If the campus portal is reachable, open the dedicated
# login page; otherwise exit without opening Edge or retrying in the background.
$client = $null
try {
    $client = [System.Net.Sockets.TcpClient]::new()
    $task = $client.ConnectAsync($portalHost, 80)
    if ($task.Wait(2500) -and $client.Connected) {
        Start-Process -FilePath $edge -ArgumentList @('--new-window', $portalUrl)
        exit 0
    }
} catch { }
finally { if ($client) { $client.Dispose() } }
exit 0
