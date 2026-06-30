export const ASBL = {
  president: "Mohamed Azouzi",
  bce: "1012.534.203",
  hq: "Woluwe-Saint-Lambert, 1200 Bruxelles",
  phone: "+32 470 533 514",
  email: "azmo007@protonmail.com",
};

export const PRESS = [
  {
    id: "dh",
    source: "La Dernière Heure",
    date: "3 mars 2026",
    url: "https://www.dhnet.be/actu/faits/2026/03/03/jai-fait-sauter-35-redevances-de-parkingbrussels-lincroyable-histoire-de-hicham-qui-croulait-sous-les-amendes-WOMKVYLX5JHXPBPVNRC4WPYHD4/",
  },
  {
    id: "bt1",
    source: "Bruxelles Today",
    date: "8 mars 2026",
    title: "Aide aux contestations de sanctions",
    url: "https://www.bruxellestoday.be/actualite/sos-citizens-assication-aide-contestations-sanctions-redevances.html",
  },
  {
    id: "bt2",
    source: "Bruxelles Today",
    date: "mars 2026",
    title: "Parking.brussels ignore les contestations e-mail",
    url: "https://www.bruxellestoday.be/actualite/parking-brussels-ignore-contestations-mail.html",
  },
];

export const SOLUTIONS = [
  { icon: "Car", label: "Scan-cars", desc: "Erreurs GPS, double passage, avis abusifs" },
  { icon: "ShieldCheck", label: "Cartes riverains & PMR", desc: "Expiration sans avertissement de la commune" },
  { icon: "Scale", label: "LEZ & amendes SAC", desc: "Signalétique confuse, règles opaques" },
  { icon: "FileText", label: "Rappels & huissiers", desc: "Frais majorés sur des contestations ignorées" },
];

export const GUIDE = [
  {
    id: "scancar",
    title: "Avis de scan-car",
    steps: ["Ne payez pas — payer = accepter", "Demandez les photos du constat (10 jours)", "Gardez votre preuve (ticket, capture 4411)"],
    tip: "10 jours ouvrables pour contester par écrit.",
  },
  {
    id: "riverain",
    title: "Carte riverain expirée",
    steps: ["Renouvelez votre carte immédiatement", "Rassemblez vos anciennes cartes", "Invoquez l'absence de rappel de la commune"],
    tip: "Ne laissez pas s'accumuler les avis.",
  },
  {
    id: "pmr",
    title: "Carte PMR verbalisée",
    steps: ["Copie recto-verso de votre carte PMR", "Envoyez-la avec le n° de redevance", "Rappelez la gratuité légale"],
    tip: "La copie suffit généralement à annuler.",
  },
  {
    id: "huissier",
    title: "Rappel majoré / huissier",
    steps: ["Retrouvez votre 1ère contestation", "Signalez que le dossier était en litige", "Vérifiez la légalité des frais"],
    tip: "Si vous aviez contesté, la majoration est contestable.",
  },
];

export const COMMUNES = [
  'Anderlecht', 'Auderghem', 'Berchem-Ste-Agathe', 'Bruxelles-Ville',
  'Etterbeek', 'Evere', 'Forest', 'Ganshoren', 'Ixelles', 'Jette',
  'Koekelberg', 'Molenbeek', 'Saint-Gilles', 'Saint-Josse',
  'Schaerbeek', 'Uccle', 'Watermael-Boitsfort',
  'Woluwe-Saint-Lambert', 'Woluwe-Saint-Pierre',
];
