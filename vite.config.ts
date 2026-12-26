import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Свой домен, поэтому base = '/'.
export default defineConfig({ plugins: [react(), tailwindcss()] });
