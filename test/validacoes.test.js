const { validarEmail, validarCPF } = require('../src/validacoes');
 test('deve validar e-mail correto', () => {
  expect(validarEmail('teste@email.com')).toBe(true);
});
 
test('deve invalidar e-mail incorreto', () => {
  expect(validarEmail('teste@email')).toBe(false);
});

test('deve validar CPF no formato correto', () => {
  expect(validarCPF('123.456.789-00')).toBe(true);
});
 
test('deve invalidar CPF fora do formato', () => {
  expect(validarCPF('12345678900')).toBe(false);
});
 
