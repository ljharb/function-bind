import ljharb from '@ljharb/eslint-config/flat';

export default [
	...ljharb,
	{
		rules: {
			'func-name-matching': 'off',
			'no-new-func': 'warn',
		},
	},
	{
		files: ['test/**'],
		rules: {
			'array-bracket-newline': 'off',
			'array-element-newline': 'off',
			'max-lines-per-function': 'off',
			'max-statements-per-line': ['error', { max: 2 }],
			'no-invalid-this': 'off',
			'no-magic-numbers': 'off',
			strict: 'off',
		},
	},
];
