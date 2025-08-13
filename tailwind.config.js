// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        vazir: ["Vazirmatn", "sans-serif"], // فونت ایران سنس را به عنوان پیش‌فرض تنظیم می‌کنیم
      },
    },
  },
  plugins: [],
};
