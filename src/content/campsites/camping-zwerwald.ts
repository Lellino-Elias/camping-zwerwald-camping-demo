import type { CampsiteConfig } from "../types";

/**
 * Camping Zwerwald · Riezlern / Kleinwalsertal · Vorarlberg
 * Quelle: raw/digest (eigene Website) + contact.json. 100 % quellbelegt.
 * Bildarm: nur 1 eindeutig platzeigenes, ausreichend großes Foto (Hero) +
 * 1 platzgebundenes pincamp-Listenfoto (Camping-Kachel) + Logo. Alle übrigen
 * Bilder waren entweder < 800 px (geblockt) oder von anderen Plätzen/Regionen.
 * Pillars & Galerie bleiben daher leer und blenden sich ehrlich aus.
 */
const IMG = "/campsites/camping-zwerwald";

const campingZwerwald: CampsiteConfig = {
  name: "Camping Zwerwald",
  shortName: "Zwerwald",
  slug: "camping-zwerwald",
  ort: "Riezlern",
  region: "Kleinwalsertal",
  brandKind: "Camping",
  regionLong: "Kleinwalsertal · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Ruhig und sonnig, mitten im Zwerwald",
  claimEmphasis: "mitten im Zwerwald",
  emailDetail: "eure ruhige Waldlage mit Blick auf den Widderstein",
  intro:
    "Am Rande von Riezlern, eingebettet im Zwerwald, findest du einen ruhigen, sonnigen Platz mit Blick auf Widderstein und Ifen — nur rund einen Kilometer bis zur Ortsmitte, Sommer wie Winter.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Zwerwald Logo" },

  statement: {
    text: "Hier wachst du mitten im Wald auf und blickst auf die Berge des Kleinwalsertals.",
    emphasis: "blickst auf die Berge",
  },

  // Bildarm: keine drei eigenständigen, platzeigenen Fotos vorhanden → leer (Sektion blendet sich aus).
  pillars: [],

  usps: [
    "Ruhige, sonnige Lage",
    "Blick auf Widderstein & Ifen",
    "Beheizte Sanitäranlage",
    "Tipi mit Grillplatz",
    "Abenteuerspielplatz",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Klein, ruhig und mitten in der Natur",
    headingEmphasis: "mitten in der Natur",
    intro:
      "Ein überschaubarer Platz am Waldrand von Riezlern, persönlich geführt von Ottmar Hauth und Tina Gulisano — mit beheizter Sanitäranlage, Lebensmittelkiosk und kurzen Wegen ins Dorf.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/hero-zwerwald.webp`, alt: "Camping Zwerwald: Wohnwagen auf der Wiese mit Blick auf die Berge des Kleinwalsertals" },
  },

  camping: {
    heading: "Campen mitten im Zwerwald",
    intro:
      "Ein ruhiger Platz am Waldrand von Riezlern — mit modernen Stromanlagen, beheizter Sanitäranlage und allem, was einen entspannten Campingtag ausmacht.",
    // Bildarm: kein platzeigenes Featurefoto verfügbar (Enrichment versucht) → leer.
    features: [],
  },

  anreise: {
    heading: "So kommst du ins Kleinwalsertal",
    modes: [
      { title: "Mit dem Auto", text: "Über die A7 bis Oberstdorf, dann auf der B201 ins Kleinwalsertal nach Riezlern — der Platz liegt am Ortsrand." },
      { title: "Mit Bahn & Bus", text: "Bis Bahnhof Oberstdorf, von dort mit dem Walserbus ins Kleinwalsertal nach Riezlern." },
      { title: "Mit dem Flugzeug", text: "Die Flughäfen Memmingen und Friedrichshafen liegen rund eine bis eineinhalb Stunden entfernt." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Zwerwald",
    headingEmphasis: "Zwerwald",
    intro: "Ein ruhiger Platz am Waldrand mit Blick auf die Berge des Kleinwalsertals.",
    tag: "Sommer & Winter",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Zwerwald",
    headingEmphasis: "im Zwerwald",
    intro:
      "Sag uns Zeitraum und Personen — Ottmar Hauth und Tina Gulisano melden sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise: Stellplatz + 2 Erwachsene pro Nacht · zzgl. Kurtaxe (€ 3,90 pro Erwachsenem/Nacht) · Kinder 4–14 günstiger · Hund € 3 · Mindestaufenthalt für Wohnmobil und Caravan 3 Nächte · nur Barzahlung.",
    highlight: { title: "Ruhig am Waldrand", text: "Kleiner Platz mit Bergblick — nur rund 1 km bis zur Ortsmitte von Riezlern." },
    categories: [
      { id: "sommer", label: "Stellplatz Sommer", perNight: 21, perExtraGuest: 7 },
      { id: "winter", label: "Stellplatz Winter", perNight: 29, perExtraGuest: 8 },
    ],
  },

  kontakt: {
    coords: { lat: 47.349496, lng: 10.178719 },
    tel: "+43 5517 5727",
    telHref: "tel:+4355175727",
    mail: "specht@camping-zwerwald.de",
    adresse: "Zwerwaldstraße 32 · 6991 Riezlern · Kleinwalsertal",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default campingZwerwald;
