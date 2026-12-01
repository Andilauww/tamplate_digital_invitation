tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Color palette — Floral Silver (Deep Charcoal Ink, Dusk Steel Slate, Cool Pewter Silver, Alabaster Silk)
        'charcoal-ink': '#2A3646',    // Teks utama, tombol & aksen kontras gelap
        'steel-slate': '#465B76',     // Biru baja lembut untuk sorotan & ikon
        'pewter-silver': '#8E97A4',   // Abu perak lembut untuk garis & detail floral
        'mist-silver': '#B2B4C0',     // Perak kabut untuk bingkai & batas halus
        'frost-veil': '#E0DFE5',      // Kabut perak lembut untuk gradien latar
        'silk-white': '#F6F6F9',      // Putih sutra alabaster untuk kanvas & kartu kaca

        // Semantic aliases
        silver: {
          ink: '#2A3646',
          slate: '#465B76',
          pewter: '#8E97A4',
          mist: '#B2B4C0',
          frost: '#E0DFE5',
          silk: '#F6F6F9',
          pearl: '#FCFCFC',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        script: ['"Alex Brush"', '"Great Vibes"', 'cursive'],
      }
    }
  }
};
