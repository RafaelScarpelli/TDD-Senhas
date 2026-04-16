const MIN_LENGTH = 8;
const HAS_UPPERCASE = /[A-Z]/;
const HAS_LOWERCASE = /[a-z]/;

function validatePassword(password) {
    if (password.length < MIN_LENGTH) return false;
    if (!HAS_UPPERCASE.test(password)) return false;
    if (!HAS_LOWERCASE.test(password)) return false;
    if (!/[0-9]/.test(password)) return false;
    return true;
}

module.exports = { validatePassword };