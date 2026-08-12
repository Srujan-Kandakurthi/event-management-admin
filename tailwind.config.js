/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto_400Regular', 'sans-serif'],
        roboto: ['Roboto_400Regular'],
        'roboto-medium': ['Roboto_500Medium'],
        'roboto-semibold': ['Roboto_600SemiBold'],
        'roboto-bold': ['Roboto_700Bold'],
        // legacy aliases → Roboto
        inter: ['Roboto_400Regular'],
        'inter-medium': ['Roboto_500Medium'],
        'inter-semibold': ['Roboto_600SemiBold'],
        'inter-bold': ['Roboto_700Bold'],
      }
    },
  },
  plugins: [],
}
