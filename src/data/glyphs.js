// Decorative glyph sets — pure visual texture, never language
export const glyphs = {
  kanji:      ['道','心','森','光','空','水','火','山','風','夢','静','和'],
  hanzi:      ['龍','易','智','變','觀','無','合','境','識','籍','傳','衡'],
  hieroglyphs:['𓅓','𓆣','𓂀','𓊹','𓏏','𓆓','𓅱','𓋹','𓎡','𓊪'],
  mayan:      ['𝋠','𝋡','𝋢','𝋣','𝋤','𝋥','𝋦','𝋧'],
  algebraic:  ['∑','∫','∂','∞','≈','√','∇','∴','∵','∀','∃','⊕','⊗','π','∆'],
};

// Chapter weighting — which scripts lead in each section
export const chapterWeighting = {
  home:    ['kanji','hanzi','hieroglyphs','mayan','algebraic'],
  about:   ['kanji','kanji','hanzi','hanzi','algebraic'],
  work:    ['algebraic','algebraic','algebraic','hanzi'],
  domains: ['hanzi','hanzi','hieroglyphs','hieroglyphs'],
  future:  ['mayan','mayan','algebraic','algebraic'],
  contact: [],
};

// Generate a set of glyph positions for a given chapter
export function generateGlyphSet(chapter, count = 10) {
  const weights = chapterWeighting[chapter] || chapterWeighting.home;
  if (weights.length === 0) return [];

  return Array.from({ length: count }, (_, i) => {
    const scriptKey = weights[Math.floor(Math.random() * weights.length)];
    const set = glyphs[scriptKey];
    const char = set[Math.floor(Math.random() * set.length)];

    return {
      id: i,
      char,
      script: scriptKey,
      x: 5 + Math.random() * 90,       // % from left
      y: 5 + Math.random() * 90,       // % from top
      size: 16 + Math.random() * 12,   // px — kept tight so no script dominates
      rotation: (Math.random() - 0.5) * 14, // slight rotation, never flip
      driftX: (Math.random() - 0.5) * 5,
      driftY: (Math.random() - 0.5) * 5,
      duration: 18 + Math.random() * 6,
    };
  });
}
