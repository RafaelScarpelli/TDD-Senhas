const MIN_LENGTH = 8;
const HAS_UPPERCASE = /[A-Z]/;

function validatePassword(password) {
    if (password.length < MIN_LENGTH) return false;
    if (!HAS_UPPERCASE.test(password)) return false;
    if (!/[a-z]/.test(password)) return false;
    return true;
}

module.exports = { validatePassword };