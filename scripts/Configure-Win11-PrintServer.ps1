<#
.SYNOPSIS
    Configura maquinas Windows 11 da oficina para operar com o print server TP-Link TL-PS110U v2.

.DESCRIPTION
    1. Habilita o cliente SMBv1 (SMB1Protocol-Client) e o driver mrxsmb10 sem ativar o servidor SMBv1.
    2. Habilita AllowInsecureGuestAuth no cliente SMB (necessario no Windows 11 23H2/24H2+ para compartilhamentos legados sem autenticacao).
    3. Libera regras de firewall de Impressao/Compartilhamento na rede Privada (independente de idioma).
    4. Opcionalmente cria a Porta TCP/IP Padrao (Raw 9100 ou LPR lp1) caso o IP do print server seja informado.

.EXAMPLE
    .\Configurar-Win11-Oficina.ps1
    .\Configurar-Win11-Oficina.ps1 -PrintServerIP 192.168.1.50
    .\Configurar-Win11-Oficina.ps1 -PrintServerIP 192.168.1.50 -Protocol LPR
#>

[CmdletBinding()]
param(
    [Parameter(Mandatory = $false)]
    [string]$PrintServerIP = "",

    [Parameter(Mandatory = $false)]
    [ValidateSet("RAW", "LPR")]
    [string]$Protocol = "RAW",

    [Parameter(Mandatory = $false)]
    [string]$LprQueue = "lp1"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# 1. Verifica privilegios de Administrador
$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($identity)
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-Error "Execute este script no PowerShell como Administrador."
    exit 1
}

Write-Host "=== Configurando Windows 11 para TP-Link TL-PS110U v2 ===" -ForegroundColor Cyan

# 2. Habilita Cliente SMBv1 (SMB1Protocol-Client)
$restartNeeded = $false
$smbClient = Get-WindowsOptionalFeature -Online -FeatureName "SMB1Protocol-Client"
if ($smbClient.State -ne "Enabled") {
    Write-Host "[1/4] Habilitando recurso SMB1Protocol-Client..." -ForegroundColor Yellow
    $res = Enable-WindowsOptionalFeature -Online -FeatureName "SMB1Protocol-Client" -All -NoRestart
    if ($res.RestartNeeded) {
        $restartNeeded = $true
    }
} else {
    Write-Host "[1/4] SMB1Protocol-Client ja esta habilitado." -ForegroundColor Green
}

# Garante que o servico/driver mrxsmb10 e dependencia LanmanWorkstation fiquem ativos
try {
    sc.exe config lanmanworkstation depend= bowser/mrxsmb10/mrxsmb20/nsi | Out-Null
    sc.exe config mrxsmb10 start= auto | Out-Null
} catch {
    Write-Warning "Nao foi possivel ajustar dependencia de mrxsmb10: $_"
}

# 3. Habilita logon de convidado nao seguro no cliente SMB (exigido no Win 11 recente)
Write-Host "[2/4] Configurando AllowInsecureGuestAuth no cliente SMB..." -ForegroundColor Yellow
Set-SmbClientConfiguration -EnableInsecureGuestLogons $true -Force

# 4. Habilita regras de firewall para compartilhamento e impressao na rede Privada
Write-Host "[3/4] Ajustando firewall de rede Privada para impressao..." -ForegroundColor Yellow
try {
    Get-NetFirewallRule -Name "*FPS-*" -ErrorAction SilentlyContinue |
        Where-Object { $_.Profile -match "Private" -or $_.Profile -eq "Any" } |
        Enable-NetFirewallRule -ErrorAction SilentlyContinue
} catch {
    Write-Warning "Aviso ao configurar regras de firewall FPS: $_"
}

# 5. Criacao opcional da Porta TCP/IP Padrao
if (-not [string]::IsNullOrWhiteSpace($PrintServerIP)) {
    Write-Host "[4/4] Criando porta TCP/IP ($Protocol) para $PrintServerIP..." -ForegroundColor Yellow
    $portName = "TP_PS110U_$PrintServerIP"
    $existing = Get-PrinterPort -Name $portName -ErrorAction SilentlyContinue
    if ($null -eq $existing) {
        if ($Protocol -eq "RAW") {
            Add-PrinterPort -Name $portName -PrinterHostAddress $PrintServerIP -PortNumber 9100
            Write-Host "Porta RAW criada: $portName ($PrintServerIP`:9100)" -ForegroundColor Green
        } else {
            Add-PrinterPort -Name $portName -LprHostAddress $PrintServerIP -LprQueueName $LprQueue -LprByteCounting
            Write-Host "Porta LPR criada: $portName ($PrintServerIP fila $LprQueue)" -ForegroundColor Green
        }
    } else {
        Write-Host "Porta $portName ja existe." -ForegroundColor Green
    }
} else {
    Write-Host "[4/4] Nenhum -PrintServerIP informado; etapa de criacao de porta pulada." -ForegroundColor DarkGray
}

Write-Host ""
Write-Host "=== Resumo ===" -ForegroundColor Cyan
$clientCfg = Get-SmbClientConfiguration
Write-Host ("  EnableInsecureGuestLogons : {0}" -f $clientCfg.EnableInsecureGuestLogons)
Write-Host ("  SMB1Protocol-Client       : {0}" -f (Get-WindowsOptionalFeature -Online -FeatureName "SMB1Protocol-Client").State)
if ($restartNeeded) {
    Write-Host "  ATENCAO: Reinicie o computador para concluir a ativacao do SMBv1." -ForegroundColor Yellow
} else {
    Write-Host "  Pronto para uso (sem reinicializacao pendente)." -ForegroundColor Green
}
Write-Host "  Dica: ao adicionar a impressora HP LaserJet P1102w manualmente no Windows 11,"
Write-Host "  use Porta TCP/IP Padrao (Raw 9100 ou LPR fila lp1) e desmarque 'Suporte bidirecional'."
