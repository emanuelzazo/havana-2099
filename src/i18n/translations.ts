// Full EN/ES copy dictionary for the Havana 2099 one-pager.
// The site's original hardcoded copy is English, so `en` is the source of truth;
// `es` is a full translation kept in sync key-for-key (enforced by the shared type below).

const en = {
  nav: {
    links: {
      story: "Story",
      gameplay: "Gameplay",
      characters: "Characters",
      arsenal: "Arsenal",
      map: "Map",
      factions: "Factions",
    },
    preorder: "Pre-order",
    toggleMenu: "Toggle menu",
    logoAlt: "Havana 2099",
  },

  hero: {
    imageAlt: "Havana 2099",
    badge: "A New World · 2099",
    title: "HAVANA 2099",
    taglineLine1: "The island never disappeared.",
    taglineLine2: "The future only changed who owned it.",
    preorder: "Pre-order",
    watchTrailer: "Watch trailer",
    scroll: "Scroll",
  },

  story: {
    imageAlt: "Havana 2099 skyline",
    index: "01",
    label: "The Story",
    title: "A city rebuilt on the ruins of a broken promise.",
    body: "By 2099, five corporations own what used to be a nation. Havana rose from the water on steel and light — and beneath its neon skin, a resistance waits for its moment.",
  },

  malecon: {
    imageAlt: "El Malecón, 2099",
    index: "02",
    label: "El Malecón, 2099",
    title: "Where the sea still remembers what the city forgot.",
  },

  gameplay: {
    index: "03",
    label: "Gameplay",
    title: "Three ways to survive the city.",
    items: {
      combat: {
        title: "Combat",
        desc: "Full-body cyberware combat, brutal and precise. Every implant changes how you fight.",
      },
      hacking: {
        title: "Hacking",
        desc: "Breach corporate systems from the inside. Turn the city's own network against it.",
      },
      exploration: {
        title: "Exploration",
        desc: "A living megacity, vertical and unforgiving. Every district hides a different truth.",
      },
    },
  },

  characters: {
    index: "04",
    label: "Characters",
    items: {
      main: {
        name: "Ana Reyes",
        role: "The Protagonist",
        desc: "A former state engineer turned rogue operative, moving between the city's rival powers.",
      },
      rebel: {
        name: "Kiko",
        role: "The Rebel",
        desc: "Leader of the Malecón underground, fighting to keep the old Havana alive.",
      },
      corporation: {
        name: "Director Voss",
        role: "The Executive",
        desc: "Face of Solvex Corp, architect of the city's new order — and its final safeguard.",
      },
    },
  },

  weapons: {
    index: "05",
    label: "Arsenal",
    title: "Weapons built for the vertical war.",
    prevAria: "Previous weapon",
    nextAria: "Next weapon",
    stats: {
      power: "Power",
      range: "Range",
      control: "Control",
    },
    items: {
      "Cazador MK-IV": { type: "Assault Rifle" },
      "Pulso Ion": { type: "Energy Pistol" },
      "Segador Silencioso": { type: "Monoblade" },
      "Tormenta EMP": { type: "Tech Launcher" },
      "Vigía .50": { type: "Marksman Rifle" },
      "Enjambre": { type: "Smart SMG" },
    },
  },

  vehicles: {
    index: "06",
    label: "Garage",
    title: "Machines that outrun the grid.",
    prevAria: "Previous vehicle",
    nextAria: "Next vehicle",
    topSpeed: "Top Speed",
    power: "Power",
    drivetrain: "Drivetrain",
    items: {
      "Interceptor V12": { type: "Pursuit Coupe", grip: "AWD · Mag-lock" },
      "Nómada ATV": { type: "All-Terrain Rig", grip: "6x6 · Amphibious" },
      "Fantasma GT": { type: "Stealth Sedan", grip: "RWD · Cloak-frame" },
      "Halcón X": { type: "Hover Bike", grip: "Gyro-stabilized" },
    },
  },

  drones: {
    index: "07",
    label: "Autonomous Tech",
    title: "Eyes above the city, always.",
    items: {
      "Scout-1": { role: "Recon" },
      "Sentinel": { role: "Defense" },
      "Ráfaga": { role: "Strike" },
    },
  },

  cityMap: {
    index: "08",
    label: "City Map",
    title: "Four districts. One tangled city.",
    imageAlt: "Havana 2099 holographic map",
    hotspots: {
      spire: {
        name: "Corporate Spire",
        desc: "Solvex HQ. The tallest structure on the island.",
      },
      malecon: {
        name: "Malecón Underground",
        desc: "Resistance strongholds beneath the seawall.",
      },
      vedado: {
        name: "Vedado Grid",
        desc: "Dense residential blocks, heavily surveilled.",
      },
      port: {
        name: "Free Port",
        desc: "The last unregulated trade zone in Havana.",
      },
    },
  },

  factions: {
    index: "09",
    label: "Factions",
    title: "Pick a side. Every side has a price.",
    items: {
      corporation: {
        name: "Corporation",
        desc: "Five conglomerates run the grid, the water, and the law.",
      },
      resistance: {
        name: "Resistance",
        desc: "The Malecón underground, fighting to keep Havana's memory alive.",
      },
      "black-market": {
        name: "Black Market",
        desc: "Contraband tech, false papers, and favors that always cost more later.",
      },
      security: {
        name: "Autonomous Security",
        desc: "AI enforcement units patrol every district, judge and executioner.",
      },
    },
  },

  gallery: {
    index: "10",
    label: "Gallery",
    title: "A city worth looking at twice.",
    captions: {
      "15-gallery-01": "Vedado Grid, dusk",
      "16-gallery-02": "Corporate Spire, interior",
      "17-gallery-03": "Free Port, night market",
      "18-gallery-04": "Malecón, low tide",
    },
  },

  trailer: {
    index: "11",
    label: "Trailer",
    title: "See Havana before you land there.",
    imageAlt: "Havana 2099 official trailer",
    officialTrailer: "Official Trailer",
    duration: "02:14",
    playAria: "Play trailer",
    closeAria: "Close",
    modalTitle: "Havana 2099",
    comingSoon: "Trailer coming soon.",
  },

  footer: {
    logoAlt: "Havana 2099",
    title: "The city is waiting.",
    desc: "An open-world RPG set in a reclaimed, corporate-run Havana. Coming to all major platforms.",
    platformsLabel: "Platforms",
    communityLabel: "Community",
    platforms: {
      Steam: "Steam",
      "Epic Games": "Epic Games",
      Xbox: "Xbox",
      PlayStation: "PlayStation",
    },
    social: {
      Discord: "Discord",
      Twitter: "Twitter",
    },
    copyright: "© 2099 Solvex Interactive. All rights reserved.",
    fiction: "Havana 2099 is a work of fiction.",
  },
};

