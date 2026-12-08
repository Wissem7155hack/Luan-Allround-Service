const fs = require('fs');
const file = 'App.tsx';
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);

function removeLineContaining(text) {
  const before = lines.length;
  lines = lines.filter((line) => !line.includes(text));
  console.log(`removed lines containing "${text}": ${before - lines.length}`);
}

function removeBlock(startMarker) {
  const start = lines.findIndex((line) => line.startsWith(startMarker));
  if (start < 0) throw new Error(`start not found: ${startMarker}`);
  let end = start + 1;
  while (end < lines.length && lines[end].trim() !== '};') end += 1;
  if (end >= lines.length) throw new Error(`end not found: ${startMarker}`);
  lines.splice(start, end - start + 1);
  console.log(`removed block ${startMarker}: ${start + 1}-${end + 1}`);
}

removeBlock('const homePageSchema = {');
removeBlock('const servicesPageSchema = {');
removeLineContaining('SchemaMarkup type="LocalBusiness"');
removeLineContaining('SchemaMarkup type="Service"');
removeLineContaining("import SchemaMarkup from './components/SchemaMarkup';");

const servicesPageSchema = `const servicesPageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Garten- und Landschaftsbau",
  "name": "Garten- und Landschaftsbau in Kuppenheim und Umgebung",
  "provider": {
    "@id": "https://luan-allround-service.de/#business"
  },
  "areaServed": [
    { "@type": "City", "name": "Kuppenheim" },
    { "@type": "City", "name": "Rastatt" },
    { "@type": "City", "name": "Baden-Baden" },
    { "@type": "City", "name": "Karlsruhe" },
    { "@type": "City", "name": "Gaggenau" },
    { "@type": "City", "name": "Bischweier" },
    { "@type": "City", "name": "Waldbronn" },
    { "@type": "City", "name": "Landau in der Pfalz" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Leistungen",
    "itemListElement": [
      { "@type": "Service", "name": "Zaunbau und Doppelstabmattenzäune" },
      { "@type": "Service", "name": "Pflasterarbeiten" },
      { "@type": "Service", "name": "Terrassenbau" },
      { "@type": "Service", "name": "Gartenpflege und Rasenpflege" },
      { "@type": "Service", "name": "Sichtschutz und Gabionen" },
      { "@type": "Service", "name": "Heckenschnitt und Baumpflege" }
    ]
  }
};`;

const servicesIndex = lines.findIndex((line) => line.startsWith('const ServicesPage ='));
if (servicesIndex < 0) throw new Error('ServicesPage not found');
lines.splice(servicesIndex, 0, servicesPageSchema, '');

let content = lines.join('\n');

