import type { BlogPost } from '../types';

import grassImg from '../images/grass.jpg';
import img3 from '../images/3.jpeg';
import img9 from '../images/9.jpeg';
import img10 from '../images/10.jpeg';
import img18 from '../images/18.jpeg';
import afterImg from '../images/after.jpeg';

// Factual German guides. No prices, no invented customer stories, no unverified case studies.
export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'zaunbau-kuppenheim-ratgeber',
        title: 'Zaunbau in Kuppenheim: Doppelstabmattenzaun richtig planen',
        excerpt: 'Worauf es bei Doppelstabmattenzäunen ankommt: Drahtstärke, Oberfläche, Fundament, Tore und die örtlichen Vorgaben in Kuppenheim und Umgebung.',
        date: '2026-12-07',
        image: img3,
        story: [
            'Ein Doppelstabmattenzaun besteht aus verschweißten horizontalen und vertikalen Drähten. Die Angabe 6/5/6 bedeutet: 6 mm horizontale Drähte, 5 mm vertikale Drähte und wieder 6 mm horizontal. Die schwerere Ausführung 8/6/8 hat 8 mm horizontale Drähte und ist für höhere Zäune oder windexponierte Standorte die stabilere Wahl.',
            'Für die Haltbarkeit ist die Oberfläche entscheidend. Feuerverzinkte Matten mit zusätzlicher Pulverbeschichtung sind im Gartenbau üblich. Gängige Farbtöne sind Anthrazit RAL 7016 und Moosgrün RAL 6005. Verzinkte, unbeschichtete Varianten sind ebenfalls erhältlich, entwickeln aber mit der Zeit eine eigene Patina.',
            'Der Pfostenabstand und die Gründung müssen zur Zaunhöhe und zur Windlast passen. Pfosten werden in der Regel punktuell einbetoniert; die Aushärtungszeit des Betons ist vor der endgültigen Belastung abzuwarten. Bei Hanglagen oder besonderen Bodenverhältnissen kann eine angepasste Gründung erforderlich sein.',
            'Tore sollten früh mitgeplant werden, weil sie die Pfostenstellung und die benötigte Durchfahrtsbreite beeinflussen. Für Fußgänger, Fahrräder, Pkw oder Pflegefahrzeuge sind unterschiedliche Torbreiten und Anschlagarten sinnvoll. Auch der Platz für das Öffnen des Tores muss auf dem Grundstück vorhanden sein.',
            'Vor der Montage lohnt sich ein Blick auf die örtlichen Vorgaben. Einfriedungen sind in Baden-Württemberg bis zu einer bestimmten Höhe verfahrensfrei, kommunale Satzungen und Bebauungspläne können jedoch abweichen. Bei Grundstücksgrenzen sind außerdem die nachbarrechtlichen Regelungen zu beachten.'
        ],
        tips: [
            {
                title: 'Örtliche Vorgaben prüfen',
                description: 'Klären Sie vor dem Kauf die zulässige Höhe, den Grenzabstand und mögliche Vorgaben aus dem Bebauungsplan. Die Gemeinde Kuppenheim oder die zuständige Baubehörde kann dazu Auskunft geben.'
            },
            {
                title: 'Fundament und Untergrund abstimmen',
                description: 'Die Gründung muss zum Boden und zur Zaunhöhe passen. Bei Hanglagen, lockerem Boden oder hohen Zäunen ist eine angepasste Ausführung wichtig, damit die Pfosten dauerhaft standsicher bleiben.'
            },
            {
                title: 'Tore und Zufahrten mitdenken',
                description: 'Torbreite, Anschlagrichtung und Durchfahrtshöhe sollten vor der Bestellung feststehen. So lassen sich Pfostenabstände und Fundamente von Anfang an richtig setzen.'
            }
        ],
        qa: [
            {
                question: 'Was bedeutet 6/5/6 bei einem Doppelstabmattenzaun?',
                answer: 'Die Zahlen beschreiben die Drahtstärken in Millimetern: 6 mm horizontal, 5 mm vertikal, 6 mm horizontal. 8/6/8 ist die schwerere Ausführung mit 8 mm horizontalen Drähten.'
            },
            {
                question: 'Wie lange dauert die Montage eines Doppelstabmattenzauns?',
                answer: 'Das hängt von Länge, Untergrund, Zugang und Toranlage ab. Ein überschaubarer Gartenzaun ist häufig an einem bis zwei Arbeitstagen montiert. Bei Punktfundamenten kommt die Aushärtungszeit des Betons hinzu.'
            },
            {
                question: 'Brauche ich für einen Zaun in Kuppenheim eine Genehmigung?',
                answer: 'Das hängt von Höhe, Standort und den örtlichen Vorgaben ab. Einfriedungen sind in Baden-Württemberg bis zu einer bestimmten Höhe verfahrensfrei, Gemeindesatzungen können jedoch abweichen. Vor der Montage sollte die konkrete Situation geprüft werden.'
            }
        ]
    },
    {
        id: '2',
        slug: 'gartenpflege-landschaftsbau-jahresplan',
        title: 'Gartenpflege im Jahresverlauf: Die wichtigsten Arbeiten',
        excerpt: 'Ein praxisnaher Jahresplan für Rasen, Hecken, Beete und Bäume in der Rheinebene: welche Arbeiten im Frühling, Sommer, Herbst und Winter anstehen.',
        date: '2026-12-07',
        image: grassImg,
        story: [
            'Gartenpflege folgt dem Wachstum der Pflanzen, nicht einem starren Kalender. In der Rheinebene beginnt die Vegetation häufig früh, während kühle und nasse Phasen den Rhythmus bremsen. Sinnvoll ist deshalb, die Arbeiten an Witterung, Bodenfeuchte und Pflanzenart anzupassen.',
            'Im Frühling stehen Bodenlockerung, erste Düngung und der Rasenschnitt an. Vertikutiert wird, wenn der Boden abgetrocknet ist und der Rasen wieder wächst. Beete werden von Winterabdeckung befreit, Stauden zurückgeschnitten und Gehölze auf Frostschäden kontrolliert. Bei Hecken ist vor dem Schnitt die Brutzeit zu beachten.',
            'Im Sommer geht es vor allem um Wasser und Schnittführung. Rasen wird bei Trockenheit seltener, aber durchdringend bewässert. Hecken und Sträucher werden schonend in Form gehalten, ohne stark ins alte Holz zu schneiden. Beete bleiben bedeckt, damit der Boden nicht austrocknet und Unkraut weniger Chance hat.',
            'Im Herbst werden Laub, Fallobst und abgestorbene Pflanzenteile entfernt. Auf Rasenflächen verhindert das Faulstellen. Gleichzeitig ist der Herbst ein guter Zeitraum für Pflanzungen, Bodenverbesserung und den letzten Schnitt von Hecken, soweit die gesetzlichen Vorgaben es zulassen.',
            'Im Winter ruht das Wachstum weitgehend. Zu prüfen sind Frostschutz, Dachrinnen, Entwässerung und der Zustand von Gehölzen. Bei Schnee und Eis sollten empfindliche Pflanzen nicht betreten oder abgeschüttelt werden. Größere Rückschnitte sind in der kalten Jahreszeit möglich, sofern keine geschützten Arten oder Nester betroffen sind.'
        ],
        tips: [
            {
                title: 'Boden statt Kalender beobachten',
                description: 'Arbeiten Sie erst, wenn der Boden nicht mehr gefroren oder vernässt ist. Verdichtung durch zu frühes Betreten oder Befahren schadet dem Rasen und den Beeten mehr als ein späterer Termin.'
            },
            {
                title: 'Schnittzeiten einhalten',
                description: 'Radikale Rückschnitte an Hecken und Gehölzen sind nach Bundesnaturschutzgesetz zwischen 1. März und 30. September nicht erlaubt. Schonende Formschnitte bleiben außerhalb der Brutzeit möglich.'
            },
            {
                title: 'Laub nicht liegen lassen',
                description: 'Laub auf Rasenflächen und in Entwässerungsrinnen regelmäßig entfernen. Auf Beeten kann eine dünne Laubschicht als Mulch wirken, wenn sie nicht zu dicht liegt.'
            }
        ],
        qa: [
            {
                question: 'Wann ist der beste Zeitpunkt für den Heckenschnitt?',
                answer: 'Schonende Formschnitte sind außerhalb der Brutzeit möglich. Stärkere Rückschnitte sind nach Bundesnaturschutzgesetz vom 1. Oktober bis 28. Februar zulässig. Die örtliche Baumschutzsatzung kann zusätzliche Vorgaben machen.'
            },
            {
                question: 'Wie oft sollte der Rasen gemäht werden?',
                answer: 'In der Hauptwachstumsphase etwa alle sieben bis zehn Tage. Bei Trockenheit oder Kälte wächst der Rasen langsamer. Wichtig ist, nicht mehr als rund ein Drittel der Blattmasse auf einmal zu entfernen.'
            },
            {
                question: 'Was tun gegen Moos im Rasen?',
                answer: 'Moos deutet häufig auf Verdichtung, Staunässe, Schatten oder einen zu tiefen Schnitt hin. Vertikutieren allein reicht selten. Sinnvoll sind eine Bodenuntersuchung, bessere Belüftung und eine angepasste Düngung.'
            }
        ]
    },
    {
        id: '3',
        slug: 'pflasterarbeiten-terrassenbau-baden',
        title: 'Pflasterarbeiten und Terrassenbau: Unterbau und Entwässerung',
        excerpt: 'Warum Unterbau, Gefälle und Fugen über die Lebensdauer einer Pflasterfläche entscheiden und welche Materialien sich für Einfahrten und Terrassen eignen.',
        date: '2026-12-07',
        image: afterImg,
        story: [
            'Eine Pflasterfläche hält nur so lange wie ihr Unterbau. Für befahrbare Flächen wird die Tragschicht lagenweise eingebaut und verdichtet. Auf weichem oder lehmigem Boden kann zusätzlich ein Geotextil sinnvoll sein, damit Feinanteile nicht in die Tragschicht wandern.',
            'Das Gefälle muss Wasser zuverlässig vom Gebäude weg oder zu einer Entwässerung führen. Bei Terrassen ist ein Gefälle von etwa zwei Prozent vom Gebäude weg eine gängige Planungsgröße. Bei Einfahrten richtet sich die Entwässerung nach der Lage zur Straße, zu Rinnen oder zu Versickerungsflächen.',
            'Die Materialwahl beeinflusst Optik, Pflege und Nutzung. Betonpflaster ist robust und in vielen Formaten erhältlich. Naturstein bietet eine individuelle Optik, benötigt je nach Gestein aber mehr Pflege. Großformatige Keramikplatten sind für Terrassen beliebt, weil sie sich gut reinigen lassen und frostbeständig erhältlich sind.',
            'Randsteine und Einfassungen halten die Fläche in Form. Sie werden nach Belastung und Untergrund gesetzt und sollten nicht als reine Dekoration verstanden werden. Die Fugen werden je nach Material mit Sand, Splitt oder Mörtel verfüllt. Jede Variante hat unterschiedliche Anforderungen an Pflege und Entwässerung.',
            'Vor dem Bau sollten Nutzung, Belastung und Zugang geklärt sein. Ein Carport, ein schweres Fahrzeug oder eine Terrasse mit Pool stellen andere Anforderungen als ein Gartenweg. Auch die spätere Bepflanzung und die Lage der Entwässerung sollten in die Planung einfließen.'
        ],
        tips: [
            {
                title: 'Gefälle früh einplanen',
                description: 'Die Entwässerung lässt sich nachträglich nur schwer korrigieren. Klären Sie vor dem Einbau, wohin das Wasser fließen soll und ob Rinnen, Versickerung oder ein Anschluss erforderlich sind.'
            },
            {
                title: 'Tragschicht nicht einsparen',
                description: 'Eine zu dünne oder schlecht verdichtete Tragschicht führt zu Absackungen. Für befahrbare Flächen sollte der Aufbau auf die tatsächliche Belastung ausgelegt sein.'
            },
            {
                title: 'Fugen passend zum Material wählen',
                description: 'Sand- und Splittfugen sind wasserdurchlässig, benötigen aber gelegentliche Nachfüllung. Mörtelfugen sind fester, können aber bei Bewegung Risse bilden. Die Wahl sollte zum Belag und zur Nutzung passen.'
            }
        ],
        qa: [
            {
                question: 'Wie lange hält eine Pflasterfläche?',
                answer: 'Bei passendem Unterbau, korrekter Entwässerung und regelmäßiger Pflege kann eine Pflasterfläche viele Jahrzehnte halten. Die tatsächliche Lebensdauer hängt von Material, Nutzung, Boden und Pflege ab.'
            },
            {
                question: 'Welches Pflaster eignet sich für eine Einfahrt?',
                answer: 'Für befahrbare Flächen müssen Pflastersteine und Unterbau auf die Belastung ausgelegt sein. Betonpflaster ist robust und pflegeleicht, Naturstein bietet eine hochwertige Optik. Ökopflaster kann die Versickerung begünstigen, wenn der Untergrund geeignet ist.'
            },
            {
                question: 'Kann eine abgesackte Pflasterfläche repariert werden?',
                answer: 'Ja, häufig lassen sich einzelne Bereiche öffnen, neu verdichten und wieder verlegen. Entscheidend ist, die Ursache zu finden, etwa Staunässe, fehlende Verdichtung oder eine beschädigte Entwässerung.'
            }
        ]
    },
    {
        id: '4',
        slug: 'sichtschutz-und-privatsphaere',
        title: 'Sichtschutz im Garten: Material, Höhe und Grenzabstand',
        excerpt: 'Sichtschutz aus Holz, WPC oder Aluminium: worauf bei Höhe, Befestigung, Windlast und den nachbarrechtlichen Vorgaben in Baden-Württemberg zu achten ist.',
        date: '2026-12-07',
        image: img9,
        story: [
            'Sichtschutz soll Privatsphäre schaffen, ohne den Garten optisch abzuriegeln. Entscheidend sind die richtige Höhe, ein passendes Material und eine saubere Befestigung. Eine geschlossene Wand wirkt anders als ein Lamellenelement, das Licht und Luft durchlässt.',
            'Holz ist natürlich im Aussehen und lässt sich gut bearbeiten. Thermoholz und Lärche sind für den Außenbereich verbreitet. Holz benötigt je nach Witterung regelmäßige Pflege, damit Farbe und Oberfläche erhalten bleiben. WPC ist formstabiler und pflegeleichter, wirkt aber weniger natürlich.',
            'Aluminium-Lamellen sind wartungsarm und eignen sich für moderne Fassaden. Sie sind in verschiedenen Farben und Lamellenstellungen erhältlich. Die Pfosten und die Verankerung müssen zur Höhe und zur Windlast passen, besonders bei freistehenden Elementen an exponierten Standorten.',
            'An der Grundstücksgrenze sind Grenzabstände und Höhen zu beachten. In Baden-Württemberg gibt es für Einfriedungen eine verfahrensfreie Höhe, kommunale Satzungen und nachbarrechtliche Regelungen können jedoch abweichen. Ein Gespräch mit dem Nachbarn und ein Blick in die örtlichen Vorgaben vermeiden spätere Konflikte.',
            'Sichtschutz muss nicht vollständig geschlossen sein. Kombinationen aus Elementen und Bepflanzung können Privatsphäre schaffen und gleichzeitig Struktur in den Garten bringen. Gräser, Sträucher oder Rankpflanzen lockern die Fläche auf und bieten Lebensraum für Insekten.'
        ],
        tips: [
            {
                title: 'Grenzabstand prüfen',
                description: 'Klären Sie vor der Montage die zulässige Höhe und den Abstand zur Grundstücksgrenze. Die Gemeinde und die nachbarrechtlichen Vorgaben geben Auskunft.'
            },
            {
                title: 'Windlast nicht unterschätzen',
                description: 'Freistehende Sichtschutzelemente bieten dem Wind Angriffsfläche. Pfosten, Fundamente und Befestigung müssen zur Höhe und zum Standort passen.'
            },
            {
                title: 'Bepflanzung einplanen',
                description: 'Pflanzen Sie nicht direkt an die Elemente, wenn diese später gereinigt oder ausgetauscht werden müssen. Ein ausreichender Abstand erleichtert die Pflege.'
            }
        ],
        qa: [
            {
                question: 'Wie hoch darf ein Sichtschutz an der Grundstücksgrenze sein?',
                answer: 'Das hängt von der Gemeinde, der Grundstückslage und den nachbarrechtlichen Vorgaben ab. In Baden-Württemberg gibt es für Einfriedungen eine verfahrensfreie Höhe, örtliche Satzungen können jedoch abweichen.'
            },
            {
                question: 'Welches Sichtschutzmaterial ist am langlebigsten?',
                answer: 'Aluminium ist wartungsarm und korrosionsbeständig. WPC ist ebenfalls pflegeleicht und formstabil. Holz bietet eine natürliche Optik, benötigt aber je nach Holzart und Witterung regelmäßige Pflege.'
            },
            {
                question: 'Kann Sichtschutz Lärm reduzieren?',
                answer: 'Massive, geschlossene Wände können den Schallpegel beeinflussen. Wie stark die Wirkung ist, hängt von Aufbau, Höhe, Abstand zur Schallquelle und der Umgebung ab. Für einen belastbaren Wert ist eine schalltechnische Beurteilung nötig.'
            }
        ]
    },
    {
        id: '5',
        slug: 'farbe-form-funktionalitaet-kuppenheim',
        title: 'Gartengestaltung mit Azaleen und Mulch: Boden, Farbe, Pflege',
        excerpt: 'Azaleen brauchen sauren Boden. Wie man Rhododendron richtig pflanzt, Mulch einsetzt und mit Farbe und Struktur einen pflegeleichten Garten gestaltet.',
        date: '2026-12-07',
        image: img10,
        story: [
            'Azaleen gehören botanisch zu den Rhododendren und bevorzugen einen sauren Boden mit einem pH-Wert im Bereich von etwa 4,5 bis 5,5. In Regionen mit neutralen oder kalkhaltigen Böden reicht der vorhandene Boden oft nicht aus. Eine spezielle Rhododendron-Erde oder eine gezielte Bodenverbesserung ist dann sinnvoll.',
            'Der Standort sollte halbschattig bis schattig sein, ohne dass die Wurzeln dauerhaft im Nassen stehen. Der Wurzelballen wird vor dem Pflanzen gewässert und so gesetzt, dass die Oberfläche nicht tiefer als im Topf liegt. Eine Mulchschicht hält die Feuchtigkeit und schützt den flach wurzelnden Pflanzenbereich.',
            'Rindenmulch ist mehr als Dekoration. Er reduziert die Verdunstung, dämpft Unkraut und wirkt als organische Auflage. Beim Verrotten können organische Säuren entstehen, die den pH-Wert beeinflussen. Frischer Mulch kann dem Boden Stickstoff entziehen, deshalb sollte die Düngung auf die Pflanzen und den Mulch abgestimmt werden.',
            'Neben Rindenmulch sind Pinienmulch, Häckselgut oder mineralische Auflagen wie Kies und Lavagranulat erhältlich. Jede Variante hat eine andere Optik, Haltbarkeit und Wirkung auf den Boden. Unter Mulch kann ein wasserdurchlässiges Unkrautvlies liegen, wenn der Boden nicht zu stark verdichtet wird.',
            'Farbe und Form entstehen durch Kontraste: immergrüne Blätter, Blüten in Weiß, Rosa, Rot oder Violett und strukturierte Hecken oder Gräser. Wichtig ist, die Pflanzen nach ihren Standortansprüchen zu gruppieren. Ein sonniger, trockener Bereich braucht andere Pflanzen als ein feuchter Schattenplatz.'
        ],
        tips: [
            {
                title: 'Boden-pH prüfen',
                description: 'Eine Bodenprobe zeigt, ob der pH-Wert für Azaleen passt. Bei kalkhaltigem Boden ist eine passende Pflanzgrube und Rhododendron-Erde sinnvoll.'
            },
            {
                title: 'Mulch nicht zu dick auftragen',
                description: 'Eine Schicht von etwa fünf bis sieben Zentimetern reicht. Direkt am Stamm sollte Mulch nicht zu hoch liegen, um Fäulnis und Schäden am Wurzelhals zu vermeiden.'
            },
            {
                title: 'Gießen statt düngen',
                description: 'Azaleen reagieren empfindlich auf Trockenheit. Gleichmäßige Feuchtigkeit ist wichtiger als eine hohe Düngergabe. Staunässe sollte vermieden werden.'
            }
        ],
        qa: [
            {
                question: 'Warum werden Azaleenblätter gelb?',
                answer: 'Gelbe Blätter können auf einen zu hohen pH-Wert, Nährstoffmangel, Staunässe oder Trockenheit hindeuten. Eine Bodenuntersuchung und die Kontrolle des Standorts helfen, die Ursache einzugrenzen.'
            },
            {
                question: 'Muss Mulch erneuert werden?',
                answer: 'Organischer Mulch verrottet mit der Zeit und wird dünner. Je nach Material und Witterung ist alle ein bis zwei Jahre eine Ergänzung sinnvoll. Die alte Schicht muss nicht komplett entfernt werden.'
            },
            {
                question: 'Welche Alternative gibt es zu Rindenmulch?',
                answer: 'Pinienmulch ist langlebiger, Häckselgut hat eine grobere Struktur, und mineralische Auflagen wie Kies oder Lava wirken kühler. Die Wahl hängt von Pflanzen, Optik und Pflegeaufwand ab.'
            }
        ]
    },
    {
        id: '6',
        slug: 'sportanlage-stadion-zaun',
        title: 'Zaunbau für Sportanlagen: Ballfang, Begrenzung und Objektschutz',
        excerpt: 'Sportplätze brauchen robuste Zäune. Worauf bei Ballfangzäunen, Maschenweite, Pfosten, Fundamenten und Toren für Vereine und Kommunen ankommt.',
        date: '2026-12-07',
        image: img18,
        story: [
            'Zäune an Sportanlagen müssen mehr aushalten als ein privater Gartenzaun. Sie werden durch Bälle, Körperkontakt, Reinigungsgeräte und Witterung belastet. Deshalb müssen Material, Pfostenabstand und Gründung auf die tatsächliche Nutzung ausgelegt sein.',
            'Hinter Toren sind Ballfangzäune üblich, deren Höhe sich nach Sportart, Spielfeldgröße und angrenzender Bebauung richtet. Seitliche Begrenzungszäune können niedriger ausgeführt werden. Für Ballfangzäune werden häufig Maschendraht- oder Doppelstabmatten-Systeme mit verstärkten Pfosten eingesetzt.',
            'Die Maschenweite muss zum Ball und zum Schutzbedarf passen. Für viele Ballsportarten sind engere Maschen sinnvoll. Bei Anlagen, die auch von Kindern genutzt werden, sind zusätzliche Anforderungen an Durchgriffschutz und Sicherheit zu prüfen. Normen und Vorgaben des Betreibers sollten in die Planung einfließen.',
            'Tore für Pflegefahrzeuge und Rettungswege müssen ausreichend breit und belastbar sein. Flügeltore benötigen Platz zum Öffnen, Schiebetore brauchen eine Laufschiene und einen passenden Untergrund. Die Lage der Tore beeinflusst die Pfostenstellung und die Fundamentpunkte.',
            'Bei Vereins- und Kommunalanlagen ist die Abstimmung mit dem Betreiber wichtig. Wartung, Reparatur und spätere Erweiterungen sollten von Anfang an mitgedacht werden. Ein Zaunsystem, das sich abschnittsweise austauschen lässt, ist im laufenden Betrieb einfacher zu unterhalten.'
        ],
        tips: [
            {
                title: 'Nutzung und Ballarten klären',
                description: 'Die Maschenweite und die Zaunhöhe richten sich nach Sportart, Ballgröße und angrenzenden Flächen. Eine pauschale Lösung passt nicht für jede Anlage.'
            },
            {
                title: 'Gründung auf Belastung auslegen',
                description: 'Bei Sportanlagen wirken andere Kräfte als im Privatgarten. Pfostenabstände, Fundamente und Verstärkungen sollten zur Zaunhöhe und zur Nutzung passen.'
            },
            {
                title: 'Wartungszugänge einplanen',
                description: 'Tore für Pflegefahrzeuge und Rettungswege müssen erreichbar und ausreichend breit sein. Schiebetore benötigen zusätzlich Platz für die Laufschiene.'
            }
        ],
        qa: [
            {
                question: 'Wie hoch sollte ein Ballfangzaun sein?',
                answer: 'Die Höhe hängt von Sportart, Spielfeldgröße, Ballflug und angrenzender Bebauung ab. Für viele Anlagen werden höhere Zäune hinter Toren und niedrigere Begrenzungszäune an den Seiten gewählt. Die konkrete Planung sollte die örtlichen Anforderungen berücksichtigen.'
            },
            {
                question: 'Welche Maschenweite ist für Sportanlagen geeignet?',
                answer: 'Die Maschenweite richtet sich nach Ballgröße und Schutzbedarf. Engere Maschen halten kleinere Bälle zurück, größere Maschen reduzieren das Gewicht. Für Sicherheitsbereiche können zusätzliche Vorgaben gelten.'
            },
            {
                question: 'Bieten Sie Reparaturen an Vereinszäunen an?',
                answer: 'Ja, beschädigte Elemente, verbogene Pfosten oder Tore können geprüft und nach Möglichkeit instand gesetzt werden. Bei größeren Schäden ist ein abschnittsweiser Austausch oft sinnvoller als eine vollständige Erneuerung.'
            }
        ]
    },
    {
        id: '7',
        slug: 'doppelstabmattenzaun-6-5-6-oder-8-6-8',
        title: 'Doppelstabmattenzaun: 6/5/6 oder 8/6/8? Unterschiede erklärt',
        excerpt: 'Was die Zahlen 6/5/6 und 8/6/8 bei Doppelstabmatten bedeuten, wann die schwerere Ausführung sinnvoll ist und warum Pfosten und Fundament zur Matte passen müssen.',
        date: '2026-12-13',
        image: img9,
        story: [
            'Die Bezeichnung eines Doppelstabmattenzauns beschreibt die Drahtstärken: Bei 6/5/6 verlaufen die horizontalen Drähte mit 6 mm, der vertikale Draht mit 5 mm und der zweite horizontale Draht wieder mit 6 mm. Bei 8/6/8 sind die horizontalen Drähte 8 mm stark. Die schwerere Matte ist steifer und verformt sich unter Belastung weniger.',
            'Für einen privaten Gartenzaun mit üblicher Höhe reicht die Ausführung 6/5/6 in vielen Fällen aus. Die stärkere Variante 8/6/8 wird gewählt, wenn der Zaun höher ausfällt, frei stehend viel Wind abbekommt oder stärkeren Belastungen ausgesetzt ist, etwa an Zuwegungen, Sportflächen oder gewerblichen Grundstücken.',
            'Entscheidend ist immer das Gesamtsystem: Pfostenprofil, Pfostenabstand und Gründung müssen zur Mattenausführung und zur geplanten Höhe passen. Hersteller geben die zulässigen Abstände vor; werden sie überschritten, leidet die Stabilität auch bei einer schweren Matte. Punktfundamente werden nach Untergrund frostsicher ausgeführt.',
            'Beide Ausführungen sind in feuerverzinkter Oberfläche und mit Pulverbeschichtung erhältlich, zum Beispiel in Anthrazit RAL 7016 oder Moosgrün RAL 6005. Wer Sichtschutzelemente oder Tore ergänzen möchte, plant diese von Anfang an mit, weil sie Pfostenstellung und Fundamentpunkte beeinflussen.'
        ],
        tips: [
            { title: 'Belastung ehrlich einschätzen', description: 'Höhe, Windlage und Nutzung entscheiden über die Ausführung. Ein freistehender, hoher Zaun braucht ein stabileres System als ein niedriger Gartenzaun zwischen Gebäuden.' },
            { title: 'System statt Einzelteile planen', description: 'Matte, Pfosten, Befestigung und Fundament müssen zusammenpassen. Die Vorgaben des Herstellers zu Pfostenabstand und Gründung sind Teil der Planung.' },
            { title: 'Tore gleich mitplanen', description: 'Torbreite und Anschlagart bestimmen die Pfostenstellung. Werden Tore nachträglich ergänzt, muss die Zaunlinie oft angepasst werden.' }
        ],
        qa: [
            { question: 'Was ist der Unterschied zwischen 6/5/6 und 8/6/8?', answer: 'Die Zahlen nennen die Drahtstärken in Millimetern (horizontal/vertikal/horizontal). 8/6/8 hat stärkere horizontale Drähte und ist die steifere, schwerere Ausführung.' },
            { question: 'Reicht 6/5/6 für einen Gartenzaun?', answer: 'Für einen üblichen Gartenzaun mit moderater Höhe ist 6/5/6 häufig ausreichend. Bei hohen, frei stehenden oder stark belasteten Zäunen ist 8/6/8 die stabilere Wahl.' },
            { question: 'Kann man beide Ausführungen mischen?', answer: 'Technisch ist eine Kombination möglich, sinnvoll ist sie nur, wenn Pfosten und Befestigung darauf abgestimmt sind. Einheitliche Abschnitte lassen sich später leichter pflegen und ergänzen.' }
        ]
    },
    {
        id: '8',
        slug: 'zaun-setzen-lassen-ablauf-aufmass-montage',
        title: 'Zaun setzen lassen: Ablauf von Aufmaß bis Montage',
        excerpt: 'So läuft eine Zaunmontage ab: Vor-Ort-Besichtigung und Aufmaß, Material- und Torwahl, Fundamente, Montage und die Punkte, die vorab geklärt werden sollten.',
        date: '2026-12-13',
        image: img3,
        story: [
            'Am Anfang steht die Besichtigung vor Ort. Dabei werden Länge und Verlauf des Zauns aufgemessen, Untergrund und Bodenbeschaffenheit geprüft und die Nutzung geklärt: Fußgänger, Fahrzeugzufahrt, Hanglage oder freistehende Windbelastung führen zu unterschiedlichen Anforderungen an Pfosten, Fundamente und Tore.',
            'Danach folgen Material und Ausführung. Bei Doppelstabmattenzäunen stehen die Drahtstärken 6/5/6 oder 8/6/8, die Oberflächen und die Farben zur Wahl, zum Beispiel Anthrazit RAL 7016 oder Moosgrün RAL 6005. Sichtschutzelemente, Gabionen und Tore werden gleich mit eingeplant, weil sie die Pfostenstellung beeinflussen.',
            'Die Pfosten werden nach Untergrund und Zaunhöhe punktuell und frostsicher einbetoniert. Erst nach ausreichender Aushärtung des Betons werden die Elemente endgültig ausgerichtet und befestigt. Bei Hanglagen wird der Verlauf an das Gelände angepasst, statt die Elemente zu verzerren.',
            'Vor der Montage sollten außerdem die örtlichen Vorgaben geprüft sein: zulässige Höhe, Grenzabstand und kommunale Satzungen können abweichen. Nach der Montage werden Verlauf, Torfunktion und Befestigungen gemeinsam geprüft, bevor die Fläche übergeben wird.'
        ],
        tips: [
            { title: 'Verlauf vorab markieren', description: 'Grenzverlauf, Tore und Zufahrten sollten vor dem Aufmaß feststehen. Änderungen nach dem Einbetonieren sind deutlich aufwendiger.' },
            { title: 'Untergrund ehrlich benennen', description: 'Hang, verdichteter Boden, Leitungen oder alte Fundamente beeinflussen Gründung und Aufwand. Diese Punkte gehören in die Vor-Ort-Besichtigung.' },
            { title: 'Tore als Teil des Zauns planen', description: 'Breite, Anschlagrichtung und der Platz zum Öffnen des Tores bestimmen Pfostenabstände. Ein später ergänztes Tor passt selten problemlos.' }
        ],
        qa: [
            { question: 'Was passiert bei der Vor-Ort-Besichtigung?', answer: 'Länge und Verlauf werden aufgemessen, Untergrund, Zugang und Nutzung werden geprüft. Daraus ergeben sich Material, Pfostenstellung, Gründung und Tore für das Angebot.' },
            { question: 'Wie lange dauert eine Zaunmontage?', answer: 'Das hängt von Länge, Untergrund und Toranlage ab. Ein überschaubarer Gartenzaun ist häufig an einem bis zwei Arbeitstagen montiert; die Aushärtungszeit der Fundamente kommt hinzu.' },
            { question: 'Kann ich meinen Zaunverlauf vorher im 3D-Planer skizzieren?', answer: 'Ja. Im Online-Planer lassen sich Zaunverlauf, Höhen, Farben, Tore und Sichtschutz skizzieren und die Planung anschließend als Anfrage übermitteln. Das ersetzt kein Aufmaß vor Ort, erleichtert aber die Abstimmung.' }
        ]
    }
];
