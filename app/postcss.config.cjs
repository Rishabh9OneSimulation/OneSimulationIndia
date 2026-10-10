module.exports = {
  plugins: [
    // Tailwind v4 moved the PostCSS plugin to a separate package.
    require('@tailwindcss/postcss'),
    require('autoprefixer'),
  ],
}

