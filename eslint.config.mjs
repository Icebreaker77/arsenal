import eslintPluginAstro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
	{
		ignores: ['dist/**', 'node_modules/**', '.astro/**', '.wrangler/**'],
	},
	...tseslint.configs.recommended,
	...eslintPluginAstro.configs.recommended,
	{
		files: ['src/env.d.ts'],
		rules: { '@typescript-eslint/no-empty-object-type': 'off' },
	},
];
