import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // المسار الرئيسي على المنصة الجديدة، ومسار المستودع على صفحات المنصة القديمة
  base: process.env.VERCEL ? "/" : "/11-portfolio/",
  plugins: [react()],
});
