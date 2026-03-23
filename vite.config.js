import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    watch: {
      usePolling: true, // এটি ফাইল চেঞ্জ ডিটেক্ট করতে সাহায্য করে
    },
  },
  plugins:
    [
      react()
    ],
})
