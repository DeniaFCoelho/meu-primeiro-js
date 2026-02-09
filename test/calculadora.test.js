const { somar, subtrair } = require('../src/calculadora');

test ('deve somar dois numeros', () => {
    expect(somar(2, 3)).toBe(5);
});

test ('deve subtrair dois numeros', () => {
    expect(subtrair(5, 3)).toBe(2);
});