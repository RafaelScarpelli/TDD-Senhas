const MIN_LENGTH = 8;

function validatePassword(password) {
    if (password.length < MIN_LENGTH) return false;
    return true;
}

module.exports = { validatePassword };