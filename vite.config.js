import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({

	resolve: {
		extensions: ['.jsx', '.js', '.tsx', '.ts', '.json',],
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},

});
