/**
 * Alle gegevens van Nick Suy Webdesign op één plek.
 * Overgenomen van de oude WordPress-site nicksuy.be.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://nicksuy.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://nicksuy.nick-c6f.workers.dev',
  /** false zolang de site enkel op workers.dev staat: dan krijgt elke pagina noindex (live sinds 8 december 2026) */
  live: true,
  name: 'Nick Suy Webdesign',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description:
    'Nick Suy Webdesign bouwt voor u een snelle en responsieve website op maat, aangevuld met een prachtig grafisch pakket. Onze naam is veranderd naar Billie Branding.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  /** De nieuwe naam van het bedrijf */
  billieBranding: 'https://billiebranding.be',

  contact: {
    /** Volledige naam zoals in de footer */
    person: 'Nick Suykerbuyk',
    email: 'info@nicksuy.be',
    phone: '',
    address: {
      street: 'Kapelstraat 99',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kapelstraat+99%2C+2910+Essen',
    vat: '',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Webdesign', href: '/webdesign/' },
    { label: 'Realisaties', href: '/realisaties/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Contact', href: '/contact/' } as { label: string; href: string } | null,

  socials: {
    facebook: 'https://www.facebook.com/nicksuywebdesign/',
    instagram: 'https://www.instagram.com/nicksuywebdesign/',
    linkedin: '',
  },

  /** Samenwerking grafisch design */
  designer: { name: 'Sofie Daelemans', url: 'https://www.instagram.com/sofie.grafischontwerp/' },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@nicksuy.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox (wachtwoord = Secret SMTP_PASSWORD).
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /** Afzender: het adres van de mailbox zelf (anders faalt SPF/DKIM). */
    from: { email: 'info@nicksuy.be', name: 'Nick Suy Webdesign' },
    smtp: {
      /** MXroute (zelfde mailserver als in de MX-records van nicksuy.be) */
      host: 'everest.mxrouting.net',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@nicksuy.be',
      /** Naam van de mailprovider voor de privacyverklaring */
      providerName: 'MXroute',
    },
    /** Turnstile site key (publiek), widget "Nick Suy Webdesign" in Cloudflare. Het geheim staat als Secret TURNSTILE_SECRET_KEY. */
    turnstileSiteKey: '0x4AAAAAAGl1DHbgjudY0k11',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-07',
    /** Hoe lang berichten via het formulier bewaard worden. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
