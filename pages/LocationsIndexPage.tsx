import React from 'react';
import { Link } from '../components/SmartLink';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { locations } from '../data/locations';

const serviceLinks = [
    { slug: 'zaunbau', label: 'Zaunbau' },
    { slug: 'pflasterarbeiten', label: 'Pflasterarbeiten' },
    { slug: 'terrassenbau', label: 'Terrassenbau' },
    { slug: 'gartenpflege', label: 'Gartenpflege' },
    { slug: 'rasenpflege', label: 'Rasenpflege' },
    { slug: 'heckenschnitt', label: 'Heckenschnitt' },
    { slug: 'sichtschutz', label: 'Sichtschutz' },
    { slug: 'gabionen', label: 'Gabionen' },
    { slug: 'rollrasen', label: 'Rollrasen' },
    { slug: 'baumpflege', label: 'Baumpflege' }
];

const LocationsIndexPage = () => {
    const pageUrl = 'https://luan-allround-service.de/standorte';

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${pageUrl}#page`,
                name: 'Einsatzgebiete von Luan Allround Service',
                description: 'Garten- und Landschaftsbau in Kuppenheim, Rastatt, Baden-Baden, Karlsruhe, Gaggenau, Bischweier, Waldbronn und Landau in der Pfalz.',
                url: pageUrl,
                inLanguage: 'de-DE',
                isPartOf: { '@id': 'https://luan-allround-service.de/#website' }
            },
            {
                '@type': 'ItemList',
                '@id': `${pageUrl}#locations`,
                numberOfItems: locations.length,
                itemListElement: locations.map((location, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: location.city,
                    url: `https://luan-allround-service.de/standorte/${location.slug}`
                }))
            }
        ]
    };

    return (
        <>
            <SEOHead
                title="Einsatzgebiete: Gartenbau in Kuppenheim, Rastatt & Region"
                description="Luan Allround Service ist in Kuppenheim, Rastatt, Baden-Baden, Karlsruhe, Gaggenau, Bischweier, Waldbronn und Landau tätig. Zaunbau, Pflasterarbeiten und Gartenpflege."
                canonical={pageUrl}
                schema={schema}
            />

            <section className="pt-28 pb-16 md:pb-24 bg-earth-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <MapPin className="w-6 h-6 text-gold-500" />
                        <span className="text-gold-500 font-bold tracking-[0.3em] uppercase text-sm">
                            Regional im Einsatz
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-serif mb-6">
                        Einsatzgebiete von Luan Allround Service
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Unser Betrieb sitzt in Kuppenheim. Von dort aus führen wir Zaunbau,
                        Pflasterarbeiten, Terrassenbau und Gartenpflege in der Region aus.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-4 text-center">
                        Städte und Gemeinden
                    </h2>
                    <p className="text-gray-600 max-w-3xl mx-auto text-center mb-12">
                        Wählen Sie einen Standort für Leistungen, Einsatzorte und Kontaktinformationen.
                        Bei Projekten außerhalb dieser Orte sprechen Sie uns gerne auf die Möglichkeit
                        einer Anfahrt im Umkreis von bis zu ca. 150 km um Kuppenheim an.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {locations.map((location) => (
                            <Link
                                key={location.slug}
                                to={`/standorte/${location.slug}`}
                                className="group p-6 bg-stone-50 border border-stone-200 hover:border-gold-500 transition-colors"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-serif text-earth-900 group-hover:text-gold-600">
                                        {location.city}
                                    </h3>
                                    <ArrowRight className="w-4 h-4 text-gold-500" />
                                </div>
                                <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                                    {location.postalCode} · {location.region}
                                </p>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {location.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-6 text-center">
                        Leistungen in der Region
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {serviceLinks.map((service) => (
                            <Link
                                key={service.slug}
                                to={`/${service.slug}-kuppenheim`}
                                className="flex items-center justify-between p-4 bg-white border border-stone-200 hover:border-gold-500 hover:text-gold-600 transition-colors font-bold text-earth-900"
                            >
                                {service.label}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-earth-900 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif mb-6">Kontakt</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-10">
                        <div className="bg-white/5 p-6">
                            <MapPin className="w-6 h-6 text-gold-500 mb-3" />
                            <h3 className="font-bold mb-2">Adresse</h3>
                            <p className="text-gray-300 text-sm">
                                Friedrichstraße 100<br />76456 Kuppenheim
                            </p>
                        </div>
                        <div className="bg-white/5 p-6">
                            <Phone className="w-6 h-6 text-gold-500 mb-3" />
                            <h3 className="font-bold mb-2">Telefon</h3>
                            <a href="tel:+4917647999118" className="text-gray-300 text-sm hover:text-gold-500">
                                +49 176 47999118
                            </a>
                        </div>
                        <div className="bg-white/5 p-6">
                            <Clock className="w-6 h-6 text-gold-500 mb-3" />
                            <h3 className="font-bold mb-2">Erreichbarkeit</h3>
                            <p className="text-gray-300 text-sm">
                                Mo–Do: 07:30–18:00<br />Fr: 07:30–13:00<br />Sa: 08:00–12:00
                            </p>
                        </div>
                    </div>
                    <Link
                        to="/kontakt"
                        className="inline-flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold uppercase tracking-wider transition-all"
                    >
                        Anfrage senden
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </section>
        </>
    );
};

export default LocationsIndexPage;
