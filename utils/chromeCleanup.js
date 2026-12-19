const { execSync } = require('child_process')

// O TestCafe usa o wmic.exe para localizar e encerrar o Chrome headless no Windows. O wmic foi
// removido das versões recentes do Windows 11, então o Chrome fica aberto após a execução e a
// próxima execução reaproveita o perfil temporário ainda em uso, falhando com
// "Cannot establish one or more browser connections". Para contornar, o Chrome iniciado por esta
// execução recebe um argumento marcador e é encerrado ao final do processo do TestCafe.
const marker = `--poc-testcafe-run=${process.pid}-${Date.now()}`

function killMarkedChrome() {
    if (process.platform !== 'win32')
        return
    try {
        execSync(
            'powershell -NoProfile -NonInteractive -Command "Get-CimInstance Win32_Process -Filter \\"name=\'chrome.exe\'\\" | ' +
            `Where-Object { $_.CommandLine -like '*${marker}*' } | ` +
            'ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"',
            { stdio: 'ignore', timeout: 30000 }
        )
    } catch (e) {
        // limpeza de melhor esforço
    }
}

process.on('exit', killMarkedChrome)

module.exports = { marker }
