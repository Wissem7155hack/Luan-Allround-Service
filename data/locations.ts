// Location data for the German city landing pages.
// Descriptions are factual and contain no prices, no invented reviews and no placeholder map IDs.

export interface LocationData {
    city: string;
    slug: string;
    postalCode: string;
    region: string;
    description: string;
    landmarks: string[];
    services: string[];
    mapUrl: string;
    latitude?: number;
    longitude?: number;
}

export const locations: LocationData[] = [
    {
        city: 'Kuppenheim',
        slug: 'kuppenheim',
        postalCode: '76456',
        region: 'Baden-Württemberg',
        description:
            'Unser Betriebssitz liegt in Kuppenheim. Von hier aus führen wir Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege im Ort und in der umliegenden Region aus.',
        landmarks: [
            'Kuppenheim Innenstadt',
            'Kuppenheim-Süd',
            'Industriegebiet Kuppenheim',
            'Kuppenheimer Wald',
            'Murg-Uferbereich'
        ],
        services: [
            'Zaunbau und Zaunmontage',
            'Gartenpflege und Rasenmähen',
            'Heckenschnitt',
            'Pflasterarbeiten',
            'Terrassenbau',
            'Sichtschutz und Gabionen',
            'Rollrasenverlegung',
            'Reinigung von Außenflächen'
        ],
        mapUrl:
            'https://www.google.com/maps?q=Luan+Allround+Service,+Friedrichstra%C3%9Fe+100,+76456+Kuppenheim&output=embed',
        latitude: 48.8264987,
        longitude: 8.2535412
    },
    {
        city: 'Rastatt',
        slug: 'rastatt',
        postalCode: '76437',
        region: 'Baden-Württemberg',
        description:
            'Rastatt gehört zu unserem direkten Einsatzgebiet. Wir übernehmen Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege für private Grundstücke und gewerbliche Außenflächen.',
        landmarks: [
            'Schloss Rastatt',
            'Rastatter Innenstadt',
            'Rheinauenpark',
            'Rastatt-West',
            'Industriegebiet Rastatt-Süd'
        ],
        services: [
            'Zaunbau und Sichtschutz',
            'Gartenpflege',
            'Pflasterarbeiten und Wegebau',
            'Terrassenbau',
            'Rasenmähen und Vertikutieren',
            'Heckenschnitt und Formschnitt',
            'Reinigung von Außenflächen',
            'Gartenumgestaltung'
        ],
        mapUrl: 'https://www.google.com/maps?q=Rastatt,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 48.8585,
        longitude: 8.2035
    },
    {
        city: 'Baden-Baden',
        slug: 'baden-baden',
        postalCode: '76530',
        region: 'Baden-Württemberg',
        description:
            'In Baden-Baden realisieren wir Außenanlagen für Wohnhäuser und Gewerbeflächen. Dazu gehören Zaunbau, Terrassenbau, Pflasterarbeiten und die laufende Gartenpflege.',
        landmarks: [
            'Kurpark Baden-Baden',
            'Lichtentaler Allee',
            'Baden-Badener Innenstadt',
            'Weststadt',
            'Rebland'
        ],
        services: [
            'Gartengestaltung',
            'Zaunbau und Sichtschutz',
            'Gartenpflege',
            'Terrassenbau mit Naturstein',
            'Pflasterarbeiten',
            'Heckenschnitt und Formgehölze',
            'Reinigung von Außenflächen',
            'Rollrasenverlegung'
        ],
        mapUrl: 'https://www.google.com/maps?q=Baden-Baden,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 48.7606,
        longitude: 8.2405
    },
    {
        city: 'Karlsruhe',
        slug: 'karlsruhe',
        postalCode: '76131',
        region: 'Baden-Württemberg',
        description:
            'Für Karlsruhe und die angrenzenden Stadtteile bieten wir Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege an. Private Gärten und gewerbliche Flächen betreuen wir nach abgestimmtem Leistungsumfang.',
        landmarks: [
            'Karlsruher Stadtgebiet',
            'Durlach',
            'Neureut',
            'Mühlburg',
            'Südstadt'
        ],
        services: [
            'Zaunbau und Tormontage',
            'Gartenpflege für Privat und Gewerbe',
            'Pflasterarbeiten',
            'Einfahrten und Stellplätze',
            'Rasenpflege',
            'Heckenschnitt',
            'Reinigung von Außenflächen',
            'Grünflächenpflege'
        ],
        mapUrl: 'https://www.google.com/maps?q=Karlsruhe,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 49.0069,
        longitude: 8.4037
    },
    {
        city: 'Gaggenau',
        slug: 'gaggenau',
        postalCode: '76571',
        region: 'Baden-Württemberg',
        description:
            'In Gaggenau und den angrenzenden Ortschaften übernehmen wir Zaunmontage, Gartenpflege, Rasenpflege, Heckenschnitt und Pflasterarbeiten.',
        landmarks: [
            'Gaggenau Innenstadt',
            'Bad Rotenfels',
            'Freiolsheim',
            'Murgtal',
            'Industriegebiet Gaggenau'
        ],
        services: [
            'Zaunmontage',
            'Gartenpflege',
            'Rasenmähen',
            'Heckenschnitt',
            'Pflasterarbeiten',
            'Terrassenbau',
            'Reinigung von Außenflächen',
            'Kleinere Gartenarbeiten'
        ],
        mapUrl: 'https://www.google.com/maps?q=Gaggenau,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 48.8044,
        longitude: 8.3262
    },
    {
        city: 'Bischweier',
        slug: 'bischweier',
        postalCode: '76476',
        region: 'Baden-Württemberg',
        description:
            'Bischweier liegt in der Nähe unseres Betriebssitzes. Wir führen dort Zaunbau, Gartenpflege, Rasenpflege, Heckenschnitt und kleinere Pflasterarbeiten aus.',
        landmarks: [
            'Bischweier Ortskern',
            'Bischweier Wohngebiete',
            'Murgtal-Region'
        ],
        services: [
            'Zaunbau',
            'Gartenpflege',
            'Rasenmähen und Pflege',
            'Heckenschnitt',
            'Pflasterarbeiten',
            'Kleinere Gartenarbeiten',
            'Reinigung von Außenflächen',
            'Grünschnittentsorgung'
        ],
        mapUrl: 'https://www.google.com/maps?q=Bischweier,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 48.8569,
        longitude: 8.3167
    },
    {
        city: 'Waldbronn',
        slug: 'waldbronn',
        postalCode: '76337',
        region: 'Baden-Württemberg',
        description:
            'In Waldbronn bieten wir Zaunbau, Doppelstabmattenzäune, Sichtschutz, Pflasterarbeiten, Terrassenbau und Gartenpflege an. Die Ortsteile Reichenbach, Busenbach und Etzenrot gehören zum Einsatzgebiet.',
        landmarks: [
            'Waldbronn-Reichenbach',
            'Waldbronn-Busenbach',
            'Waldbronn-Etzenrot',
            'Kurpark Waldbronn',
            'Albtal-Region'
        ],
        services: [
            'Zaunbau und Zaunmontage',
            'Doppelstabmattenzäune 6/5/6 und 8/6/8',
            'Sichtschutzzäune',
            'Pflasterarbeiten',
            'Terrassenbau',
            'Gartenpflege',
            'Rollrasenverlegung',
            'Heckenschnitt'
        ],
        mapUrl: 'https://www.google.com/maps?q=Waldbronn,+Baden-W%C3%BCrttemberg&output=embed',
        latitude: 48.9264,
        longitude: 8.4735
    },
    {
        city: 'Landau',
        slug: 'landau',
        postalCode: '76829',
        region: 'Rheinland-Pfalz',
        description:
            'Für Landau in der Pfalz und die Südpfalz übernehmen wir Zaunbau, Doppelstabmattenzäune, Gabionen, Sichtschutz und Pflasterarbeiten.',
        landmarks: [
            'Landau Innenstadt',
            'Wollmesheimer Höhe',
            'Horst-Siedlung',
            'Queichheim',
            'Südpfalz-Region'
        ],
        services: [
            'Zaunbau',
            'Doppelstabmattenzäune',
            'Garten- und Industriezäune',
            'Pflasterarbeiten und Hofeinfahrten',
            'Gartenumgestaltung',
            'Sichtschutz und Tore'
        ],
        mapUrl: 'https://www.google.com/maps?q=Landau+in+der+Pfalz,+Rheinland-Pfalz&output=embed',
        latitude: 49.1986,
        longitude: 8.1167
    }
];

export const getLocationBySlug = (slug: string): LocationData | undefined => {
    return locations.find((loc) => loc.slug === slug);
};

export const getLocationSlugs = (): string[] => {
    return locations.map((loc) => loc.slug);
};
