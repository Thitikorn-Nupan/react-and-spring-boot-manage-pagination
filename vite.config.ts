import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// In React + Vite should set env on this file
// @ts-ignore
export default defineConfig({
    plugins: [react()],
    define: {
        'process.env': {
            BASE_URL: 'http://localhost:8080/api/book'

        }, // Defines process.env as an empty object
    },
});
