const realizarLevantamento = require('./mpesa');

describe('Testes de Validação - M-Pesa', () => {
    let contaFake;

    beforeEach(() => {
        // Dados de entrada iniciais [cite: 10]
        contaFake = { pinCorreto: "1234", saldo: 1000 };
    });

    test('Caminho 1: PIN inválido', () => {
        const resultado = realizarLevantamento("0000", 100, contaFake);
        expect(resultado).toBe("PIN inválido"); // [cite: 18]
    });

    test('Caminho 2: Saldo insuficiente', () => {
        const resultado = realizarLevantamento("1234", 5000, contaFake);
        expect(resultado).toBe("Saldo insuficiente"); // [cite: 20]
    });

    test('Caminho 3: Sucesso (Fluxo Principal)', () => {
        const resultado = realizarLevantamento("1234", 200, contaFake);
        expect(resultado).toBe("Levantamento com sucesso. Novo saldo: 800"); // [cite: 21, 22]
    });
});