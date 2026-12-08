// Service data for the German service and location landing pages.
// Content is factual and intentionally contains no prices or price ranges.

export interface ServiceData {
    name: string;
    slug: string;
    description: string;
    longDescription: string;
    features: string[];
    keywords: string[];
    faqs: Array<{
        question: string;
        answer: string;
    }>;
}

export const services: ServiceData[] = [
    {
        name: 'Zaunbau',
        slug: 'zaunbau',
        description: 'Montage von Doppelstabmattenzäunen, Sichtschutz, Gabionen und passenden Toren',
        longDescription: 'Zaunbau für private Grundstücke, Vereine und Gewerbeflächen: Wir montieren Doppelstabmattenzäune in den gängigen Drahtstärken 6/5/6 und 8/6/8, Sichtschutzelemente, Gabionen und Toranlagen. Die Pfosten werden nach Untergrund und Zaunhöhe frostsicher einbetoniert, die Elemente fluchtrecht ausgerichtet und die Tore auf ihre späteren Nutzungslasten abgestimmt. Oberflächen aus Feuerverzinkung mit Pulverbeschichtung sind in Anthrazit RAL 7016, Moosgrün RAL 6005 und weiteren Farbtönen erhältlich.',
        features: [
            'Doppelstabmattenzäune 6/5/6 und 8/6/8',
            'Feuerverzinkte und pulverbeschichtete Oberflächen',
            'Frostsichere Punktfundamente',
            'Anthrazit RAL 7016 und Moosgrün RAL 6005',
            'Sichtschutzstreifen und Holzelemente',
            'Gabionen und Steinzäune',
            'Flügel- und Schiebetore'
        ],
        keywords: ['Doppelstabmattenzaun', 'Zaunmontage', 'Gabionenzaun', 'Sichtschutz', 'Zaun aufstellen'],
        faqs: [
            {
                question: 'Welche Doppelstabmattenzaun-Qualitäten sind üblich?',
                answer: 'Die Bezeichnung 6/5/6 bedeutet: 6 mm starke horizontale Drähte, 5 mm vertikale Drähte und wieder 6 mm horizontal. 8/6/8 ist die schwerere Ausführung mit 8 mm horizontalen Drähten. Für höhere Zäune und windexponierte Lagen ist die stärkere Variante die robustere Wahl.'
            },
            {
                question: 'Wie lange dauert eine Zaunmontage?',
                answer: 'Die Montagezeit hängt von Zaunlänge, Untergrund und Toranlage ab. Ein überschaubarer Gartenzaun ist häufig an einem bis zwei Arbeitstagen montiert. Bei Punktfundamenten kommt die Aushärtungszeit des Betons hinzu, bevor die Elemente endgültig belastet werden.'
            },
            {
                question: 'Ist für einen Zaun in Baden-Württemberg eine Genehmigung nötig?',
                answer: 'Das hängt von Höhe, Standort und örtlichen Vorgaben ab. Einfriedungen sind in Baden-Württemberg bis zu einer bestimmten Höhe verfahrensfrei, kommunale Satzungen und Bebauungspläne können jedoch abweichen. Vor der Montage lohnt sich ein Blick in die örtlichen Vorgaben und gegebenenfalls ein Gespräch mit der Gemeinde.'
            }
        ]
    },
    {
        name: 'Rasenpflege',
        slug: 'rasenpflege',
        description: 'Rasenmähen, Vertikutieren, Düngen, Nachsäen und professionelle Rasenpflege',
        longDescription: 'Ein dichter Rasen entsteht durch regelmäßige, auf den Standort abgestimmte Pflege. Wir mähen in einer für die Jahreszeit passenden Schnitthöhe, entfernen Moos und Filz durch Vertikutieren, düngen bedarfsgerecht und reparieren lückenhafte Flächen durch Nachsaat. Bei stark verdichteten Böden prüfen wir vorab, ob eine Bodenlockerung sinnvoll ist. Die Pflegeintervalle richten sich nach Wachstum, Witterung und Nutzung der Fläche.',
        features: [
            'Rasenmähen in passender Schnitthöhe',
            'Vertikutieren und Moosentfernung',
            'Bedarfsgerechte Düngung',
            'Nachsaat und Rasenreparatur',
            'Bewässerungsberatung',
            'Rollrasenverlegung',
            'Pflege für Privat- und Gewerbeflächen'
        ],
        keywords: ['Rasenmähen', 'Vertikutieren', 'Rasenpflege', 'Rollrasen verlegen', 'Rasen düngen'],
        faqs: [
            {
                question: 'Wie oft sollte der Rasen gemäht werden?',
                answer: 'In der Hauptwachstumsphase von April bis Oktober ist ein Schnitt etwa alle sieben bis zehn Tage sinnvoll. Bei Trockenheit oder kühler Witterung wächst der Rasen langsamer und das Intervall kann länger sein. Wichtig ist, nicht mehr als rund ein Drittel der Blattmasse auf einmal zu entfernen.'
            },
            {
                question: 'Wann ist die beste Zeit zum Vertikutieren?',
                answer: 'Der frühe Frühling ist meist günstig, wenn der Boden abgetrocknet ist und der Rasen wieder zu wachsen beginnt. Bei starkem Moosbefall kann im Herbst ein zweiter Durchgang sinnvoll sein. Vor dem Vertikutieren sollte der Rasen nicht zu kurz und der Boden nicht zu nass sein.'
            },
            {
                question: 'Was hilft gegen Moos im Rasen?',
                answer: 'Moos deutet häufig auf Verdichtung, Staunässe, zu wenig Licht oder einen zu tiefen Schnitt hin. Vertikutieren allein löst das Problem selten. Sinnvoll sind eine Bodenuntersuchung, eine Verbesserung der Belüftung und eine angepasste Düngung, damit der Rasen wieder dichter wächst.'
            }
        ]
    },
    {
        name: 'Gartenpflege',
        slug: 'gartenpflege',
        description: 'Ganzjährige Gartenpflege: Heckenschnitt, Beetpflege, Laubentfernung und Grünschnittentsorgung',
        longDescription: 'Gartenpflege umfasst alle wiederkehrenden Arbeiten, die einen Garten dauerhaft gepflegt halten: Heckenschnitt, Formschnitt von Gehölzen, Beetpflege, Unkrautregulierung, Laubentfernung im Herbst und die fachgerechte Entsorgung von Grünschnitt. Für Privatgärten, Wohnanlagen und Gewerbeflächen stimmen wir die Pflegetermine auf die Vegetation und die gesetzlichen Schnittzeiten ab.',
        features: [
            'Heckenschnitt und Formschnitt',
            'Beetpflege und Unkrautregulierung',
            'Laubentfernung im Herbst',
            'Grünschnittentsorgung',
            'Saisonale Pflegearbeiten',
            'Pflege für Wohnanlagen und Gewerbeflächen',
            'Individuelle Pflegeintervalle'
        ],
        keywords: ['Gartenpflege', 'Heckenschnitt', 'Beetpflege', 'Baumpflege', 'Gartenservice'],
        faqs: [
            {
                question: 'Bieten Sie regelmäßige Gartenpflege an?',
                answer: 'Ja. Wir vereinbaren wiederkehrende Pflegetermine für Privatgärten, Wohnanlagen und Gewerbeflächen. Der Umfang richtet sich nach Fläche, Pflanzenbestand und gewünschtem Pflegezustand.'
            },
            {
                question: 'Entsorgen Sie den Grünschnitt?',
                answer: 'Ja, wir übernehmen den Grünschnitt und entsorgen ihn fachgerecht. Bei größeren Mengen stimmen wir die Abholung und Entsorgung vorab ab.'
            },
            {
                question: 'Wann dürfen Hecken geschnitten werden?',
                answer: 'Nach § 39 Bundesnaturschutzgesetz sind zwischen dem 1. März und dem 30. September keine radikalen Rückschnitte an Hecken, Gebüschen und Gehölzen erlaubt. Schonende Formschnitte zur Pflege des Zuwachses sind in diesem Zeitraum grundsätzlich möglich. Für größere Eingriffe ist die örtliche Baumschutzsatzung zu beachten.'
            }
        ]
    },
    {
        name: 'Rollrasen',
        slug: 'rollrasen',
        description: 'Bodenvorbereitung und Verlegung von Rollrasen für eine sofort nutzbare Rasenfläche',
        longDescription: 'Rollrasen ist die schnellste Möglichkeit, eine geschlossene Rasenfläche anzulegen. Entscheidend ist die Vorbereitung: Der alte Bewuchs wird entfernt, der Oberboden gelockert und planiert, bei Bedarf wird eine Tragschicht eingebaut und rückverdichtet. Die Rollen werden versetzt verlegt, angedrückt und ausreichend bewässert. In der Anwachsphase ist regelmäßige Bewässerung wichtig, danach kann die Fläche schrittweise belastet werden.',
        features: [
            'Entfernung des alten Bewuchses',
            'Bodenvorbereitung und Planierung',
            'Bedarfgerechter Oberbodenaufbau',
            'Verlegung in versetzten Bahnen',
            'Andrücken und Wässern',
            'Pflegehinweise zur Anwachsphase',
            'Sofort geschlossene Rasenfläche'
        ],
        keywords: ['Rollrasen verlegen', 'Fertigrasen', 'Rasen Neuanlage', 'Bodenvorbereitung'],
        faqs: [
            {
                question: 'Wie lange dauert die Rollrasenverlegung?',
                answer: 'Ein überschaubarer Garten ist bei vorbereitetem Untergrund häufig an einem Tag verlegt. Die Dauer hängt vor allem von Fläche, Bodenbeschaffenheit und der nötigen Bodenvorbereitung ab.'
            },
            {
                question: 'Wann kann der Rollrasen betreten werden?',
                answer: 'In der ersten Zeit sollte die Fläche möglichst wenig belastet werden. Nach dem Anwachsen und bei ausreichender Durchwurzelung kann die Nutzung schrittweise wieder aufgenommen werden. Die genaue Dauer hängt von Witterung, Boden und Pflege ab.'
            },
            {
                question: 'Wie oft muss frisch verlegter Rollrasen gewässert werden?',
                answer: 'In den ersten Tagen ist der Wasserbedarf hoch, besonders bei sonniger und windiger Witterung. Der Oberboden sollte gleichmäßig feucht bleiben, ohne dass sich Staunässe bildet. Danach wird die Bewässerung nach Witterung und Wachstum angepasst.'
            }
        ]
    },
    {
        name: 'Heckenschnitt',
        slug: 'heckenschnitt',
        description: 'Fachgerechter Heckenschnitt für Thuja, Kirschlorbeer, Liguster und weitere Heckenarten',
        longDescription: 'Hecken brauchen den richtigen Schnittzeitpunkt und eine saubere Schnittführung, damit sie dicht und gesund bleiben. Wir schneiden Thuja, Kirschlorbeer, Liguster, Hainbuche und andere Heckenarten je nach Pflanzenart und Wuchsphase. Die gesetzlichen Schnittzeiten werden eingehalten, der Grünschnitt wird übernommen. Bei überalterten Hecken prüfen wir vorab, ob ein stärkerer Rückschnitt oder eine Erneuerung sinnvoller ist.',
        features: [
            'Formschnitt für verschiedene Heckenarten',
            'Thuja, Kirschlorbeer, Liguster und Hainbuche',
            'Schnittzeiten nach BNatSchG',
            'Radikalrückschnitt nach Prüfung',
            'Saubere Schnittkanten',
            'Grünschnittentsorgung',
            'Wiederkehrende Pflegetermine'
        ],
        keywords: ['Heckenschnitt', 'Hecke schneiden', 'Thujahecke', 'Formschnitt', 'Hecke kürzen'],
        faqs: [
            {
                question: 'Wann dürfen Hecken geschnitten werden?',
                answer: 'Radikale Rückschnitte sind nach Bundesnaturschutzgesetz nur vom 1. Oktober bis 28. Februar zulässig. Schonende Pflege- und Formschnitte sind außerhalb der Brutzeit auch im Sommer möglich. Vor größeren Eingriffen prüfen wir die örtlichen Vorgaben.'
            },
            {
                question: 'Wie oft sollte eine Hecke geschnitten werden?',
                answer: 'Das hängt von Heckenart und Wuchsgeschwindigkeit ab. Viele Hecken werden ein- bis zweimal pro Jahr in Form gebracht. Ein zu später oder zu starker Schnitt kann bei manchen Arten zu kahlen Stellen führen.'
            },
            {
                question: 'Wird der Schnitt direkt mitgenommen?',
                answer: 'Ja, wir übernehmen den anfallenden Grünschnitt in der Regel direkt und entsorgen ihn fachgerecht. Bei besonders großen Mengen wird die Entsorgung vorab abgestimmt.'
            }
        ]
    },
    {
        name: 'Pflasterarbeiten',
        slug: 'pflasterarbeiten',
        description: 'Pflasterarbeiten für Einfahrten, Wege, Hof- und Gartenflächen',
        longDescription: 'Pflasterflächen halten, wenn Unterbau, Entwässerung und Verlegung zusammenpassen. Wir bauen die Tragschicht lagenweise ein, verdichten sie mit geeigneten Geräten und stellen das nötige Gefälle sicher. Je nach Nutzung kommen Betonpflaster, Naturstein, Ökopflaster oder großformatige Platten zum Einsatz. Randsteine werden fachgerecht eingefasst, die Fugen nach Materialwahl mit Sand, Splitt oder Mörtel verfüllt.',
        features: [
            'Einfahrten und Stellplätze',
            'Gartenwege und Terrassenflächen',
            'Betonpflaster, Naturstein und Ökopflaster',
            'Lagenweiser Tragschichtaufbau',
            'Gefälle und Entwässerung',
            'Randsteine und Einfassungen',
            'Fugensand, Splitt oder Fugenmörtel'
        ],
        keywords: ['Pflasterarbeiten', 'Terrasse pflastern', 'Einfahrt pflastern', 'Naturstein verlegen'],
        faqs: [
            {
                question: 'Wie wird eine Einfahrt vor Frostschäden geschützt?',
                answer: 'Wichtig sind ein ausreichend dimensionierter, verdichteter Unterbau, eine wasserdurchlässige Tragschicht und ein Gefälle, das Wasser zuverlässig ableitet. Staunässe und unzureichende Verdichtung sind häufige Ursachen für Absackungen und Frostschäden.'
            },
            {
                question: 'Wie lange hält eine fachgerecht verlegte Pflasterfläche?',
                answer: 'Bei passendem Unterbau, korrekter Entwässerung und regelmäßiger Pflege kann eine Pflasterfläche viele Jahrzehnte halten. Wie lange genau, hängt von Material, Nutzung, Bodenverhältnissen und Pflege ab.'
            },
            {
                question: 'Welches Pflaster eignet sich für eine Einfahrt?',
                answer: 'Für befahrbare Flächen sollten Pflastersteine und Unterbau auf die tatsächliche Belastung ausgelegt sein. Betonpflaster ist robust und pflegeleicht, Naturstein bietet eine hochwertige Optik. Ökopflaster kann die Versickerung begünstigen, wenn der Untergrund dafür geeignet ist.'
            }
        ]
    },
    {
        name: 'Terrassenbau',
        slug: 'terrassenbau',
        description: 'Terrassen aus Naturstein, Keramik, Holz oder WPC mit fundiertem Unterbau',
        longDescription: 'Eine Terrasse ist ein dauerhaft genutzter Außenbereich und braucht einen tragfähigen, entwässerten Unterbau. Wir verlegen Naturstein, großformatige Keramikplatten, Betonplatten, Holz- oder WPC-Dielen. Das Gefälle wird vom Gebäude weg ausgebildet, damit Oberflächenwasser zuverlässig abläuft. Anschlüsse an Fassade, Geländer und Stufen werden sauber ausgeführt, die Materialwahl wird auf Nutzung und Pflegeaufwand abgestimmt.',
        features: [
            'Naturstein und Betonplatten',
            'Großformatige Keramikplatten',
            'Holzterrassen aus Lärche oder Douglasie',
            'WPC-Terrassen',
            'Gefälle und Entwässerung',
            'Terrassenstufen und Anschlüsse',
            'Unterkonstruktion je nach Material'
        ],
        keywords: ['Terrassenbau', 'Holzterrasse', 'Naturstein Terrasse', 'WPC Terrasse', 'Terrasse bauen'],
        faqs: [
            {
                question: 'Welches Terrassenmaterial ist pflegeleicht?',
                answer: 'Keramikplatten und WPC sind vergleichsweise pflegeleicht. Naturstein ist sehr langlebig, benötigt je nach Material aber gelegentliche Reinigung. Holz ist natürlich im Aussehen, muss jedoch regelmäßig gepflegt werden, um Farbe und Witterungsschutz zu erhalten.'
            },
            {
                question: 'Wie lange dauert der Terrassenbau?',
                answer: 'Das hängt von Fläche, Material, Untergrund und Anschlüssen ab. Eine überschaubare Terrasse ist häufig in wenigen Arbeitstagen fertiggestellt. Bei aufwendigem Unterbau oder Sonderlösungen kann es länger dauern.'
            },
            {
                question: 'Welches Gefälle braucht eine Terrasse?',
                answer: 'Ein Gefälle von etwa zwei Prozent vom Gebäude weg ist eine gängige Planungsgröße, damit Wasser ablaufen kann. Die genaue Ausführung richtet sich nach Belag, Breite der Fläche und Entwässerungssituation.'
            }
        ]
    },
    {
        name: 'Sichtschutz',
        slug: 'sichtschutz',
        description: 'Sichtschutz aus Holz, WPC oder Aluminium für mehr Privatsphäre im Garten',
        longDescription: 'Sichtschutz schafft Privatsphäre und lässt sich zugleich als Gestaltungselement einsetzen. Wir montieren Sichtschutzelemente aus Thermoholz, Lärche, WPC oder Aluminium-Lamellen, einzeln oder als Zaunlösung. Die Pfosten werden nach Höhe und Windlast fachgerecht gegründet. Bei der Planung berücksichtigen wir Grenzabstände, örtliche Vorgaben und die Nachbarschaftsregelungen in Baden-Württemberg.',
        features: [
            'Holzsichtschutz aus Thermokiefer oder Lärche',
            'WPC-Sichtschutz',
            'Aluminium-Lamellenzäune',
            'Einbetonierte Pfosten',
            'Abgestimmte Elementhöhen',
            'Kombination mit Bepflanzung',
            'Beratung zu Grenzabständen'
        ],
        keywords: ['Sichtschutz', 'Sichtschutzzaun', 'WPC Zaun', 'Holzzaun', 'Privatsphäre Garten'],
        faqs: [
            {
                question: 'Wie hoch darf ein Sichtschutz an der Grundstücksgrenze sein?',
                answer: 'Die zulässige Höhe hängt von der Gemeinde, der Lage des Grundstücks und den nachbarrechtlichen Vorgaben ab. In Baden-Württemberg gibt es für Einfriedungen eine verfahrensfreie Höhe, örtliche Satzungen können jedoch abweichen. Vor der Montage sollte die konkrete Situation geprüft werden.'
            },
            {
                question: 'Welches Sichtschutzmaterial ist besonders langlebig?',
                answer: 'Aluminium ist wartungsarm und korrosionsbeständig. WPC ist ebenfalls pflegeleicht und formstabil. Holz bietet eine natürliche Optik, benötigt aber je nach Holzart und Witterung regelmäßige Pflege.'
            },
            {
                question: 'Kann Sichtschutz auch Lärm mindern?',
                answer: 'Massive, geschlossene Wände können den Schallpegel am Grundstück beeinflussen. Wie stark die Wirkung ist, hängt von Aufbau, Höhe, Abstand zur Schallquelle und umgebender Bebauung ab. Für einen belastbaren Lärmwert ist eine schalltechnische Beurteilung nötig.'
            }
        ]
    },
    {
        name: 'Gabionen',
        slug: 'gabionen',
        description: 'Gabionenzäune und Gabionenwände als Sicht-, Wind- und Objektschutz',
        longDescription: 'Gabionen sind mit Steinen gefüllte Drahtkörbe. Sie eignen sich als Sichtschutz, Raumtrenner und zur Einfassung von Böschungen, wenn die Gründung und die Füllung zur geplanten Höhe passen. Wir wählen Körbe und Steinfüllung passend zum Einsatzbereich, gründen die Elemente standsicher und achten auf eine saubere Ausrichtung. Die natürliche Optik lässt sich gut mit Holz, Metall oder Bepflanzung kombinieren.',
        features: [
            'Gabionenzäune in verschiedenen Höhen',
            'Auswahl der Steinfüllung',
            'Standsichere Gründung',
            'Kombination mit Holz oder Metall',
            'Sicht- und Windschutz',
            'Böschungssicherung nach Prüfung',
            'Wartungsarme Bauweise'
        ],
        keywords: ['Gabionen', 'Gabionenzaun', 'Steinzaun', 'Gabionenwand', 'Sichtschutz'],
        faqs: [
            {
                question: 'Welche Steine eignen sich für Gabionen?',
                answer: 'Verwendet werden typischerweise gebrochene Natursteine mit ausreichender Größe, damit sie nicht durch das Gitter fallen. Die Auswahl richtet sich nach Optik, Gewicht, Witterungsbeständigkeit und der geplanten Füllhöhe.'
            },
            {
                question: 'Brauchen Gabionen ein Fundament?',
                answer: 'Ja. Die Gründung muss das Gewicht der gefüllten Körbe und zusätzliche Lasten sicher aufnehmen. Je nach Höhe, Untergrund und Einsatzbereich kann ein Punktfundament, ein Streifenfundament oder eine andere Gründungsart erforderlich sein.'
            },
            {
                question: 'Dämmen Gabionen Lärm?',
                answer: 'Eine gefüllte Gabionenwand kann Schall dämpfen, aber die Wirkung ist nicht automatisch mit einer Lärmschutzwand gleichzusetzen. Der erreichbare Effekt hängt von Aufbau, Steinfüllung, Höhe und Schallquelle ab.'
            }
        ]
    },
    {
        name: 'Baumpflege',
        slug: 'baumpflege',
        description: 'Baumpflege, Pflegeschnitt, Totholzentfernung und Baumfällung nach Prüfung',
        longDescription: 'Bäume brauchen einen fachgerechten Schnitt, damit sie gesund bleiben und keine Gefahr für Personen oder Gebäude darstellen. Wir führen Pflegeschnitte, Kronenpflege und Totholzentfernung aus und beurteilen vor einer Fällung, ob eine Baumschutzsatzung oder eine Genehmigungspflicht besteht. Der Schnitt erfolgt mit geeigneter Technik und unter Beachtung der Vegetationszeiten.',
        features: [
            'Pflegeschnitt für Obst- und Zierbäume',
            'Kronenpflege und Auslichtung',
            'Totholzentfernung',
            'Baumfällung nach Prüfung',
            'Beseitigung von Sturmschäden',
            'Beachtung der Baumschutzsatzung',
            'Häckseln und Abtransport'
        ],
        keywords: ['Baumpflege', 'Baumschnitt', 'Baumfällung', 'Obstbaumschnitt', 'Kronenauslichtung'],
        faqs: [
            {
                question: 'Wann dürfen Bäume geschnitten werden?',
                answer: 'Schonende Pflegeschnitte sind grundsätzlich ganzjährig möglich. Stärkere Rückschnitte fallen unter die gesetzlichen Schnittzeiten und sind vor allem vom 1. Oktober bis 28. Februar zulässig. Bei geschützten Bäumen ist zusätzlich die örtliche Baumschutzsatzung zu beachten.'
            },
            {
                question: 'Ist für eine Baumfällung eine Genehmigung nötig?',
                answer: 'Das hängt vom Standort, vom Stammumfang und von der jeweiligen Baumschutzsatzung ab. In vielen Gemeinden sind größere Bäume geschützt. Vor der Fällung sollte deshalb geprüft werden, ob eine Genehmigung oder eine Ersatzpflanzung erforderlich ist.'
            },
            {
                question: 'Warum ist Totholzentfernung wichtig?',
                answer: 'Totholz kann bei Sturm herabfallen und Personen oder Sachen gefährden. Die Entfernung gehört zur Verkehrssicherungspflicht des Grundstückseigentümers. Wie regelmäßig kontrolliert werden muss, hängt von Baumart, Standort und Größe ab.'
            }
        ]
    }
];

export const getServiceBySlug = (slug: string): ServiceData | undefined => {
    return services.find((service) => service.slug === slug);
};

export const getServiceSlugs = (): string[] => {
    return services.map((service) => service.slug);
};