content = content.replace(
  'title="Garten- & Landschaftsbau in Kuppenheim | Zaunbau Rastatt | Luan Allround Service"',
  'title="Garten- & Landschaftsbau Kuppenheim | Luan Allround Service"'
);
content = content.replace(
  'description="Ihr Experte für Garten- & Landschaftsbau in Kuppenheim, Zaunbau in Rastatt & 3D-Zaunplaner. Kostenloses Vor-Ort-Aufmaß & Festpreise: 0176 47999118."',
  'description="Garten- und Landschaftsbau, Zaunbau, Pflasterarbeiten und Terrassenbau in Kuppenheim, Rastatt und Umgebung. Kostenlose Beratung: 0176 47999118."'
);
content = content.replace(
  'title="Unsere Leistungen – Zaunbau, Gartenpflege & Reinigung in Kuppenheim | Luan Allround Service"',
  'title="Leistungen: Zaunbau, Pflasterarbeiten & Gartenpflege | Luan Allround Service"'
);
content = content.replace(
  'description="Professionelle Garten- und Landschaftsbau Dienstleistungen in Kuppenheim und im Umkreis von 150 km: ✓ Zaunmontage ✓ Rasenpflege ✓ Heckenschnitt ✓ Terrassenreinigung ✓ Pflasterarbeiten. Faire Preise, schnelle Umsetzung. Jetzt anfragen!"',
  'description="Zaunbau, Pflasterarbeiten, Terrassenbau, Gartenpflege und Rasenpflege in Kuppenheim, Rastatt und Umgebung. Kostenlose Beratung: 0176 47999118."'
);
content = content.replace(
  'title="Projekte & Referenzen – Garten- & Zaunbau in Kuppenheim | Luan Allround Service"',
  'title="Projekte & Referenzen | Luan Allround Service Kuppenheim"'
);
content = content.replace(
  'description="Entdecken Sie unsere erfolgreich abgeschlossenen Gartenbau-Projekte in Kuppenheim, Rastatt, Baden-Baden und im Umkreis von 150 km. ✓ Vorher-Nachher-Vergleiche ✓ Zaunbau ✓ Gartenanlagen ✓ Pflasterarbeiten. Überzeugen Sie sich von unserer Qualität!"',
  'description="Einblicke in Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege von Luan Allround Service in Kuppenheim und Umgebung."'
);
content = content.replace(
  'title="Über Uns – Ihr Landschaftsgärtner in Kuppenheim | Memedali Limani | Luan Allround Service"',
  'title="Über uns: Luan Allround Service in Kuppenheim | Memedali Limani"'
);
content = content.replace(
  'description="Erfahren Sie mehr über Luan Allround Service. Ihr zuverlässiger Partner für Gartenbau in Kuppenheim und 150 km Umkreis mit über 5 Jahren Erfahrung, 100+ realisierten Projekten und 100% Kundenzufriedenheit. Professionell, pünktlich, fair."',
  'description="Luan Allround Service: Garten- und Landschaftsbau in Kuppenheim. Inhaber Memedali Limani. Einsatzgebiet Kuppenheim, Rastatt, Baden-Baden, Karlsruhe und Umgebung."'
);
content = content.replace(
  'Als Ihr lokaler Landschaftsgärtner für den Raum Kuppenheim, Rastatt, Baden-Baden, Karlsruhe und im gesamten Umkreis von 150 km bringe ich Erfahrung, Zuverlässigkeit und ein Auge fürs Detail in jedes Projekt. Ob Gartenpflege, professioneller Zaunbau oder gründliche Reinigungsarbeiten – mein Ziel ist es, Ihre Außenbereiche in gepflegte und funktionale Wohlfühlte zu verwandeln.',
  'Als Ihr lokaler Landschaftsgärtner für den Raum Kuppenheim, Rastatt, Baden-Baden, Karlsruhe und die umliegenden Gemeinden bringe ich Erfahrung, Zuverlässigkeit und ein Auge fürs Detail in jedes Projekt. Ob Gartenpflege, Zaunbau oder Reinigungsarbeiten – mein Ziel ist es, Ihre Außenbereiche in gepflegte und funktionale Wohlfühlorte zu verwandeln.'
);
content = content.replace(
  '<SchemaMarkup type="Service" data={{...servicesPageSchema, "@type": undefined, "@context": undefined}} />',
  ''
);
// Add schema prop to ServicesPage SEOHead
content = content.replace(
  'keywords="Zaunbau Kuppenheim, Gartenpflege Kuppenheim, Rasenmähen Rastatt, Heckenschnitt Baden-Baden, Terrassenreinigung Karlsruhe, Pflasterarbeiten Kuppenheim, Hochdruckreinigung, Gartenbau Dienstleistungen"\n    />',
  'keywords="Zaunbau Kuppenheim, Gartenpflege Kuppenheim, Rasenmähen Rastatt, Heckenschnitt Baden-Baden, Terrassenreinigung Karlsruhe, Pflasterarbeiten Kuppenheim, Hochdruckreinigung, Gartenbau Dienstleistungen"\n      schema={servicesPageSchema}\n    />'
);

fs.writeFileSync(file, content.split(/\r?\n/).join('\n'));
console.log('App.tsx patched');
