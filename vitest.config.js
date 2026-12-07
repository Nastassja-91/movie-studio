
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],

    test: {
        environment: 'node',

        setupFiles: ['./tests/setup.js'],

        coverage: {
            provider: 'v8',

            include: ['src/utils/**/*.js'],

            reporter: ['text', 'html', 'json-summary'],

            reportsDirectory: './coverage',

            thresholds: {
                statements: 90,
                branches: 90,
                functions: 90,
                lines: 90
            }
        }
    }
});
