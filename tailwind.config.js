/** Configuração do Tailwind CSS.

 * O CSS gerado vai para dist/css/tailwind.css no build.
 * A varredura cobre o HTML e todo o JavaScript, porque parte das classes
 * é montada dentro de templates no app.js.
 */
export default {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {}
  },
  plugins: []
};
