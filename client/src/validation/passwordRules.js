const MIN_PASSWORD_LENGTH = 6;

const PASSWORD_REQUIREMENTS = [
  {
    description: `לפחות ${MIN_PASSWORD_LENGTH} תווים`,
    isMetBy: (password) => password.length >= MIN_PASSWORD_LENGTH,
  },
  { description: 'לפחות אות אחת באנגלית', isMetBy: (password) => /[a-zA-Z]/.test(password) },
  { description: 'לפחות ספרה אחת', isMetBy: (password) => /[0-9]/.test(password) },
];

function isPasswordStrong(password) {
  return PASSWORD_REQUIREMENTS.every((requirement) => requirement.isMetBy(password));
}

export { PASSWORD_REQUIREMENTS, isPasswordStrong };
