const MIN_LENGTH = 8;
const HAS_UPPERCASE = /[A-Z]/;
const HAS_LOWERCASE = /[a-z]/;
const HAS_NUMBER = /[0-9]/;
const HAS_SPECIAL_CHAR = /[!@#$%^&*]/;
const HAS_WHITESPACE = /\s/;

function validatePassword(password) {
    if (password.length < MIN_LENGTH) return false;
    if (!HAS_UPPERCASE.test(password)) return false;
    if (!HAS_LOWERCASE.test(password)) return false;
    if (!HAS_NUMBER.test(password)) return false;
    if (!HAS_SPECIAL_CHAR.test(password)) return false;
    if (HAS_WHITESPACE.test(password)) return false;
    return true;
}

module.exports = { validatePassword };