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
        sections: [
            {
                heading: 'Höhe, Wind und Sichtschutz',
                paragraphs: [
                    'Je höher ein Zaun und je geschlossener die Fläche, desto größer die Kraft, die der Wind auf Matten und Pfosten ausübt. Ein 1,2 Meter hoher Mattenzaun ohne Sichtschutz verhält sich anders als ein 1,8 Meter hoher Zaun mit eingeflochtenen Streifen. Bei der Planung wird deshalb nicht nur die Matte betrachtet, sondern das gesamte System aus Pfosten, Befestigung und Gründung.',
                    'Sichtschutzstreifen erhöhen die Windangriffsfläche deutlich. Wer nachträglich Streifen ergänzt, sollte prüfen, ob Pfosten und Befestigung dafür ausgelegt sind. In exponierten Lagen oder bei freistehenden Zäunen ist die schwerere Matte und ein engerer Pfostenabstand die sicherere Wahl.'
                ]
            },
            {
                heading: 'Befestigung: Klemmung statt Bohren',
                paragraphs: [
                    'Matten werden üblicherweise mit Klemmplatten oder Bügeln am Pfosten befestigt. Diese Verbindung muss zur Mattenhöhe und zum Pfostenprofil passen. Schrauben, die durch die Matte gebohrt werden, beschädigen die Verzinkung und schaffen eine Angriffsfläche für Rost.',
                    'Bei pulverbeschichteten Zäunen sollten auch die Befestigungsteile beschichtet oder aus korrosionsbeständigem Material sein. Nach der Montage kontrolliert man den Sitz aller Klemmen. Lockere Verbindungen klappern nicht nur, sie arbeiten sich mit der Zeit in die Beschichtung.'
                ]
            },
            {
                heading: 'Feuerverzinkt oder pulverbeschichtet?',
                paragraphs: [
                    'Feuerverzinkung schützt den Stahl durch eine metallische Zinkschicht. Pulverbeschichtung legt eine Farb- und Schutzschicht darüber. Beide zusammen sind im Gartenbau üblich: Die Verzinkung übernimmt den Korrosionsschutz, die Beschichtung die Optik.',
                    'Kratzer sollten nicht bis auf den Stahl offen bleiben. Kleine Beschädigungen lassen sich mit passendem Reparaturlack verschließen, bevor Feuchtigkeit eindringt. Bei Schnittkanten an Pfosten oder Torrahmen ist ein Korrosionsschutz sinnvoll, wenn diese Stellen dauerhaft der Witterung ausgesetzt sind.'
                ]
            },
            {
                heading: 'Kontrolle nach dem ersten Winter',
                paragraphs: [
                    'Nach dem ersten Frost zeigt sich, ob die Gründung gearbeitet hat. Ein Blick auf Pfostenlot, Torbewegung und Klemmen genügt meist. Setzt sich der Boden, kann ein Pfosten leicht nachjustiert werden, bevor sich die Matte verzieht.',
                    'Tore sollten nach der ersten Saison erneut eingestellt werden. Bänder und Schlösser sind Verschleißteile; ein Tropfen Öl an beweglichen Teilen verlängert die Lebensdauer. Wer diese Kontrolle einmal im Jahr macht, erkennt Probleme, bevor der Zaun sichtbar schief steht.'
                ]
            }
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
        sections: [
            {
                heading: 'Was ein Aufmaß enthalten sollte',
                paragraphs: [
                    'Ein brauchbares Aufmaß erfasst nicht nur die Länge, sondern den Verlauf mit Ecken, Höhenunterschieden und Anschlüssen an Gebäude oder bestehende Zäune. Fotos der Situation helfen, den Aufwand richtig einzuschätzen. Zugang, Untergrund und mögliche Hindernisse gehören ebenfalls dazu.',
                    'Ebenfalls geklärt wird, wo Tore hinkommen, wie sie öffnen und welche Durchfahrtsbreite nötig ist. Wer diese Punkte vor dem Termin notiert, spart Abstimmungsrunden. Ein Aufmaß ersetzt keine Grenzfeststellung; die Grenze sollte vorher bekannt sein.'
                ]
            },
            {
                heading: 'Was ins Angebot gehört',
                paragraphs: [
                    'Ein seriöses Angebot beschreibt die Leistung so genau, dass später keine Missverständnisse entstehen: Zauntyp, Höhe, Oberfläche, Pfosten, Fundamente, Tore, Sichtschutz und die Entsorgung des Aushubs. Auch die Frage, wer Material stellt und wer die Baustelle vorbereitet, gehört hinein.',
                    'Pauschale Zusagen ohne Leistungsbeschreibung sind wenig hilfreich. Wer zwei Angebote vergleicht, sollte die Positionen einzeln gegenüberstellen, nicht nur die Endsumme. Preise hängen von Länge, Untergrund, Zugang und Toren ab und lassen sich ohne Besichtigung nicht seriös nennen.'
                ]
            },
            {
                heading: 'Vorbereitung vor dem Montagetermin',
                paragraphs: [
                    'Vor der Montage sollten der Verlauf markiert, Leitungen geklärt und der Zugang frei sein. Pflanzen und Gegenstände, die im Arbeitsbereich stehen, werden beiseitegeräumt. Bei Arbeiten an der Grenze informiert man den Nachbarn rechtzeitig, damit niemand überrascht wird.',
                    'Bei Hanglagen oder engen Zugängen kann ein Container oder ein Materiallagerplatz nötig sein. Klären Sie vorher, wo Material abgelegt und Aushub zwischengelagert werden kann. Je besser die Baustelle vorbereitet ist, desto weniger Zeit geht am Montagetag verloren.'
                ]
            },
            {
                heading: 'Abnahme: die wichtigsten Punkte',
                paragraphs: [
                    'Bei der Abnahme prüft man den Verlauf, die Pfostenlotrechte und den Sitz der Matten. Tore werden mehrfach geöffnet und geschlossen; sie sollen frei schwenken, ohne zu schleifen oder von selbst aufzuspringen. Klemmen und Schrauben müssen fest sitzen.',
                    'Außerdem wird die Baustelle besenrein übergeben und der Aushub entsorgt. Wer Mängel findet, notiert sie sofort und lässt sich die Nachbesserung bestätigen. Eine kurze gemeinsame Begehung ist dafür besser geeignet als eine Kontrolle aus der Entfernung.'
                ]
            }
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
    },
{
        id: '14',
        slug: 'zaun-planen-checkliste-grundstueck',
        title: 'Zaun planen: Die 10-Punkte-Checkliste für Ihr Grundstück',
        excerpt: 'Von der Grenzfeststellung bis zum Fundament: Die zehn Punkte, die vor der Zaunbestellung geklärt sein sollten, damit der Zaun gerade steht und lange hält.',
        date: '2026-12-13',
        updated: '2026-12-13',
        image: img3,
        story: [
            'Ein Zaun wird in der Regel einmal gebaut und soll dann viele Jahre stehen. Was bei der Planung übersehen wird, lässt sich später oft nur mit zusätzlichem Aufwand korrigieren: ein Pfosten zu nah an der Grenze, ein Tor, das gegen die Hecke schlägt, oder ein Fundament, das im Hang nicht hält.',
            'Die meisten Entscheidungen fallen, bevor die erste Schaufel im Boden steckt. Wer Grenze, Höhe, Material und Gründung vorher klärt, spart nicht nur Geld, sondern vermeidet auch Diskussionen mit Nachbarn und Behörden.',
            'Die folgende Checkliste führt durch die zehn Punkte, die vor der Bestellung geklärt sein sollten. Sie ist auf Grundstücke in der Rheinebene und den umliegenden Hanglagen zugeschnitten, funktioniert aber überall gleich.',
            'Wichtig: Diese Checkliste ersetzt keine verbindliche Auskunft. Bei Grenzabständen, Höhen und Bebauungsplänen entscheidet immer die zuständige Stelle.'
        ],
        sections: [
            {
                heading: '1. Zweck und Nutzung klären',
                paragraphs: [
                    'Bevor es um Material geht, steht die Frage, was der Zaun leisten soll. Geht es um eine klare Grundstücksgrenze, um Sichtschutz zur Straße, um Schutz für Kinder und Hunde oder um die Abgrenzung eines nutzbaren Gartenbereichs? Jede dieser Aufgaben führt zu einer anderen Höhe, Bauart und Position.',
                    'Sichtschutz entsteht nicht allein durch Höhe. Ein Zaun wirkt nur dann blickdicht, wenn die Oberkante über der Augenhöhe der stehenden Person liegt und keine Lücken bleiben. Wer nur im Sitzen geschützt sein will, kommt mit weniger Höhe aus. Notieren Sie die gewünschte Wirkung, bevor Sie Maße festlegen.'
                ]
            },
            {
                heading: '2. Grundstücksgrenze eindeutig feststellen',
                paragraphs: [
                    'Die Grenze ist nicht immer dort, wo der alte Zaun steht. Verbindlich sind der Katasterplan und die Grenzsteine, die das Vermessungsamt setzt. Fehlt ein Grenzstein oder ist seine Lage unklar, hilft ein Blick in die Flurkarte oder eine Grenzauskunft beim zuständigen Vermessungsamt.',
                    'Verschieben Sie Grenzsteine nicht und bauen Sie nicht einfach über die alte Linie hinweg. Wer den Zaun auf die falsche Seite setzt, muss ihn unter Umständen wieder abbauen. Ein paar Zentimeter Reserve zur eigenen Seite hin sind meist unproblematisch und ersparen späteren Ärger.'
                ]
            },
            {
                heading: '3. Örtliche Vorgaben prüfen',
                paragraphs: [
                    'Einfriedungen sind in Baden-Württemberg bis zu einer bestimmten Höhe verfahrensfrei. Das heißt aber nicht, dass jede Höhe und jede Bauart überall erlaubt ist. Bebauungspläne, Gestaltungssatzungen und örtliche Vorgaben können Höhen begrenzen, Sichtschutz an Straßen regeln oder bestimmte Materialien vorschreiben.',
                    'Klären Sie vor der Bestellung, welche Höhe an dieser Stelle zulässig ist und ob der Zaun an einer Straße, in einem Neubaugebiet oder an einer Hanglage besonderen Regeln unterliegt. Eine kurze Anfrage beim Bauamt der Gemeinde Kuppenheim oder der zuständigen Stadtverwaltung ist deutlich günstiger als ein späterer Rückbau.'
                ]
            },
            {
                heading: '4. Das Gespräch mit dem Nachbarn suchen',
                paragraphs: [
                    'Ein Zaun an der Grundstücksgrenze betrifft immer zwei Seiten. Grenzabstand und Einfriedung sind im Nachbarrecht des Landes Baden-Württemberg geregelt. Die Kostenfrage klären die Beteiligten am besten vorher. Im Alltag ist ein frühes, freundliches Gespräch meist wirksamer als der Blick in den Gesetzestext.',
                    'Sprechen Sie darüber, wo der Zaun verlaufen soll, wie hoch er wird und ob eine gemeinsame Lösung sinnvoll ist. Wer eine Hecke oder eine Mauer auf der Grenze plant, sollte auch die Pflege und den Rückschnitt ansprechen. Halten Sie Absprachen schriftlich fest, damit später keine unterschiedlichen Erinnerungen entstehen.'
                ]
            },
            {
                heading: '5. Länge, Höhe und Verlauf aufmessen',
                paragraphs: [
                    'Messen Sie nicht nur die gerade Strecke, sondern den gesamten Verlauf inklusive Ecken, Versprüngen und Höhenunterschieden. Ein Hang kann dazu führen, dass ein Zaun in Stufen gesetzt oder mit Ausgleichselementen gearbeitet werden muss. Diese Entscheidung beeinflusst Pfostenlängen und Fundamenttiefe.',
                    'Messen Sie die Höhe dort, wo der Zaun später steht, nicht auf der Terrasse. Bei Gefälle zählt die Höhe ab Geländeoberkante. Planen Sie außerdem einige Zentimeter Reserve ein: Längenänderungen durch Ecken und Tore werden oft unterschätzt.'
                ]
            },
            {
                heading: '6. Material und Bauart auswählen',
                paragraphs: [
                    'Doppelstabmattenzäune sind robust, pflegeleicht und lassen sich mit Streifen blickdicht ergänzen. Sichtschutzzäune aus Lamellen oder Holz bieten mehr Privatsphäre, brauchen aber mehr Aufmerksamkeit. Gabionen sind schwer und massiv, Holz passt zu naturnahen Gärten, Maschendraht ist die einfache Lösung für klare Abgrenzungen.',
                    'Eine ausführliche Gegenüberstellung finden Sie im Ratgeber [Doppelstabmatte, Gabione, Holz oder Sichtschutz im Vergleich](/blog/zaun-materialien-vergleich/). Welche Bauart zu Ihrem Grundstück passt, hängt von Sichtschutz, Pflegeaufwand, Wind und Boden ab, nicht nur vom Aussehen.'
                ]
            },
            {
                heading: '7. Gründung und Bodenverhältnisse',
                paragraphs: [
                    'Die Gründung entscheidet darüber, ob der Zaun nach fünf Jahren noch gerade steht. Pfosten werden in der Regel in Punktfundamenten einbetoniert, die bis unter die Frostgrenze reichen. In der Region sind dafür oft rund 80 Zentimeter Tiefe nötig; bei Hanglagen, lockerem Boden oder hohen Zäunen kann mehr erforderlich sein.',
                    'Prüfen Sie vor dem Aushub, wie der Boden beschaffen ist. Sand, Lehm und Auffüllungen verhalten sich unterschiedlich. Bei hohen Zäunen, starkem Wind oder einer Gabionenwand sollte die Gründung von einer Fachperson bemessen werden. Ein Fundament, das nur oberflächlich betoniert ist, hält keinen Frost aus.'
                ],
                image: {
                    src: '/images/zaun-punktfundament.svg',
                    alt: 'Querschnitt eines Zaunpfostens im Punktfundament: Beton, Kiesbett und Frostgrenze',
                    caption: 'Schema eines Punktfundaments. Die Gründung reicht unter die Frostgrenze; Tiefe und Aufbau richten sich nach Boden und Zaunhöhe.'
                }
            },
            {
                heading: '8. Tore und Durchgänge einplanen',
                paragraphs: [
                    'Tore sind der Teil des Zauns, der am meisten belastet wird. Breite, Anschlagrichtung und Schwenkbereich müssen vor der Bestellung feststehen, weil sie die Pfostenstellung bestimmen. Für Fußgänger und Fahrräder ist etwa ein Meter üblich, Einfahrten werden nach Fahrzeug und Rangierfläche geplant.',
                    'Öffnet das Tor nach innen, bleibt der Gehweg frei, dafür muss der Schwenkbereich auf dem Grundstück frei bleiben. Ein Tor, das nach außen auf den Bürgersteig schwenkt, ist an vielen Straßen problematisch. Torpfosten brauchen eine stärkere Gründung als normale Zaunpfosten, weil das Tor einseitig an ihnen hängt. Mehr dazu steht im Ratgeber [Zauntor planen](/blog/zauntor-planen-breite-anschlag-schloss/).'
                ]
            },
            {
                heading: '9. Leitungen, Bewuchs und Entwässerung',
                paragraphs: [
                    'Vor dem Aushub lohnt ein Blick auf Leitungen und Kabel, die im Boden verlaufen. Hausanschlüsse, Bewässerungsleitungen und Stromkabel sind nicht immer eingezeichnet. Bei Verdacht auf Versorgungsleitungen gibt der örtliche Versorger Auskunft.',
                    'Entwässerung ist besonders an Hanglagen wichtig. Staunässe kann Fundamente unterspülen und Wurzeln schädigen. Planen Sie außerdem den Abstand zu Bäumen und Sträuchern ein: Wurzeln können Pfosten anheben, und ein Zaun direkt am Gehölz erschwert den Rückschnitt.'
                ]
            },
            {
                heading: '10. Montagezeitpunkt und Ablauf festlegen',
                paragraphs: [
                    'Beton braucht Zeit. Nach dem Setzen der Pfosten sollte er ausreichend aushärten, bevor Tore eingehängt und Matten endgültig befestigt werden. Bei kaltem Wetter oder Frost ist Betonieren riskant; bei großer Hitze muss der Beton vor dem Austrocknen geschützt werden.',
                    'Klären Sie vorher, wer Material liefert, wer die Baugrube vorbereitet und wie der Grünschnitt entsorgt wird. Ein klarer Ablauf verhindert, dass der Zaun tagelang halbfertig steht. Wenn Sie die Montage nicht selbst übernehmen wollen, finden Sie hier die passende Leistung: [Zaunbau in Kuppenheim](/zaunbau-kuppenheim/).'
                ]
            }
        ],
        tips: [
            { title: 'Auf die eigene Seite bauen', description: 'Ein Zaun direkt auf der Grenze braucht klare Absprachen. Etwas Abstand zur eigenen Seite schafft Rechtssicherheit und Platz für Pflege und Rückschnitt.' },
            { title: 'Höhe und Material zusammen denken', description: 'Ein hoher Zaun aus leichtem Material braucht eine andere Gründung als ein niedriger Sichtschutz. Windangriffsfläche und Pfostenabstand gehören in dieselbe Planung.' },
            { title: 'Aushärtung nicht abkürzen', description: 'Tore und schwere Matten erst belasten, wenn der Beton ausreichend ausgehärtet ist. Wer zu früh montiert, riskiert schiefe Pfosten und ein hängendes Tor.' }
        ],
        qa: [
            { question: 'Wie tief muss ein Zaunpfosten einbetoniert werden?', answer: 'In der Regel bis unter die Frostgrenze, in dieser Region oft rund 80 Zentimeter. Bei Hanglagen, hohen Zäunen oder lockerem Boden kann eine größere Tiefe oder eine breitere Gründung nötig sein.' },
            { question: 'Brauche ich für einen Zaun eine Genehmigung?', answer: 'Einfriedungen sind in Baden-Württemberg bis zu einer bestimmten Höhe verfahrensfrei. Kommunale Satzungen und Bebauungspläne können aber abweichen. Verbindliche Auskunft gibt das Bauamt der Gemeinde.' },
            { question: 'Wie nah darf ich an die Grundstücksgrenze bauen?', answer: 'Das regeln das Nachbarrecht des Landes und örtliche Vorgaben. Klären Sie die konkrete Situation mit der Gemeinde und sprechen Sie früh mit dem Nachbarn. Ein paar Zentimeter Abstand zur eigenen Seite entschärfen viele Fälle.' },
            { question: 'Wie lange dauert die Montage eines Zauns?', answer: 'Ein überschaubarer Gartenzaun ist häufig an einem bis zwei Arbeitstagen montiert. Bei Punktfundamenten kommt die Aushärtungszeit des Betons hinzu, bevor Tore und schwere Elemente belastet werden.' }
        ],
        related: ['zaun-materialien-vergleich', 'zaun-setzen-lassen-ablauf-aufmass-montage', 'zauntor-planen-breite-anschlag-schloss']
    },
    {
        id: '15',
        slug: 'zaun-materialien-vergleich',
        title: 'Doppelstabmatte, Gabione, Holz oder Sichtschutz: Zäune im Vergleich',
        excerpt: 'Welcher Zaun passt zu welchem Grundstück? Ein sachlicher Vergleich von Doppelstabmatte, Sichtschutz, Gabione, Holz und Maschendraht ohne Preisversprechen.',
        date: '2026-12-13',
        updated: '2026-12-13',
        image: img5,
        story: [
            'Die Auswahl am Zaunmarkt ist groß, und fast jede Bauart wird irgendwo als die beste verkauft. Entscheidend sind aber nicht Werbeversprechen, sondern die Frage, was der Zaun an diesem Grundstück leisten muss: Sichtschutz, Abgrenzung, Windschutz, Schutz für Kinder oder einfach eine saubere Linie.',
            'Dieser Vergleich ordnet die fünf gängigen Bauarten nach ihren Eigenschaften ein. Er nennt keine Preise, weil diese je nach Länge, Höhe, Material und Aufwand stark schwanken und ein seriöses Angebot immer die konkrete Situation braucht.',
            'Wer die Wahl zwischen zwei Bauarten hat, sollte beide an derselben Stelle gedanklich durchspielen: Wie wirkt der Zaun im Winter? Wie viel Pflege fällt an? Was passiert bei starkem Wind? Und wie gut lässt sich der Bereich dahinter noch nutzen?'
        ],
        sections: [
            {
                heading: 'Doppelstabmattenzaun: der robuste Allrounder',
                paragraphs: [
                    'Der Doppelstabmattenzaun besteht aus verschweißten Drähten und wird an Stahlpfosten befestigt. Die gängige Angabe 6/5/6 beschreibt die Drahtstärken, 8/6/8 ist die schwerere Ausführung für höhere Zäune oder windexponierte Lagen. Feuerverzinkte Matten mit Pulverbeschichtung sind im Gartenbau üblich.',
                    'Sein Vorteil ist die Kombination aus Stabilität, Pflegeleichtigkeit und klarer Optik. Ohne zusätzliche Elemente bietet er allerdings wenig Sichtschutz. Mit eingeflochtenen Streifen oder Lamellen lässt sich das ändern, dann steigt aber die Windangriffsfläche. Details zu den Drahtstärken stehen im Ratgeber [6/5/6 oder 8/6/8](/blog/doppelstabmattenzaun-6-5-6-oder-8-6-8/).'
                ]
            },
            {
                heading: 'Sichtschutzzaun: Privatsphäre mit Windangriff',
                paragraphs: [
                    'Sichtschutzzäune arbeiten mit Lamellen, Brettern oder eingeflochtenen Streifen. Sie schirmen Blicke ab und können den Garten optisch beruhigen. Je geschlossener die Fläche, desto stärker greift der Wind an: Pfosten, Bänder und Gründung müssen dafür ausgelegt sein.',
                    'Lamellen aus Kunststoff oder Aluminium sind pflegeleicht, Holz braucht je nach Witterung regelmäßige Pflege. Ein Sichtschutz direkt an der Terrasse sollte so geplant werden, dass er nicht den einzigen Lichteinfall nimmt. Und: Sichtschutz ersetzt keine Hecke, wenn es um ökologische Funktionen wie Nistplätze geht.'
                ]
            },
            {
                heading: 'Gabionenzaun: massiv und ruhig',
                paragraphs: [
                    'Gabionen sind Drahtkörbe, die mit frostfesten Steinen gefüllt werden. Sie bieten hohen Sichtschutz, wirken massiv und brauchen wenig Pflege. Wegen des Gewichts ist die Gründung anspruchsvoller als bei einem leichten Mattenzaun; bei größeren Höhen sollte die Statik geprüft werden.',
                    'Die Steinfüllung setzt sich mit der Zeit, deshalb wird schichtweise gefüllt und verdichtet. Für Hanglagen und windige Ecken ist die Bauart interessant, weil sie viel Masse mitbringt. Wer später Änderungen plant, sollte bedenken: Ein Gabionenzaun lässt sich nicht eben mal umsetzen.'
                ]
            },
            {
                heading: 'Holzlattenzaun: warm, aber pflegebedürftig',
                paragraphs: [
                    'Holz passt zu naturnahen Gärten und lässt sich in Form und Höhe gut anpassen. Als Sichtschutz ist es beliebt, weil es optisch weich wirkt. Holz arbeitet mit Feuchtigkeit und Temperatur, das betrifft Bretter, Rahmen und Pfosten gleichermaßen.',
                    'Ohne Pflege vergraut die Oberfläche und kann mit der Zeit Moos ansetzen. Wer die Farbe erhalten will, streicht oder ölt regelmäßig. Wichtig ist ein ausreichender Abstand zum Boden, damit Feuchtigkeit nicht dauerhaft im Holz steht. Für sehr windige Lagen braucht ein geschlossener Holzzaun eine stabile Unterkonstruktion.'
                ]
            },
            {
                heading: 'Maschendrahtzaun: die einfache Abgrenzung',
                paragraphs: [
                    'Maschendraht ist leicht, flexibel und optisch zurückhaltend. Für eine klare Grundstücksgrenze, einen Gartenbereich oder einen provisorischen Schutz ist er eine naheliegende Lösung. Sichtschutz bietet er praktisch nicht, und die Optik passt nicht zu jedem Vorgarten.',
                    'Die Qualität entscheidet auch hier über die Haltbarkeit: verzinkter oder beschichteter Draht hält länger als einfacher Draht. Für Hunde oder Kleintiere sollte die Maschenweite zur Größe des Tieres passen. Wer den Zaun später begrünen will, kann Kletterpflanzen einplanen.'
                ]
            },
            {
                heading: 'Die Bauarten im direkten Vergleich',
                table: {
                    headers: ['Zaunart', 'Sichtschutz', 'Pflegeaufwand', 'Typische Einsatzbereiche'],
                    rows: [
                        ['Doppelstabmatte', 'gering, mit Streifen hoch', 'gering', 'Grundstücksgrenzen, Einfahrten, Sport- und Gewerbeflächen'],
                        ['Sichtschutzzaun', 'hoch', 'gering bis mittel', 'Terrasse, Garten mit Nachbarblick, ruhige Zonen'],
                        ['Gabionenzaun', 'hoch', 'gering', 'Hanglagen, moderne Gärten, windige Standorte'],
                        ['Holzlattenzaun', 'hoch', 'mittel bis hoch', 'naturnahe Gärten, individuelle Formen, Vorgärten'],
                        ['Maschendrahtzaun', 'gering', 'gering', 'einfache Abgrenzungen, Gartenbereiche, Tierhaltung']
                    ]
                }
            },
            {
                heading: 'Welcher Zaun passt zu welchem Grundstück?',
                paragraphs: [
                    'An einer Straße zählt meist eine klare, robuste Linie mit wenig Pflege. Dafür ist die Doppelstabmatte mit passender Höhe die naheliegende Wahl. Zur Terrasse hin steht Sichtschutz im Vordergrund, wobei Wind und Licht mitgedacht werden müssen. In Hanglagen spielt die Gründung die größte Rolle, nicht die Optik.',
                    'Wer viel Wert auf eine natürliche Wirkung legt, ist mit Holz gut beraten, sollte aber den Pflegeaufwand ehrlich einplanen. Für eine schnelle, funktionale Abgrenzung reicht Maschendraht. Und wenn Sichtschutz und Langlebigkeit zusammenkommen sollen, ist eine Gabione eine Option, die aber eine tragfähige Basis braucht.',
                    'Bei der Entscheidung hilft ein Blick auf die Nachbarseite: Ein hoher Zaun verändert auch dort Licht und Blick. Wer die Wirkung vorher mit dem Nachbarn bespricht, vermeidet Missverständnisse. Die passende Montage finden Sie unter [Zaunbau in Kuppenheim](/zaunbau-kuppenheim/), [Sichtschutz](/sichtschutz-kuppenheim/) und [Gabionen](/gabionen-kuppenheim/).'
                ]
            }
        ],
        tips: [
            { title: 'Wind nicht unterschätzen', description: 'Je geschlossener die Fläche, desto größer die Windlast. Pfostenabstand, Bänder und Fundament müssen zur Bauart und zur exponierten Lage passen.' },
            { title: 'Pflege realistisch einplanen', description: 'Holz braucht regelmäßige Pflege, beschichtete Metalle deutlich weniger. Wer keine Zeit für Anstriche hat, sollte das bei der Materialwahl berücksichtigen.' },
            { title: 'Nachbarschaft mitdenken', description: 'Ein hoher Zaun nimmt Licht und Blick. Ein kurzes Gespräch vor der Bestellung erspart spätere Diskussionen und manchmal eine doppelte Lösung.' }
        ],
        qa: [
            { question: 'Welcher Zaun ist am pflegeleichtesten?', answer: 'Beschichtete Metallzäune und Gabionen brauchen im Alltag am wenigsten Pflege. Holz und unbehandelte Oberflächen benötigen je nach Witterung regelmäßige Kontrolle und Pflege.' },
            { question: 'Bietet ein Doppelstabmattenzaun Sichtschutz?', answer: 'Ohne Zusatz nicht. Mit eingeflochtenen Streifen oder Lamellen wird er blickdicht, dann steigt allerdings die Windangriffsfläche und die Befestigung muss entsprechend ausgelegt sein.' },
            { question: 'Kann ich Gabionen selbst aufbauen?', answer: 'Das ist möglich, aber das Gewicht und die Gründung sind anspruchsvoll. Bei größeren Höhen oder schwierigem Boden sollte die Statik von einer Fachperson geprüft werden.' },
            { question: 'Wie lange hält ein Holzzaun?', answer: 'Das hängt von Holzart, Konstruktion, Feuchtigkeit und Pflege ab. Ein trockener Standort und regelmäßiger Schutzanstrich verlängern die Nutzungsdauer deutlich.' }
        ],
        related: ['zaun-planen-checkliste-grundstueck', 'doppelstabmattenzaun-6-5-6-oder-8-6-8', 'sichtschutz-und-privatsphaere']
    },
    {
        id: '16',
        slug: 'hecke-schneiden-zeitpunkt-technik',
        title: 'Hecke schneiden: Wann es erlaubt ist und wie es sauber gelingt',
        excerpt: 'Die gesetzlichen Schnittzeiten, der Unterschied zwischen Formschnitt und Radikalschnitt und die Technik, mit der Hecken dauerhaft dicht bleiben.',
        date: '2026-12-13',
        updated: '2026-12-13',
        image: img9,
        story: [
            'Eine Hecke ist schnell gepflanzt und lange pflegebedürftig. Der Schnitt entscheidet darüber, ob sie dicht bleibt, ob sie in Form wächst und ob Vögel und Insekten im Garten noch Platz finden. Gleichzeitig ist der Zeitpunkt nicht frei wählbar: Das Bundesnaturschutzgesetz setzt klare Grenzen.',
            'Viele Gartenbesitzer schneiden zu spät oder zu radikal. Andere lassen die Hecke jahrelang wachsen und greifen dann tief ins alte Holz. Beides geht auf Kosten der Pflanze. Wer den richtigen Zeitpunkt und die passende Technik kennt, spart Arbeit und bekommt eine gleichmäßige, gesunde Hecke.',
            'Dieser Ratgeber erklärt die gesetzlichen Regeln, die Ausnahmen und die praktische Schnitttechnik für die Gehölze, die in Gärten rund um Kuppenheim und Rastatt am häufigsten stehen.',
            'Die wichtigsten Regeln gelten bundesweit. Örtliche Satzungen und Naturschutzvorgaben können zusätzliche Einschränkungen enthalten, etwa in Schutzgebieten oder bei besonders geschützten Arten.'
        ],
        sections: [
            {
                heading: 'Die gesetzliche Regel in Kürze',
                paragraphs: [
                    'Nach § 39 Absatz 5 Satz 1 Nummer 2 des Bundesnaturschutzgesetzes ist es verboten, Hecken, lebende Zäune, Gebüsche und andere Gehölze in der Zeit vom 1. März bis zum 30. September abzuschneiden, auf den Stock zu setzen oder zu beseitigen. In diesem Zeitraum brüten viele Vögel, und die Gehölze dienen als Rückzugsort für Insekten und Kleintiere.',
                    'Erlaubt bleiben schonende Form- und Pflegeschnitte, die den Zuwachs entfernen oder der Gesunderhaltung dienen. Ein Rückschnitt bis ins alte Holz ist dagegen in der Schutzzeit nicht zulässig. Wer die Regel wörtlich nimmt, findet den vollständigen Text auf [gesetze-im-internet.de](https://www.gesetze-im-internet.de/bnatschg_2009/__39.html).'
                ]
            },
            {
                heading: 'Formschnitt ja, Radikalschnitt nein',
                paragraphs: [
                    'Der Unterschied liegt in der Menge des entfernten Holzes. Ein Formschnitt kürzt den neuen Austrieb und hält die Kontur. Ein Radikalschnitt setzt die Pflanze deutlich zurück, oft bis in mehrjährige Zweige. In der Schutzzeit ist nur das erste erlaubt.',
                    'Auch außerhalb der Schutzzeit sollte ein Radikalschnitt gut überlegt sein. Koniferen wie Thuja und Eibe treiben aus altem Holz kaum wieder aus; ein zu tiefer Schnitt hinterlässt dauerhafte Lücken. Laubgehölze wie Liguster oder Hainbuche verzeihen mehr, brauchen aber ebenfalls Zeit zum Durchtreiben.'
                ]
            },
            {
                heading: 'Der richtige Zeitpunkt je nach Gehölz',
                bullets: [
                    'Liguster, Hainbuche und Rotbuche: Formschnitt im Juni und noch einmal im August, solange kein Frost droht.',
                    'Thuja und Eibe: Schnitt in der Wachstumsphase von Mai bis August; nicht bis ins alte Holz schneiden.',
                    'Blütensträucher wie Forsythie oder Weigelie: direkt nach der Blüte schneiden, damit die neuen Blütenknospen für das nächste Jahr noch gebildet werden.',
                    'Immergrüne Laubgehölze: Formschnitt im Frühjahr und Sommer, bei großer Hitze lieber auf einen kühleren Tag warten.',
                    'Radikalschnitte und das Auf-den-Stock-Setzen: nur außerhalb der Schutzzeit und nur nach Prüfung, ob Nester oder geschützte Arten betroffen sind.'
                ]
            },
            {
                heading: 'So schneiden Sie sauber',
                paragraphs: [
                    'Eine Hecke soll unten breiter sein als oben. Diese leicht trapezförmige Form lässt Licht bis zum Boden durch und verhindert, dass die unteren Zweige verkahlen. Wer die Seiten exakt senkrecht schneidet, nimmt der Pflanze unten das Licht und bekommt mit den Jahren eine lückige Basis.',
                    'Scharfe Werkzeuge sind wichtiger als hoher Druck. Quetschschnitte hinterlassen ausgefranste Triebe, die leichter austrocknen und Krankheitserreger aufnehmen. Bei elektrischen Heckenscheren lohnt sich ein Blick auf die Messer, bevor die Saison beginnt. Und: Nicht mehr als etwa ein Drittel des Zuwachses auf einmal entfernen.'
                ],
                image: {
                    src: '/images/hecke-schnitt-trapez.svg',
                    alt: 'Vergleich einer trapezförmig geschnittenen Hecke mit einer senkrecht geschnittenen Hecke',
                    caption: 'Trapezform statt senkrechter Wand: So kommt Licht bis an die Basis und die Hecke bleibt unten dicht.'
                }
            },
            {
                heading: 'Nester und Tiere prüfen',
                paragraphs: [
                    'Vor jedem Schnitt, auch beim Formschnitt, sollte ein Blick in die Hecke gehen. Nester von Vögeln sind nach § 44 des Bundesnaturschutzgesetzes geschützt. Wer ein besetztes Nest findet, verschiebt den Schnitt oder lässt diesen Bereich aus.',
                    'Besonders in dichten, immergrünen Hecken sind Nester von außen leicht zu übersehen. Ein Blick von beiden Seiten und ein vorsichtiges Auseinanderdrücken der Zweige hilft. Bei größeren Rückschnitten außerhalb der Schutzzeit sollte außerdem geprüft werden, ob Fledermäuse oder andere geschützte Arten betroffen sein könnten.'
                ]
            },
            {
                heading: 'Werkzeug, Hygiene und Entsorgung',
                paragraphs: [
                    'Nach dem Schnitt werden die Klingen gereinigt und bei Bedarf desinfiziert. Das ist besonders wichtig, wenn in derselben Hecke kranke Zweige entfernt wurden oder mehrere Gehölze geschnitten werden. Saubere Werkzeuge verhindern, dass Pilze und Viren von einer Pflanze zur nächsten wandern.',
                    'Der Grünschnitt gehört nicht einfach in die Landschaft. Größere Mengen werden über den Wertstoffhof oder die kommunale Grünabfuhr entsorgt; feine Zweige können als Mulch unter Sträuchern bleiben, wenn kein kranker Befall vorliegt. Wer die Arbeit nicht selbst machen will, findet Unterstützung unter [Heckenschnitt in Kuppenheim](/heckenschnitt-kuppenheim/) und [Gartenpflege in Rastatt](/gartenpflege-rastatt/).'
                ]
            }
        ],
        sources: [
            { label: '§ 39 Bundesnaturschutzgesetz: Allgemeiner Schutz wild lebender Tiere und Pflanzen', url: 'https://www.gesetze-im-internet.de/bnatschg_2009/__39.html' },
            { label: '§ 44 Bundesnaturschutzgesetz: Vorschriften für besonders geschützte und bestimmte andere Tier- und Pflanzenarten', url: 'https://www.gesetze-im-internet.de/bnatschg_2009/__44.html' }
        ],
        tips: [
            { title: 'Nicht in der Mittagshitze schneiden', description: 'Bei großer Hitze und Sonne verdunsten frisch geschnittene Triebe stark. Ein kühlerer Morgen oder ein bedeckter Tag ist für Pflanze und Gärtner angenehmer.' },
            { title: 'Traufkante unten breiter halten', description: 'Eine leicht trapezförmige Hecke bekommt auch unten Licht. So bleibt die Basis dicht und der Boden muss nicht mühsam nachgepflanzt werden.' },
            { title: 'Lieber zweimal moderat', description: 'Zwei schonende Schnitte pro Jahr sind besser als ein radikaler Rückschnitt. Die Pflanze treibt gleichmäßiger aus und die Hecke bleibt in Form.' }
        ],
        qa: [
            { question: 'Darf ich meine Hecke im Sommer schneiden?', answer: 'Einen schonenden Formschnitt zur Beseitigung des Zuwachses ja. Ein Radikalschnitt oder das Auf-den-Stock-Setzen ist vom 1. März bis 30. September nicht erlaubt.' },
            { question: 'Gilt das Schneideverbot auch im eigenen Garten?', answer: 'Ja. Die Regel schützt Hecken, lebende Zäune und Gebüsche auch auf privaten Gartengrundstücken. Die Ausnahme für gärtnerisch genutzte Flächen betrifft Bäume, nicht die Hecke.' },
            { question: 'Was passiert, wenn ich während der Brutzeit schneide?', answer: 'Ein Verstoß kann als Ordnungswidrigkeit geahndet werden. Schwerer wiegt der Schaden für brütende Vögel. Wer ein Nest findet, sollte den Schnitt verschieben und den Bereich aussparen.' },
            { question: 'Warum wird meine Thuja unten braun?', answer: 'Meist fehlt Licht, weil die Hecke oben zu breit und unten zu schmal geschnitten wurde. Thuja treibt aus altem Holz kaum neu aus, deshalb lässt sich eine kahle Stelle nur schwer wieder schließen.' }
        ],
        related: ['gartenpflege-landschaftsbau-jahresplan', 'sichtschutz-und-privatsphaere', 'zaun-planen-checkliste-grundstueck']
    },
    {
        id: '17',
        slug: 'rollrasen-verlegen-ablauf',
        title: 'Rollrasen verlegen: Untergrund, Zeitpunkt und die ersten Wochen',
        excerpt: 'Rollrasen ist schnell verlegt, aber nicht pflegeleicht. Was vor dem Verlegen zu tun ist, wie die ersten zwei Wochen ablaufen und welche Fehler sich später rächen.',
        date: '2026-12-13',
        updated: '2026-12-13',
        image: grassImg,
        story: [
            'Rollrasen verspricht einen fertigen grünen Garten ohne monatelanges Warten. Der Eindruck täuscht ein wenig: Die Rasensode ist nur so gut wie der Untergrund darunter, und in den ersten Wochen entscheidet sich, ob sie anwächst oder vertrocknet.',
            'Wer die Vorbereitung ernst nimmt, hat gute Chancen auf eine dichte Fläche. Wer direkt auf verdichteten, unebenen Boden verlegt und erst danach an das Wässern denkt, wird die Probleme später mühsam ausbessern müssen.',
            'Dieser Ablauf beschreibt die Schritte vom Aufmaß bis zum ersten Schnitt. Er gilt für Gärten in der Rheinebene genauso wie für Hanglagen am Rand des Schwarzwalds, wobei Gefälle und Boden dort mehr Aufmerksamkeit verlangen.'
        ],
        sections: [
            {
                heading: 'Wann Rollrasen verlegt wird',
                paragraphs: [
                    'Die beste Zeit liegt im Frühjahr von April bis Mai und im Frühherbst von September bis Oktober. In diesen Phasen ist der Boden warm genug, die Verdunstung hält sich in Grenzen und der Rasen kann schnell durchwurzeln. Bei großer Sommerhitze muss deutlich mehr gewässert werden.',
                    'Nicht verlegt wird bei gefrorenem Boden, bei geschlossener Schneedecke oder wenn starke Hitze und Trockenheit vorhergesagt sind. Auch nach starkem Regen sollte gewartet werden, bis der Boden nicht mehr verschlämmt. Ein nasser, verdichteter Untergrund ist für die Wurzeln schlechter als ein paar Tage Verzögerung.'
                ]
            },
            {
                heading: 'Der Untergrund entscheidet',
                paragraphs: [
                    'Rollrasen braucht einen durchwurzelbaren Oberboden, der Wasser aufnimmt und trotzdem nicht staunass bleibt. In vielen Gärten reicht der vorhandene Boden nicht aus, weil er beim Bau verdichtet oder mit Bauschutt vermischt wurde. Dann wird Oberboden ergänzt und eingearbeitet.',
                    'Als Faustregel sollten mindestens zehn bis fünfzehn Zentimeter guter Oberboden verfügbar sein. Verdichtungen werden vorher aufgebrochen, Steine und Unkrautwurzeln entfernt. Wer diese Arbeiten überspringt, verlegt den Rasen auf eine wasserundurchlässige Schicht und wundert sich später über braune Stellen.'
                ]
            },
            {
                heading: 'Boden vorbereiten und planieren',
                paragraphs: [
                    'Nach dem Lockern wird die Fläche planiert. Ein leichtes Gefälle von ein bis zwei Prozent vom Haus weg sorgt dafür, dass Regenwasser abläuft und sich nicht vor der Terrasse sammelt. Auf keinen Fall darf das Gefälle zum Gebäude zeigen.',
                    'Anschließend wird die Fläche leicht verdichtet, ohne sie erneut zu verschließen. Ein Rechen oder eine Rasenwalze hilft, Unebenheiten zu finden. Wer vor dem Verlegen kniet und die Fläche aus der Nähe prüft, entdeckt Mulden und Kanten, die aus der Entfernung unsichtbar bleiben.'
                ]
            },
            {
                heading: 'Rollrasen verlegen: Schritt für Schritt',
                bullets: [
                    'Rasen zeitnah nach der Lieferung verlegen, damit die Soden nicht in der Sonne austrocknen.',
                    'Mit einer geraden Kante beginnen und die Bahnen versetzt anordnen, damit die Stöße nicht durchgehend verlaufen.',
                    'Stöße eng aneinanderlegen, ohne die Soden zu überlappen oder zu dehnen.',
                    'Die Fläche mit einer Walze oder einem Brett andrücken, damit die Wurzeln Bodenkontakt bekommen.',
                    'An Kanten und Ecken passend zuschneiden und die Soden nicht über Wege oder Beete hinausragen lassen.'
                ],
                image: {
                    src: '/images/rollrasen-aufbau.svg',
                    alt: 'Querschnitt einer Rollrasenfläche: Sode auf Oberboden über gewachsenem Unterboden',
                    caption: 'Der Aufbau entscheidet: Die Sode braucht ausreichend durchwurzelbaren Oberboden und einen tragfähigen Untergrund.'
                }
            },
            {
                heading: 'Wässern: die kritischen zwei Wochen',
                paragraphs: [
                    'Direkt nach dem Verlegen wird durchdringend gewässert. In den ersten Tagen darf der Boden nicht austrocknen; je nach Wetter sind mehrere Wassergaben am Tag nötig. Sprühen allein reicht nicht, das Wasser muss bis an die Wurzeln kommen.',
                    'Nach etwa einer Woche wird die Bewässerung seltener, aber weiterhin durchdringend. So bilden die Wurzeln Tiefgang und der Rasen wird unabhängiger von der Oberflächenfeuchte. Eine Faustregel: Lieber weniger oft, dafür richtig, statt täglich nur ein paar Minuten.'
                ]
            },
            {
                heading: 'Erster Schnitt und Pflege',
                paragraphs: [
                    'Der erste Schnitt erfolgt, wenn der Rasen gut angewachsen ist und etwa sieben bis acht Zentimeter hoch steht. Geschnitten wird auf fünf bis sechs Zentimeter, und zwar nicht mehr als ein Drittel der Halmlänge auf einmal. Ein zu früher, zu tiefer Schnitt schwächt die jungen Wurzeln.',
                    'Gedüngt wird erst, wenn der Rasen sicher angewachsen ist. Danach richtet sich die Pflege nach Jahreszeit und Witterung: im Frühjahr und Sommer regelmäßig mähen, im Herbst Laub entfernen und die letzte Mahd nicht zu kurz ausfallen lassen. Mehr zum Jahresablauf steht im Ratgeber [Gartenpflege im Jahresverlauf](/blog/gartenpflege-landschaftsbau-jahresplan/).'
                ]
            },
            {
                heading: 'Häufige Fehler, die sich später rächen',
                paragraphs: [
                    'Zu wenig Vorbereitung, zu wenig Wasser und zu frühes Betreten sind die drei häufigsten Ursachen für schlechte Ergebnisse. Auch das Verlegen auf einer zu dünnen Bodenschicht führt dazu, dass der Rasen im Sommer schnell austrocknet. Und wer die Ränder nicht sauber anschneidet, bekommt ungleichmäßige Kanten, die sich später nur schwer korrigieren lassen.',
                    'Wenn Sie die Arbeiten nicht selbst übernehmen wollen: [Rollrasen verlegen in Kuppenheim](/rollrasen-kuppenheim/) und [Rasenpflege in Rastatt](/rasenpflege-rastatt/) gehören zu den Leistungen des Betriebs. Für die laufende Pflege lohnt ein Blick auf den [Rasen- und Gartenpflege-Service](/rasenpflege-kuppenheim/).'
                ]
            }
        ],
        tips: [
            { title: 'Soden nicht lagern', description: 'Rollrasen ist lebendiges Material. Je länger die Soden gestapelt liegen, desto größer das Risiko von Hitze- und Faulschäden. Verlegen Sie am Liefertag.' },
            { title: 'Bodenkontakt ist alles', description: 'Die Wurzeln müssen den Boden berühren. Andrücken und walzen ist wichtiger als ein besonders schneller Verlegeablauf.' },
            { title: 'Nicht zu tief mähen', description: 'Beim ersten Schnitt nur die Spitzen nehmen. Ein Rasen, der zu früh kurz geschnitten wird, investiert Energie in neue Halme statt in Wurzeln.' }
        ],
        qa: [
            { question: 'Wie lange dauert es, bis Rollrasen angewachsen ist?', answer: 'In der Regel zwei bis drei Wochen, abhängig von Witterung, Boden und Bewässerung. In dieser Zeit sollte der Rasen möglichst wenig betreten werden.' },
            { question: 'Kann ich Rollrasen im Sommer verlegen?', answer: 'Ja, aber nur mit hohem Wasseraufwand und möglichst nicht bei extremer Hitze. Frühjahr und Frühherbst sind deutlich verlässlicher.' },
            { question: 'Wie oft muss neuer Rollrasen gewässert werden?', answer: 'In den ersten Tagen mehrmals täglich, danach seltener und dafür durchdringend. Entscheidend ist, dass der Boden unter den Soden nicht austrocknet.' },
            { question: 'Wann darf ich den Rasen zum ersten Mal betreten?', answer: 'Nach etwa zwei Wochen vorsichtig, wenn er gut angewachsen ist. Schwere Belastung und regelmäßiges Betreten möglichst erst nach dem ersten Schnitt.' }
        ],
        related: ['gartenpflege-landschaftsbau-jahresplan', 'zaun-planen-checkliste-grundstueck', 'hecke-schneiden-zeitpunkt-technik']
    }
];