const es: typeof en = {
  nav: {
    links: {
      story: "Historia",
      gameplay: "Jugabilidad",
      characters: "Personajes",
      arsenal: "Arsenal",
      map: "Mapa",
      factions: "Facciones",
    },
    preorder: "Reservar",
    toggleMenu: "Alternar menú",
    logoAlt: "Havana 2099",
  },

  hero: {
    imageAlt: "Havana 2099",
    badge: "Un Nuevo Mundo · 2099",
    title: "HAVANA 2099",
    taglineLine1: "La isla nunca desapareció.",
    taglineLine2: "El futuro solo cambió quién era su dueño.",
    preorder: "Reservar",
    watchTrailer: "Ver tráiler",
    scroll: "Desplázate",
  },

  story: {
    imageAlt: "Horizonte de Havana 2099",
    index: "01",
    label: "La Historia",
    title: "Una ciudad reconstruida sobre las ruinas de una promesa rota.",
    body: "Para 2099, cinco corporaciones son dueñas de lo que antes era una nación. La Habana se alzó del agua sobre acero y luz — y bajo su piel de neón, una resistencia espera su momento.",
  },

  malecon: {
    imageAlt: "El Malecón, 2099",
    index: "02",
    label: "El Malecón, 2099",
    title: "Donde el mar todavía recuerda lo que la ciudad olvidó.",
  },

  gameplay: {
    index: "03",
    label: "Jugabilidad",
    title: "Tres formas de sobrevivir a la ciudad.",
    items: {
      combat: {
        title: "Combate",
        desc: "Combate cibernético de cuerpo completo, brutal y preciso. Cada implante cambia tu forma de luchar.",
      },
      hacking: {
        title: "Hackeo",
        desc: "Vulnera los sistemas corporativos desde dentro. Vuelve la propia red de la ciudad en su contra.",
      },
      exploration: {
        title: "Exploración",
        desc: "Una megaciudad viva, vertical e implacable. Cada distrito esconde una verdad distinta.",
      },
    },
  },

  characters: {
    index: "04",
    label: "Personajes",
    items: {
      main: {
        name: "Ana Reyes",
        role: "La Protagonista",
        desc: "Una antigua ingeniera del Estado convertida en operativa fuera de la ley, moviéndose entre los poderes rivales de la ciudad.",
      },
      rebel: {
        name: "Kiko",
        role: "El Rebelde",
        desc: "Líder del bajo mundo del Malecón, luchando por mantener viva a la vieja Habana.",
      },
      corporation: {
        name: "Director Voss",
        role: "El Ejecutivo",
        desc: "Rostro de Solvex Corp, arquitecto del nuevo orden de la ciudad — y su última salvaguarda.",
      },
    },
  },

  weapons: {
    index: "05",
    label: "Arsenal",
    title: "Armas construidas para la guerra vertical.",
    prevAria: "Arma anterior",
    nextAria: "Arma siguiente",
    stats: {
      power: "Poder",
      range: "Alcance",
      control: "Control",
    },
    items: {
      "Cazador MK-IV": { type: "Rifle de Asalto" },
      "Pulso Ion": { type: "Pistola de Energía" },
      "Segador Silencioso": { type: "Monohoja" },
      "Tormenta EMP": { type: "Lanzador Técnico" },
      "Vigía .50": { type: "Rifle de Precisión" },
      "Enjambre": { type: "Subfusil Inteligente" },
    },
  },

  vehicles: {
    index: "06",
    label: "Garaje",
    title: "Máquinas que superan a la red.",
    prevAria: "Vehículo anterior",
    nextAria: "Vehículo siguiente",
    topSpeed: "Velocidad Máxima",
    power: "Potencia",
    drivetrain: "Tracción",
    items: {
      "Interceptor V12": { type: "Cupé de Persecución", grip: "AWD · Mag-lock" },
      "Nómada ATV": { type: "Vehículo Todoterreno", grip: "6x6 · Anfibio" },
      "Fantasma GT": { type: "Sedán Sigiloso", grip: "RWD · Chasis Camuflado" },
      "Halcón X": { type: "Moto Voladora", grip: "Giroestabilizada" },
    },
  },

  drones: {
    index: "07",
    label: "Tecnología Autónoma",
    title: "Ojos sobre la ciudad, siempre.",
    items: {
      "Scout-1": { role: "Reconocimiento" },
      "Sentinel": { role: "Defensa" },
      "Ráfaga": { role: "Ataque" },
    },
  },

  cityMap: {
    index: "08",
    label: "Mapa de la Ciudad",
    title: "Cuatro distritos. Una ciudad enredada.",
    imageAlt: "Mapa holográfico de Havana 2099",
    hotspots: {
      spire: {
        name: "Aguja Corporativa",
        desc: "Sede de Solvex. La estructura más alta de la isla.",
      },
      malecon: {
        name: "Malecón Clandestino",
        desc: "Bastiones de la resistencia bajo el muro del malecón.",
      },
      vedado: {
        name: "Cuadrícula de Vedado",
        desc: "Bloques residenciales densos, fuertemente vigilados.",
      },
      port: {
        name: "Puerto Libre",
        desc: "La última zona de comercio no regulada en La Habana.",
      },
    },
  },

  factions: {
    index: "09",
    label: "Facciones",
    title: "Elige un bando. Cada bando tiene un precio.",
    items: {
      corporation: {
        name: "Corporación",
        desc: "Cinco conglomerados controlan la red, el agua y la ley.",
      },
      resistance: {
        name: "Resistencia",
        desc: "El bajo mundo del Malecón, luchando por mantener viva la memoria de La Habana.",
      },
      "black-market": {
        name: "Mercado Negro",
        desc: "Tecnología de contrabando, papeles falsos y favores que siempre cuestan más después.",
      },
      security: {
        name: "Seguridad Autónoma",
        desc: "Unidades de IA patrullan cada distrito, jueces y verdugos a la vez.",
      },
    },
  },

  gallery: {
    index: "10",
    label: "Galería",
    title: "Una ciudad que vale la pena mirar dos veces.",
    captions: {
      "15-gallery-01": "Cuadrícula de Vedado, atardecer",
      "16-gallery-02": "Aguja Corporativa, interior",
      "17-gallery-03": "Puerto Libre, mercado nocturno",
      "18-gallery-04": "Malecón, marea baja",
    },
  },

  trailer: {
    index: "11",
    label: "Tráiler",
    title: "Ve La Habana antes de aterrizar allí.",
    imageAlt: "Tráiler oficial de Havana 2099",
    officialTrailer: "Tráiler Oficial",
    duration: "02:14",
    playAria: "Reproducir tráiler",
    closeAria: "Cerrar",
    modalTitle: "Havana 2099",
    comingSoon: "Tráiler próximamente.",
  },

  footer: {
    logoAlt: "Havana 2099",
    title: "La ciudad espera.",
    desc: "Un RPG de mundo abierto ambientado en una Habana recuperada y controlada por corporaciones. Próximamente en todas las plataformas principales.",
    platformsLabel: "Plataformas",
    communityLabel: "Comunidad",
    platforms: {
      Steam: "Steam",
      "Epic Games": "Epic Games",
      Xbox: "Xbox",
      PlayStation: "PlayStation",
    },
    social: {
      Discord: "Discord",
      Twitter: "Twitter",
    },
    copyright: "© 2099 Solvex Interactive. Todos los derechos reservados.",
    fiction: "Havana 2099 es una obra de ficción.",
  },
};

export const translations = { en, es };
export type Translations = typeof en;
