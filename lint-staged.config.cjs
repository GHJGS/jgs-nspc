module.exports = {
  'client/**/*.{ts,tsx,js,jsx,css}': ['prettier --write', 'eslint --fix'],
  'server/**/*.{ts,tsx,js,jsx}': ['prettier --write', 'eslint --fix'],
};
