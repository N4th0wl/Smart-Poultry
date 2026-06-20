import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tunnel backend URL (VS Code Dev Tunnels / devtunnels.ms)
// Set VITE_BACKEND_URL env variable to override, otherwise falls back to localhost
const backendTarget = process.env.VITE_BACKEND_URL || 'http://localhost:5002'

export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: 5174,
        // Allow all hosts including devtunnel domains
        allowedHosts: [
            'localhost',
            '127.0.0.1',
            'lb1zncgn-5174.asse.devtunnels.ms',
            '.devtunnels.ms',
        ],
        proxy: {
            '/api': {
                target: backendTarget,
                changeOrigin: true,
                secure: false,
                // Forward the original host header so tunnel works correctly
                headers: {
                    'x-forwarded-host': 'lb1zncgn-5002.asse.devtunnels.ms',
                },
            },
        },
    },
    preview: {
        host: '0.0.0.0',
        port: parseInt(process.env.PORT) || 4173,
        allowedHosts: ['all'],
    },
})
