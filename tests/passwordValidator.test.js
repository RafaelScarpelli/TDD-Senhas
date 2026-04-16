const { validatePassword } = require('../src/passwordValidator');

describe('Validação de senha', () => {

    test('deve rejeitar senha com menos de 8 caracteres', () => {
        expect(validatePassword('Ab1!xyz')).toBe(false);
    });

});