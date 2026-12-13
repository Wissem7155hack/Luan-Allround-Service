import type { BlogPost } from '../types';

import grassImg from '../images/grass.jpg';
import img3 from '../images/3.jpeg';
import img9 from '../images/9.jpeg';
import img10 from '../images/10.jpeg';
import img18 from '../images/18.jpeg';
import img1 from '../images/1.jpeg';
import img4 from '../images/4.jpeg';
import img5 from '../images/5.jpeg';
import img11 from '../images/11.jpeg';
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
    },
    {
        id: '9',
        slug: 'zaunpfosten-setzen-punktfundament-anleitung',
        title: 'Zaunpfosten setzen: Punktfundament Schritt für Schritt',
        excerpt: 'Frostfreie Gründung statt wackeliger Pfosten: Grube, Kiesbett, Ausrichtung und Aushärtezeit beim Einbetonieren von Zaunpfosten erklärt.',
        date: '2026-12-13',
        image: img1,
        story: [
            'Ein Zaun steht und fällt mit seinen Pfosten. Wer sie nur flach in die Erde setzt, erlebt nach dem ersten Winter oft eine Überraschung: Frost hebt den Boden an, und der Zaun arbeitet, bis nichts mehr richtig gerade steht. Deshalb setzt man Pfosten hierzulande in ein frostfreies Fundament, meistens als einzelnes Punktfundament aus Beton. Die Grube sollte tiefer als die Frostgrenze sein. Unten kommt eine Schicht Kies oder Schotter hinein, darauf wird der Pfosten gestellt und dann mit Beton aufgefüllt. Wichtig ist die Ausrichtung: Prüfen Sie jeden Pfosten mit der Wasserwaage und einer gespannten Schnur, solange der Beton noch nicht fest ist. Kleine Korrekturen gehen am Anfang noch, später kaum mehr. Danach muss der Beton in Ruhe aushärten, den Zaun sollten Sie also nicht gleich mit dem ganzen Gewicht der Matten belasten.',
            'Zuerst wird die Grube ausgehoben. Üblich sind etwa 80 Zentimeter Tiefe, damit das Fundament unterhalb der Frostgrenze liegt. In rauen Gegenden oder bei lockerem Boden kann es etwas tiefer sein. Die Grube sollte nur wenig breiter als nötig ausfallen, sonst hält der Pfosten später nicht gut. Wenn Sie viele Pfosten setzen, spannen Sie am besten zuerst eine Schnur entlang der geplanten Linie und messen die Abstände aus, statt sie von Pfosten zu Pfosten zu schätzen.',
            'Auf den Boden der Grube kommt Kies oder Schotter. Darauf steht der Pfosten, danach wird Beton eingefüllt. Dafür eignet sich erdfeuchter Beton, der mit wenig Wasser angerührt wird und sich gerade noch verdichten lässt. Füllen Sie ihn in mehreren Lagen ein und stoßen Sie mit einer Latte nach, damit keine Hohlräume bleiben. Die Höhe des Pfostens sollten Sie gleich zu Beginn einstellen, denn später ist das nur schwer zu ändern.',
            'Die häufigsten Fehler passieren in den ersten Minuten. Die Grube ist zu flach, der Pfosten steht bloß in der Erde oder die Ausrichtung wird erst geprüft, wenn der Beton schon fest ist. Auch zu nasser Beton kann Probleme machen: Er sackt ab, und der Pfosten verrutscht. Nehmen Sie sich daher für jeden Pfosten etwas Zeit, auch wenn das bei vielen Pfosten anstrengend wird.',
            'Wie lange der Beton aushärten muss, hängt von der Betonart, dem Wetter und der Temperatur ab. Halten Sie sich an die Angaben des Herstellers und belasten Sie den Zaun erst, wenn das Fundament genug trägt. Danach kommen Pfostenkappen auf die Pfosten. Sie schützen das Profil vor Wasser und sehen zudem ordentlich aus.'
        ],
        tips: [
            { title: 'Schnur zuerst, Pfosten danach', description: 'Spannen Sie eine Schnur entlang des Zaunverlaufs und messen Sie alle Abstände aus, bevor Sie die erste Grube ausheben. So bleibt die Linie gerade und kein Feld wird zu schmal.' },
            { title: 'Jeden Pfosten einzeln ausrichten', description: 'Wasserwaage und Schnur gehören zu jedem Pfosten, solange der Beton weich ist. Spätere Korrekturen sind praktisch unmöglich.' },
            { title: 'Erdfeucht statt flüssig betonieren', description: 'Wenig Wasser, schichtweise gefüllt und gut verdichtet: So sackt der Beton nicht ab und der Pfosten behält seine Position.' }
        ],
        qa: [
            { question: 'Wie tief sollten Zaunpfosten einbetoniert werden?', answer: 'Üblich sind etwa 80 Zentimeter, damit das Fundament unter der Frostgrenze liegt. Bei lockerem Boden oder rauer Lage darf es mehr sein. Entscheidend ist, dass der Pfosten frostfrei und standsicher gegründet ist.' },
            { question: 'Wie lange muss Beton aushärten, bevor der Zaun montiert wird?', answer: 'Das hängt von Betonart, Witterung und Temperatur ab. Halten Sie sich an die Herstellerangaben und belasten Sie die Pfosten erst, wenn das Fundament tragfähig ist.' },
            { question: 'Was kommt auf den Grund der Grube?', answer: 'Eine Lage Kies oder Schotter als Drainage und Auflage. Darauf steht der Pfosten, dann wird mit Beton aufgefüllt.' },
            { question: 'Kann ich Pfosten auch nur in Erde setzen?', answer: 'Bei leichten Zäunen und geschützten Lagen wird das manchmal gemacht, der Pfosten arbeitet dann aber mit Frost und Nässe. Ein frostfreies Punktfundament hält dauerhaft deutlich zuverlässiger.' }
        ]
    },
    {
        id: '10',
        slug: 'doppelstabmattenzaun-montieren-anleitung',
        title: 'Doppelstabmattenzaun montieren: So wird aus Pfosten ein Zaun',
        excerpt: 'Matten ausrichten, Abstände planen, kürzen und sicher befestigen: die Montage eines Doppelstabmattenzauns Schritt für Schritt erklärt.',
        date: '2026-12-13',
        image: img5,
        story: [
            'Die Pfosten stehen fest und sind ausgerichtet, jetzt sind die Matten dran. Viel Werkzeug brauchen Sie dafür nicht: einen Akkuschrauber oder eine Ratsche mit den passenden Aufsätzen, eine Wasserwaage, Schnur, Maßband und einen Gummihammer. Mit Klemmen oder Haltern werden die Matten an den Pfosten befestigt. Wichtig ist die Reihenfolge: erst ausrichten und dann festziehen.',
            'Fangen Sie beim ersten Feld an und richten Sie es möglichst genau aus. Die Matte soll waagerecht hängen, die Oberkante eine gerade Linie ergeben. Spannen Sie eine Schnur von Pfosten zu Pfosten, so bleibt die Höhe über den ganzen Verlauf gleich. Ziehen Sie die Schrauben zunächst nur locker an, solange die Ausrichtung noch nicht stimmt. Mit dem Gummihammer lassen sich kleine Höhenunterschiede ausgleichen, ohne gleich die Beschichtung zu beschädigen.',
            'Die Abstände richten sich nach der Mattenbreite. Übliche Matten sind etwa 2500 Millimeter breit, trotzdem sollten Sie Ihre Matten nachmessen, bevor die Pfosten gesetzt werden. Passt der Pfostenabstand nicht zur Matte, bleibt am Zaunende womöglich nur ein schmaler Streifen übrig, der sich umständlich schneiden lässt. Planen Sie die Felder deshalb vom ersten Pfosten an durch und lassen Sie am Ende bewusst Platz für eine Toröffnung oder ein passendes Abschlussstück.',
            'Nicht jede Matte passt ohne Kürzen. An Ecken, Toren und am Zaunende muss sie oft angepasst werden. Dafür eignen sich eine Stabmattenzange oder ein Bolzenschneider, bei Stahlmatten auch eine Trennscheibe. Tragen Sie Schutzbrille und Handschuhe. Wird eine beschichtete Matte geschnitten, liegt der Stahl offen. Die Schnittkante sollte mit geeignetem Korrosionsschutz behandelt werden, sonst kann sie mit der Zeit rosten.',
            'Zum Schluss alle Schrauben gleichmäßig festziehen, aber nicht mit Gewalt. Sonst können Gewinde oder Halter Schaden nehmen. Kontrollieren Sie den Verlauf noch einmal mit der Schnur, setzen Sie die Pfostenkappen auf und lassen Sie die geplante Toröffnung frei. Zwischen Zaununterkante und Boden sollten ein paar Zentimeter Luft bleiben, damit Wasser abfließen kann und der Rasenmäher nicht ständig an den Drähten hängen bleibt.'
        ],
        tips: [
            { title: 'Erstes Feld als Referenz', description: 'Richten Sie das erste Feld besonders genau aus. Alle weiteren Felder übernehmen Höhe und Linie von diesem Anfang.' },
            { title: 'Erst locker, dann fest', description: 'Schrauben erst festziehen, wenn Matte und Schnur stimmen. Wer zu früh fest zieht, korrigiert später mit Gewalt und beschädigt Halter.' },
            { title: 'Schnittkanten schützen', description: 'Geschnittene, beschichtete Matten an der Schnittkante mit Korrosionsschutz behandeln. Offener Stahl rostet sonst von der Schnittfläche her.' }
        ],
        qa: [
            { question: 'Welcher Pfostenabstand passt zu Doppelstabmatten?', answer: 'Der Abstand richtet sich nach der tatsächlichen Mattenbreite, übliche Matten sind etwa 2500 Millimeter breit. Messen Sie vor dem Setzen der Pfosten nach und planen Sie die Felder vom ersten Pfosten an durch.' },
            { question: 'Womit werden die Matten an den Pfosten befestigt?', answer: 'Mit Befestigungsklemmen oder Haltern, die an den Pfosten geschraubt werden. Erst ausrichten, dann gleichmäßig festziehen.' },
            { question: 'Kann man eine Matte für Ecken und Tore kürzen?', answer: 'Ja, mit Stabmattenzange, Bolzenschneider oder Trennscheibe. Tragen Sie Schutzbrille und Handschuhe und schützen Sie die Schnittkante vor Rost.' },
            { question: 'Wie viel Luft sollte unter dem Zaun bleiben?', answer: 'Einige Zentimeter Bodenfreiheit sind sinnvoll, damit Wasser abfließen kann und der Rasenmäher nicht an den Drähten hängen bleibt.' }
        ]
    },
    {
        id: '11',
        slug: 'sichtschutz-zaun-streifen-einflechten',
        title: 'Sichtschutz am Zaun: Streifen einflechten ohne neuen Zaun',
        excerpt: 'Mehr Privatsphäre im Garten: Sichtschutzstreifen in Doppelstabmatten einflechten, Materialarten und der wichtige Punkt Windlast.',
        date: '2026-12-13',
        image: img11,
        story: [
            'Viele Hausbesitzer mögen ihren Doppelstabmattenzaun, wünschen sich aber ein bisschen mehr Privatsphäre. Dafür muss kein neuer Zaun her. Sichtschutzstreifen aus Kunststoff werden einfach in die vorhandene Matte eingeflochten. So wird aus dem offenen Gartenzaun eine geschlossene und ruhigere Fläche, Licht und Luft kommen aber weiterhin durch.',
            'Es gibt verschiedene Möglichkeiten. Die üblichen Streifen bestehen meist aus Polypropylen oder Polyethylen und werden passend zur Zaunhöhe angeboten. Rollenware können Sie selbst zuschneiden und mit Kabelbindern oder Klammern befestigen. Holzpaneele und Weidenmatten wirken natürlicher, sie sind allerdings schwerer und fangen deutlich mehr Wind ab.',
            'Beim Einflechten fangen Sie oben an der Matte an und arbeiten sich nach unten vor. Jeder Streifen verläuft abwechselnd über und unter den senkrechten Drähten. Ziehen Sie die Streifen gleichmäßig stramm, aber nicht zu fest, sonst kann sich die Matte verziehen. Unten werden sie gesichert, damit sie bei Wind nicht herausrutschen. Wer sorgfältig arbeitet, braucht für ein Feld nicht viel Zeit und einzelne Streifen können später problemlos ausgetauscht werden.',
            'Der wichtigste Punkt ist der Wind. Mit Sichtschutz wird aus dem luftigen Zaun fast eine geschlossene Wand, dadurch steigt die Windlast spürbar. Prüfen Sie deshalb, ob Pfostenabstand und Fundamente für die zusätzliche Belastung geeignet sind. Das gilt vor allem bei freistehenden Zaunabschnitten ohne Windschutz. Klären Sie auch Höhe und Grenzabstand nach den örtlichen Vorgaben, bevor Sie den Zaun vollständig blickdicht machen.',
            'Mit der Zeit können Kunststoffstreifen durch die Sonne ausbleichen. Lockere Streifen lassen sich einfach nachziehen, zum Reinigen reichen meist Wasser und eine weiche Bürste. Nicht jeder Zaun muss auf der ganzen Länge geschlossen sein. Oft genügt Sichtschutz an der Terrasse, am Sitzplatz oder zur Straße hin. So bleibt der übrige Garten offen und luftig.'
        ],
        tips: [
            { title: 'Windlast vor dem Einflechten prüfen', description: 'Geschlossener Zaun bedeutet mehr Winddruck. Pfostenabstand und Fundamente müssen zur neuen Belastung passen, sonst kippt der Zaun.' },
            { title: 'Gleichmäßig stramm ziehen', description: 'Streifen straff, aber ohne Gewalt einweben. Zu fest gezogen verzieht sich die Matte, zu locker hängen die Streifen durch.' },
            { title: 'Nur die Stellen schließen, die nötig sind', description: 'Terrasse, Sitzplatz und Straßenseite profitieren am meisten. Der Rest des Gartens bleibt offen und bekommt weiter Licht und Luft.' }
        ],
        qa: [
            { question: 'Kann man in einen vorhandenen Doppelstabmattenzaun Sichtschutz einflechten?', answer: 'Ja. Sichtschutzstreifen aus Kunststoff werden abwechselnd über und unter die senkrechten Drähte der Matte geflochten und unten gesichert.' },
            { question: 'Verträgt jeder Zaun Sichtschutz?', answer: 'Nicht automatisch. Der Sichtschutz erhöht die Windlast deutlich. Prüfen Sie Pfostenabstand, Pfostenstärke und Fundamente, besonders bei freistehenden Abschnitten.' },
            { question: 'Welche Materialien gibt es für Sichtschutz am Zaun?', answer: 'Üblich sind Kunststoffstreifen und Rollenware, dazu Holzpaneele oder Weidenmatten. Holz und Weide wirken natürlicher, wiegen mehr und fangen mehr Wind ab.' },
            { question: 'Bleiben Kunststoffstreifen lange schön?', answer: 'UV-beständige Streifen bleichen mit den Jahren langsam aus, lassen sich aber einzeln austauschen und mit Wasser und Bürste reinigen.' }
        ]
    },
    {
        id: '12',
        slug: 'gabionen-zaun-befuellen-anleitung',
        title: 'Gabionenwand befüllen: Aufbau, Füllung und typische Fehler',
        excerpt: 'Drahtkorb, Distanzhalter und Steinfüllung in Lagen: So wird eine Gabionenwand aufgebaut, ohne dass sie sich aufbläht oder absackt.',
        date: '2026-12-13',
        image: img4,
        story: [
            'Eine Gabione ist ein Drahtkorb, der mit Steinen gefüllt wird. Daraus entsteht ein schwerer, stabiler Zaun, der Sichtschutz bietet und sich meist gut in den Garten einfügt. Damit die Wand dauerhaft stehen bleibt, ist weniger die Füllung entscheidend als der Untergrund. Der Korb braucht eine ebene und tragfähige Gründung, sonst sackt er womöglich auf einer Seite ab und die Steine drücken die Wände nach außen.',
            'Zuerst wird der Verlauf abgesteckt. Als Untergrund eignet sich ein verdichteter Schotterstreifen oder ein schmales Streifenfundament aus Beton. Wie hoch eine Gabionenwand sein darf, hängt vom verwendeten System, dem Hersteller und den örtlichen Vorgaben ab. Bei höheren Wänden sollte eine Fachperson prüfen, ob alles passt, denn eine gefüllte Gabione wiegt sehr viel und übt entsprechend Druck auf den Korb aus.',
            'Anschließend wird der Korb aufgebaut. Boden und Wände werden aufgestellt und mit Spiraldraht, Verbindern oder Klammern fest zusammengefügt. Wichtig sind auch die Distanzhalter im Inneren: Sie werden zwischen Vorder- und Rückwand eingehängt und verhindern, dass sich der Korb beim Befüllen nach außen wölbt. Ohne diese Halter wirkt die Wand schnell aufgebläht.',
            'Bei der Befüllung bestimmen die Steine an der Außenseite das Aussehen. Große, schön geformte Steine werden von Hand an der Sichtseite platziert, kleinere Steine und Füllmaterial kommen nach innen. Gefüllt wird Schicht für Schicht. Nach jeder Lage wird das Material etwas gerüttelt oder gesetzt, damit es sich verdichtet. Die Füllung kann später noch absacken, deshalb sollte man entsprechend nachfüllen.',
            'Zum Schluss wird der Deckel geschlossen und am Korb befestigt. Nach einigen Wochen kann weiteres Material nachgesackt sein, dann wird oben noch etwas nachgefüllt, bevor der Deckel endgültig sitzt. Frostfeste, gebrochene oder runde Steine sind üblich. Wichtig ist vor allem, dass die Körnung zum Korb passt und keine Steine durch die Maschen fallen. Mit der Zeit siedeln sich Moos und kleine Pflanzen in den Fugen an, was viele Gartenbesitzer als natürlichen Look mögen.'
        ],
        tips: [
            { title: 'Untergrund vor der Füllung klären', description: 'Ebener, verdichteter Untergrund oder Streifenfundament. Eine schiefe Gründung lässt sich nach dem Befüllen nicht mehr korrigieren.' },
            { title: 'Distanzhalter nicht vergessen', description: 'Die Halter zwischen Vorder- und Rückwand verhindern das Aufblähen des Korbes. Sie gehören bei jeder Lage an ihre Position.' },
            { title: 'Sichtseite von Hand setzen', description: 'Die schönen Steine kommen an die Außenseite, das Füllmaterial nach innen. So sieht die fertige Wand aus wie aus einem Guss.' }
        ],
        qa: [
            { question: 'Welche Steine eignen sich für Gabionen?', answer: 'Üblich sind frostfeste Steine in einer Körnung, die nicht durch die Korbmaschen fällt. Große Steine setzen die Sichtseite, kleinere füllen den Kern.' },
            { question: 'Wie hoch darf eine Gabionenwand sein?', answer: 'Das hängt von System, Hersteller und örtlichen Vorgaben ab. Bei höheren Wänden sollte eine Fachperson Statik und Gründung prüfen.' },
            { question: 'Warum wölbt sich mancher Gabionenkorb nach außen?', answer: 'Meist fehlen die Distanzhalter zwischen Vorder- und Rückwand oder es wurde zu schnell und ohne Verdichtung gefüllt. Halter einhängen und in Lagen füllen.' },
            { question: 'Sackt die Füllung mit der Zeit ab?', answer: 'Ja, das ist normal. Deshalb wird schichtweise verdichtet und nach einigen Wochen oben nachgefüllt, bevor der Deckel endgültig geschlossen wird.' }
        ]
    },
    {
        id: '13',
        slug: 'zauntor-planen-breite-anschlag-schloss',
        title: 'Zauntor planen: Breite, Anschlagrichtung und Schloss',
        excerpt: 'Vom Fußgängertor bis zur Einfahrt: Torbreite nach Nutzung, Öffnungsrichtung, tragfähige Torpfosten und der richtige Verschluss.',
        date: '2026-12-13',
        image: img1,
        story: [
            'Das Tor bestimmt, wie gut ein Zaun im Alltag funktioniert. Wer nur zu Fuß hindurchgeht, braucht etwas anderes als jemand, der mit dem Fahrrad, dem Rasenmäher oder dem Auto aufs Grundstück fährt. Die Breite wird deshalb nicht einfach nach Gefühl gewählt, sondern danach, was regelmäßig durch muss. Für Fußgänger und Fahrräder sind etwa ein Meter üblich, Einfahrten plant man deutlich breiter und richtet sie nach dem Fahrzeug aus.',
            'Auch die Anschlagrichtung sollte man mitbedenken. Das Tor muss so öffnen, dass dahinter genug Platz bleibt und die Wege frei sind. Ein Tor, das nach außen auf den Gehweg schwenkt, ist in vielen Straßen eher problematisch. Öffnet es nach innen, bleibt die Verkehrsfläche frei, dafür muss der Schwenkbereich auf dem Grundstück frei von Beeten, Treppen und parkenden Fahrzeugen sein.',
            'Die beiden Torpfosten tragen das ganze Gewicht, und zwar einseitig. Beim Öffnen zieht das Tor am Bandpfosten, mit jeder Bewegung wächst die Belastung. Deshalb werden Torpfosten meistens stärker gebaut und fester einbetoniert als normale Zaunpfosten. Bei breiten Toren hilft eine Diagonalstrebe im Rahmen, damit das Tor nicht mit der Zeit durchhängt. Schleift es am Boden, liegt es fast immer an den Pfosten oder den Bändern.',
            'Die Bänder werden auf gleicher Höhe am Pfosten und am Torrahmen befestigt. Zwei reichen bei schmalen Toren, breite und schwere Tore bekommen drei. Wichtig ist dabei das Spiel: Das Tor soll frei schwenken, ohne zu klemmen, aber auch nicht klappern. Mit verstellbaren Bändern lässt sich die Höhe nach dem Einhängen noch ein bisschen korrigieren.',
            'Beim Schloss kommt es darauf an, von welcher Seite man das Tor öffnet. Bei Gartentoren sind Drückerklinken üblich, oft auf beiden Seiten, damit man innen und außen öffnen kann. Ein zusätzlicher Riegel oder ein Schließblech am Pfosten hält das Tor zuverlässig zu. Wer Kinder oder Hunde hat, sollte außerdem an einen selbstschließenden Mechanismus oder einen höher liegenden Verschluss denken. Und vor allem: Messen Sie die tatsächliche Öffnung nach dem Betonieren der Pfosten noch einmal nach, bevor Sie das Tor bestellen.'
        ],
        tips: [
            { title: 'Breite nach Nutzung, nicht nach Optik', description: 'Was regelmäßig durch muss, bestimmt die Torbreite: Fußgänger, Fahrrad, Mäher oder Auto. Zu schmale Tore ärgern jeden Tag.' },
            { title: 'Schwenkbereich freihalten', description: 'Öffnungsrichtung so wählen, dass der Weg frei bleibt und kein Beet, keine Treppe und kein Fahrzeug im Weg steht.' },
            { title: 'Öffnung nach dem Betonieren nachmessen', description: 'Erst wenn die Torpfosten stehen, ist das Maß sicher. Tor danach bestellen oder anpassen ist deutlich einfacher.' }
        ],
        qa: [
            { question: 'Wie breit sollte ein Gartentor sein?', answer: 'Für Fußgänger und Fahrräder sind etwa ein Meter üblich. Einfahrten werden nach Fahrzeug und Rangierplatz deutlich breiter geplant.' },
            { question: 'Warum brauchen Torpfosten eine stärkere Gründung?', answer: 'Das Tor hängt einseitig am Bandpfosten und belastet ihn bei jedem Öffnen. Stärkere Pfosten und festere Fundamente verhindern, dass das Tor mit der Zeit hängt.' },
            { question: 'Soll ein Zauntor nach innen oder außen öffnen?', answer: 'Nach innen bleibt die Verkehrsfläche frei. Wichtig ist, dass der Schwenkbereich auf dem Grundstück frei bleibt und das Tor niemanden behindert.' },
            { question: 'Was tun, wenn das Tor am Boden schleift?', answer: 'Meistens hängen die Bänder schief oder ein Pfosten hat sich bewegt. Bänder gleichmäßig einstellen und Pfostenstellung prüfen, statt am Torrahmen zu biegen.' }
        ]
    }
];
