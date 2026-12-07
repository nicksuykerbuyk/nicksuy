/** Paginatitels en omschrijvingen zoals ze op de oude site (Yoast) stonden, zodat de vindbaarheid behouden blijft. */
type Meta = { title: string; description?: string };

export const SEO = {
  home: {
    title: 'Nick Suy Webdesign - Website laten maken in Essen',
    description: 'Bij Nick Suy Webdesign kunt u uw nieuwe website laten maken. Ik bouw snelle en responsieve websites op maat van uw bedrijf.',
  },
  webdesign: {
    title: 'Nick Suy Webdesign - Website laten maken op maat van uw bedrijf',
    description:
      'Bij Nick Suy Webdesign kunt u uw nieuwe website laten maken. Ik bouw snelle en responsieve websites voor uw bedrijf, evenement of vereniging.',
  },
  realisaties: {
    title: 'Realisaties - Nick Suy Webdesign - Website laten maken',
    description: 'Bij Nick Suy Webdesign kunt u uw nieuwe professionele website laten maken. Bekijk mijn eerdere realisaties of neem contact op!',
  },
  contact: { title: 'Contact - Nick Suy Webdesign' },
  allIn: {
    title: 'Website laten maken zonder opstartkost - Nick Suy Webdesign',
    description:
      'Geen hoge opstartkosten of instapkosten meer! Je kan nu een website laten bouwen met een lage, maandelijkse afbetaling. Inclusief alle kosten!',
  },
  essen: {
    title: 'Website laten maken in Essen - Nick Suy Webdesign',
    description:
      'Bij Nick Suy Webdesign kun je je nieuwe website laten maken in Essen. Wij bouwen websites voor zelfstandigen, bedrijven en verenigingen.',
  },
  kalmthout: {
    title: 'Website laten maken in Kalmthout - Nick Suy Webdesign',
    description:
      'Bij Nick Suy Webdesign kun je je nieuwe website laten maken in Kalmthout. Wij bouwen websites voor zelfstandigen, bedrijven en verenigingen.',
  },
} satisfies Record<string, Meta> as Record<'home' | 'webdesign' | 'realisaties' | 'contact' | 'allIn' | 'essen' | 'kalmthout', Meta>;
