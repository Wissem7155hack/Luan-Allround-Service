import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import SEOHead from './SEOHead';
import { locations } from '../data/locations';

interface LocationData {
    city: string;
    slug: string;
    postalCode: string;
    region: string;
    description: string;
    landmarks: string[];
    services: string[];
    latitude?: number;
    longitude?: number;
    mapUrl: string;
}

interface LocationPageProps {
    location: LocationData;
}

const coreServices = [
    { slug: 'zaunbau', label: 'Zaunbau' },
    { slug: 'pflasterarbeiten', label: 'Pflasterarbeiten' },
    { slug: 'terrassenbau', label: 'Terrassenbau' },
    { slug: 'gartenpflege', label: 'Gartenpflege' }
];

const LocationPage: React.FC<LocationPageProps> = ({ location }) => {
    const citySlug = location.slug || location.city.toLowerCase().replace(/\s+/g, '-');
    const pageUrl = `https://luan-allround-service.de/standorte/${citySlug}`;

    const locationSchema = {
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'LandscapingBusiness'],
        '@id': `${pageUrl}#localbusiness`,
        name: `Luan Allround Service – Gartenbau ${location.city}`,
        description: `Garten- und Landschaftsbau in ${location.city}: Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege.`,
        image: 'https://luan-allround-service.de/images/logo_resized.png',
        telephone: '+4917647999118',
        email: 'luanallroundservice@gmail.com',
        url: pageUrl,
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Friedrichstraße 100',
            addressLocality: 'Kuppenheim',
            postalCode: '76456',
            addressRegion: 'Baden-Württemberg',
            addressCountry: 'DE'
        },
        geo: location.latitude && location.longitude ? {
            '@type': 'GeoCoordinates',
            latitude: location.latitude,
            longitude: location.longitude
        } : undefined,
        areaServed: {
            '@type': 'City',
            name: location.city,
            postalCode: location.postalCode
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
                opens: '07:30',
                closes: '18:00'
            },
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: 'Friday',
                opens: '07:30',
                closes: '13:00'
            },
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: 'Saturday',
                opens: '08:00',
                closes: '12:00'
            }
        ],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Garten- und Landschaftsbau in ${location.city}`,
            itemListElement: location.services.slice(0, 6).map((service) => ({
                '@type': 'Service',
                name: service,
                areaServed: location.city
            }))
        },
        parentOrganization: {
            '@id': 'https://luan-allround-service.de/#business'
        }
    };

    const nearby = locations.filter((item) => item.slug !== location.slug).slice(0, 3);

    return (
        <div className="min-h-screen bg-stone-50">
            <SEOHead
                title={`Zaunbau & Gartenbau ${location.city} | Luan Allround Service`}
                description={`Zaunbau, Pflasterarbeiten, Terrassenbau und Gartenpflege in ${location.city} (${location.postalCode}). Persönliche Beratung und unverbindliches Angebot: 0176 47999118.`}
                keywords={`Zaunbau ${location.city}, Gartenbau ${location.city}, Doppelstabmattenzaun ${location.city}, Gartenpflege ${location.city}, Pflasterarbeiten ${location.city}, Terrassenbau ${location.city}`}
                canonical={pageUrl}
                schema={locationSchema}
            />

            {/* Hero */}
            <section className="relative py-20 md:py-28 bg-earth-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10" aria-hidden="true">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                        }}
                    ></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <MapPin className="w-6 h-6 text-gold-500" />
                            <span className="text-gold-500 font-bold tracking-[0.3em] uppercase text-sm">
                                Gartenbau-Partner in {location.region}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6">
                            Zaunbau &amp; Gartenbau in{' '}
                            <span className="text-gold-400 italic">{location.city}</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            {location.description}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                            <a
                                href="tel:+4917647999118"
                                className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold uppercase tracking-wider transition-all shadow-xl hover:-translate-y-1"
                            >
                                <Phone className="mr-2 h-5 w-5" />
                                Jetzt anrufen
                            </a>
                            <Link
                                to="/kontakt"
                                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-earth-900 text-white font-bold uppercase tracking-wider transition-all"
                            >
                                Beratung anfragen
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-gold-500 font-bold tracking-[0.2em] text-xs uppercase mb-3 block">
                            Leistungen
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-earth-900">
                            Garten- und Landschaftsbau in {location.city}
                        </h2>
                        <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                            Wir übernehmen die Planung und Ausführung von Außenanlagen für private Grundstücke,
                            Wohnanlagen und Gewerbeflächen. Der Leistungsumfang wird vorab vor Ort abgestimmt.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {location.services.map((service) => (
                            <div
                                key={service}
                                className="p-6 bg-stone-50 hover:bg-earth-900 group transition-all duration-300 border-b-4 border-transparent hover:border-gold-500"
                            >
                                <CheckCircle className="w-8 h-8 text-gold-500 mb-4" />
                                <h3 className="text-lg font-serif text-earth-900 group-hover:text-white transition-colors">
                                    {service}
                                </h3>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            to="/leistungen"
                            className="inline-flex items-center text-gold-500 hover:text-earth-900 font-bold uppercase tracking-wider transition-colors border-b-2 border-gold-500 pb-1"
                        >
                            Alle Leistungen ansehen
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Local information */}
            <section className="py-16 md:py-24 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <div>
                            <span className="text-gold-500 font-bold tracking-[0.2em] text-xs uppercase mb-3 block">
                                Einsatzgebiet
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-6">
                                Ihr Ansprechpartner für {location.city}
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                Unser Betrieb sitzt in Kuppenheim und arbeitet regelmäßig in {location.city}
                                {' '}({location.postalCode}) und der umliegenden Region. Für eine Anfrage
                                besichtigen wir die Fläche vor Ort, klären Untergrund, Zugang und gewünschte
                                Nutzung und stimmen daraus die Ausführung ab.
                            </p>

                            {location.landmarks.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="text-xl font-serif text-earth-900 mb-4">
                                        Häufige Einsatzorte:
                                    </h3>
                                    <ul className="space-y-2">
                                        {location.landmarks.map((landmark) => (
                                            <li key={landmark} className="flex items-start">
                                                <MapPin className="w-5 h-5 text-gold-500 mr-2 mt-1 shrink-0" />
                                                <span className="text-gray-700">{landmark}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="flex items-start gap-4 p-6 bg-earth-900 text-white">
                                <Clock className="w-8 h-8 text-gold-500 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-lg mb-2">Erreichbarkeit</h4>
                                    <p className="text-gray-300">
                                        Mo–Do: 07:30–18:00 Uhr<br />
                                        Fr: 07:30–13:00 Uhr<br />
                                        Sa: 08:00–12:00 Uhr
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="rounded-lg overflow-hidden shadow-2xl">
                                <iframe
                                    src={location.mapUrl}
                                    width="100%"
                                    height="450"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="w-full h-full"
                                    title={`Karte von ${location.city} – Einsatzgebiet von Luan Allround Service`}
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Internal links */}
            <section className="py-16 md:py-20 bg-white border-t border-stone-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl md:text-3xl font-serif text-earth-900 mb-6">
                        Weitere Leistungen in {location.city}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                        {coreServices.map((service) => (
                            <Link
                                key={service.slug}
                                to={`/${service.slug}-${citySlug}`}
                                className="flex items-center justify-between p-4 bg-stone-50 hover:bg-gold-500 hover:text-white transition-colors font-bold text-earth-900"
                            >
                                {service.label} {location.city}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-serif text-earth-900 mb-6">
                        Auch in der Nähe tätig
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {nearby.map((item) => (
                            <Link
                                key={item.slug}
                                to={`/standorte/${item.slug}`}
                                className="px-4 py-2 border border-stone-300 hover:border-gold-500 text-earth-900 hover:text-gold-600 transition-colors"
                            >
                                {item.city}
                            </Link>
                        ))}
                        <Link
                            to="/standorte"
                            className="px-4 py-2 bg-earth-900 text-white hover:bg-gold-500 hover:text-earth-900 transition-colors font-bold"
                        >
                            Alle Einsatzgebiete
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 md:py-24 bg-earth-900 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-5xl font-serif mb-6">
                        Projekt in {location.city} besprechen?
                    </h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Rufen Sie an oder senden Sie eine Anfrage. Wir klären die nächsten Schritte
                        und vereinbaren bei Bedarf einen Vor-Ort-Termin.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:+4917647999118"
                            className="inline-flex items-center justify-center px-10 py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold uppercase tracking-wider transition-all shadow-xl hover:-translate-y-1"
                        >
                            <Phone className="mr-2 h-5 w-5" />
                            +49 176 47999118
                        </a>
                        <Link
                            to="/kontakt"
                            className="inline-flex items-center justify-center px-10 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-earth-900 text-white font-bold uppercase tracking-wider transition-all"
                        >
                            Kontaktformular
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LocationPage;
