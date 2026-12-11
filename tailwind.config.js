/** @type {import('tailwindcss').Config} */
export default {
  // Every file that can contain a class name must be listed here, otherwise Tailwind's
  // JIT compiler will strip those styles out of the production CSS.
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // The palette is the mill's own front wall: a turmeric-yellow weighbridge room, a red
        // ochre wash along the foot of it, and white muggu painted over the red.
        haldi: '#FBC24B', // turmeric
        'haldi-soft': '#FFEDC6',
        jaju: '#9E3D27', // the red ochre wash. White text on it measures 6.6:1
        'jaju-dark': '#7C2C1B',
        leaf: '#47703F',

        'brand-bg': '#FFFDF8', // milled rice
        'brand-bg-alt': '#FFF3DC',
        'brand-cream': '#FFF9EC',
        'brand-dark': '#3A1B12', // the dark brown every heading and dark panel is set in
        'brand-primary': '#3A1B12',
        'brand-espresso': '#3A1B12',
        'brand-accent': '#F0E2C8',
        'brand-line': '#F0E2C8',

        // The orange of the V-chevron in the logo, sampled from the artwork. Fills and rules,
        // and text on brand-dark (5.8:1).
        'brand-secondary': '#F07F1A',

        // The logo orange measures only 2.6:1 on cream, so orange *text* on a light background
        // uses this burnt orange instead: 4.9:1 on cream, 5.1:1 on white, clearing WCAG AA.
        'brand-orange-ink': '#B05309',
        'brand-orange-soft': '#FFB878',

        // WhatsApp green, darkened from #1D9E5A. Every use of it carries white label text, and
        // the original measured 3.45:1, under AA for the labels on the sticky mobile bar, which
        // is the most-tapped control on the site. This reads 4.61:1.
        'brand-whatsapp': '#0A8742',

        'text-heading': '#3A1B12',
        'text-body': '#5A4136', // 8.9:1 on cream
        'text-muted': '#7A6355',
      },
      fontFamily: {
        // The main site's two families. Baloo 2 and Hind are drawn in every Indian script the
        // site is offered in, so a Telugu or Tamil page has the same voice as the English one.
        // Urdu keeps Nastaliq, which is what its readers expect.
        head: ['"Baloo 2"', 'Baloo Fallback', '"Baloo Tammudu 2"', '"Baloo Thambi 2"', '"Baloo Tamma 2"', 'Noto Nastaliq Urdu', 'sans-serif'],
        body: ['Hind', 'Hind Fallback', '"Hind Guntur"', '"Hind Madurai"', '"Hind Mysuru"', 'Noto Nastaliq Urdu', 'sans-serif'],
        hand: ['Kalam', 'cursive'], // captions under the photographs, English only

        // The brand pages (Surya, Dwaarka) keep the faces below.
        // Each webfont is followed immediately by its metric-matched fallback (defined in
        // index.css) so the swap when the real face arrives does not reflow the page.
        // The Noto families are for the Hindi / Telugu / Tamil / Kannada translations.
        sans: ['Montserrat', 'Montserrat Fallback', 'Noto Sans Devanagari', 'Noto Sans Telugu', 'Noto Sans Tamil', 'Noto Sans Kannada', 'Noto Nastaliq Urdu', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Cormorant Fallback', 'Noto Sans Telugu', 'Noto Nastaliq Urdu', 'serif'],
        display: ['Playfair Display', 'Playfair Fallback', 'Noto Sans Devanagari', 'Noto Sans Telugu', 'Noto Sans Tamil', 'Noto Sans Kannada', 'Noto Nastaliq Urdu', 'serif'],
      },
      boxShadow: {
        glass: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'glass-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        premium: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 1))',
      },
    },
  },
  plugins: [],
};
