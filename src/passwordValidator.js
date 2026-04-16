const MIN_LENGTH = 8;

const RULES = [
    { test: (p) => p.length >= MIN_LENGTH, message: 'Mínimo de 8 caracteres' },
    { test: (p) => /[A-Z]/.test(p), message: 'Pelo menos uma letra maiúscula' },
    { test: (p) => /[a-z]/.test(p), message: 'Pelo menos uma letra minúscula' },
    { test: (p) => /[0-9]/.test(p), message: 'Pelo menos um número' },
    { test: (p) => /[!@#$%^&*]/.test(p), message: 'Pelo menos um caractere especial' },
    { test: (p) => !/\s/.test(p), message: 'Não pode conter espaços' },
];

function validatePassword(password) {
    return RULES.every(rule => rule.test(password));
}

function getValidationErrors(password) {
    return RULES
        .filter(rule => !rule.test(password))
        .map(rule => rule.message);
}

module.exports = { validatePassword, getValidationErrors };