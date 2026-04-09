// Lógica baseada no Fluxograma 1 da UCM 
function realizarLevantamento(pinDigitado, valor, conta) {
    // 1. Verificação do PIN [cite: 11]
    if (pinDigitado !== conta.pinCorreto) {
        return "PIN inválido"; // Saída do fluxograma [cite: 18]
    }

    // 2. Verificação de Saldo [cite: 12]
    if (conta.saldo < valor) {
        return "Saldo insuficiente"; // Saída do fluxograma [cite: 20]
    }

    // 3. Processamento e Sucesso [cite: 15, 21]
    conta.saldo = conta.saldo - valor;
    return `Levantamento com sucesso. Novo saldo: ${conta.saldo}`; // Saída final [cite: 27]
}

module.exports = realizarLevantamento;