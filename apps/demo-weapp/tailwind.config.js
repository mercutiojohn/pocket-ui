/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@pocket-ui/tokens/tailwind-preset')],
  content: [
    './src/**/*.{html,js,ts,jsx,tsx}',
    '../../packages/primitives/src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
    '../../packages/ui/dist/**/*.{js,ts,tsx}',
  ],
}
