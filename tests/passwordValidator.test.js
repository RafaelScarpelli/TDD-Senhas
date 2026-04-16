const { validatePassword } = require('../src/passwordValidator');

describe('Validação de senha', () => {

    test('deve rejeitar senha com menos de 8 caracteres', () => {
        expect(validatePassword('Ab1!xyz')).toBe(false);
    });

    test('deve rejeitar senha sem letra maiúscula', () => {
        expect(validatePassword('ab1!xyzw')).toBe(false);
    });

    test('deve rejeitar senha sem letra minúscula', () => {
        expect(validatePassword('AB1!XYZW')).toBe(false);
    });

    test('deve rejeitar senha sem número', () => {
        expect(validatePassword('Ab!!xyzw')).toBe(false);
    });

    test('deve rejeitar senha sem caractere especial', () => {
        expect(validatePassword('Ab1xxxyw')).toBe(false);
    });

    test('deve rejeitar senha com espaço em branco', () => {
        expect(validatePassword('Ab1! xyz')).toBe(false);
    });

    test('deve aceitar senha que atende todos os critérios', () => {
        expect(validatePassword('Senha@123')).toBe(true);
    });

});