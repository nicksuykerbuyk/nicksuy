/**
 * Alle gegevens van Nick Suy Webdesign op één plek.
 * Overgenomen van de oude WordPress-site nicksuy.be.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://nicksuy.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://nicksuy.nick-c6f.workers.dev',
  /** false zolang de site enkel op workers.dev staat: dan krijgt elke pagina noindex */
  live: false,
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
      /** TODO vóór livegang: mailserver van info@nicksuy.be */
      host: 'mail.nicksuy.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@nicksuy.be',
      /** Naam van de mailprovider voor de privacyverklaring */
      providerName: 'de mailprovider van nicksuy.be',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel vóór de livegang.
     */
    turnstileSiteKey: '1x00000000000000000000AA',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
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
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
