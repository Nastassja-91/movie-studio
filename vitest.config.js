import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',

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