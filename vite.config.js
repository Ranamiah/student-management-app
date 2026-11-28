import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite-কে বলে দিচ্ছি যে আমরা React ব্যবহার করছি (JSX বোঝার জন্য)
export default defineConfig({
  plugins: [react()],
});
