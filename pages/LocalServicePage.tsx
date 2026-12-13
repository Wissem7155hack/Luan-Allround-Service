import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/SmartLink';
import SEOHead from '../components/SEOHead';
import { CheckCircle, Phone, MapPin, ArrowRight, HelpCircle } from 'lucide-react';
import { getServiceBySlug, services as allServices } from '../data/services';
import { getLocationBySlug, locations } from '../data/locations';

interface LocalServicePageProps {
    service?: string;
    city?: string;
}


const LocalServicePage: React.FC<LocalServicePageProps> = ({ service: propService, city: propCity }) => {
    const params = useParams();

    const { service, city } = useMemo(() => {
        if (propService && propCity) {
            return { service: propService, city: propCity };
        }

        if (params.slug) {
            const parts = params.slug.split('-');
            if (parts.length >= 2) {
                const city = parts.pop() as string;
                const service = parts.join('-');
                return { service, city };
            }
        }

        return { service: 'zaunbau', city: 'kuppenheim' };
    }, [propService, propCity, params.slug]);

    const serviceData = getServiceBySlug(service || '');
    const locationData = getLocationBySlug(city || '');

    const formatText = (text: string | undefined) => {
        if (!text) return '';
        return text
            .split(/[- ]/)
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedService = serviceData?.name || formatText(service);
    const formattedCity = locationData?.city || formatText(city);
    const citySlug = locationData?.slug || city || 'kuppenheim';
    const pageUrl = `https://luan-allround-service.de/${service}-${city}`;

    const title = `${formattedService} ${formattedCity} | Luan Allround Service`;
    const description = serviceData
        ? `${serviceData.description} in ${formattedCity}. Beratung und unverbindliches Angebot: 0176 47999118.`
        : `${formattedService} in ${formattedCity}: Luan Allround Service. Beratung und unverbindliches Angebot: 0176 47999118.`;

    const cityFaq = {
        question: `Arbeitet Luan Allround Service auch in ${formattedCity}?`,
        answer: `Ja. Der Betrieb sitzt in Kuppenheim und führt Aufträge in ${formattedCity}${locationData ? ` (${locationData.postalCode})` : ''} und der umliegenden Region aus. Für die Abstimmung ist ein Vor-Ort-Termin möglich.`
    };

    const faqs = serviceData ? [...serviceData.faqs, cityFaq] : [cityFaq];

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                '@id': `${pageUrl}#service`,
                serviceType: formattedService,
                name: `${formattedService} in ${formattedCity}`,
                description: serviceData?.longDescription || `${formattedService} in ${formattedCity}.`,
                provider: {
                    '@id': 'https://luan-allround-service.de/#business'
                },
                areaServed: {
                    '@type': 'City',
                    name: formattedCity,
                    postalCode: locationData?.postalCode
                },
                url: pageUrl
            },
            {
                '@type': 'FAQPage',
                '@id': `${pageUrl}#faq`,
                mainEntity: faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer
                    }
                }))
            }
        ]
    };

    const otherServices = allServices.map((item) => item.slug).filter((item) => item !== service);
    const otherCities = locations.filter((item) => item.slug !== citySlug);

    return (
        <>
            <SEOHead
                title={title}
                description={description}
                keywords={`${formattedService} ${formattedCity}, ${formattedService} ${locationData?.postalCode || ''}, Gartenbau ${formattedCity}, Luan Allround Service`}
                canonical={pageUrl}
                schema={serviceSchema}
            />

            <div className="pt-24 pb-16 min-h-screen bg-stone-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    {/* Breadcrumbs */}
                    <nav className="text-sm text-gray-500 mb-8" aria-label="Brotkrumen">
                        <Link to="/" className="hover:text-green-600">Startseite</Link>
                        <span className="mx-2">/</span>
                        <Link to="/leistungen" className="hover:text-green-600">Leistungen</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900 font-medium">{formattedService} {formattedCity}</span>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Left content */}
                        <div>
                            <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                                Regional &amp; fachgerecht
                            </span>
                            <h1 className="text-4xl md:text-5xl font-serif text-earth-900 mb-6 leading-tight">
                                {formattedService} in {formattedCity}
                            </h1>

                            <div className="prose prose-lg text-gray-700 mb-8 max-w-none">
                                <p className="mb-4 font-semibold text-xl text-earth-800">
                                    {formattedService} für private Grundstücke, Wohnanlagen und Gewerbeflächen
                                    in {formattedCity} und Umgebung.
                                </p>
                                <p className="mb-4">
                                    {serviceData?.longDescription ||
                                        `Luan Allround Service übernimmt ${formattedService} in ${formattedCity}. Der Leistungsumfang wird vorab abgestimmt, die Ausführung erfolgt nach den örtlichen Gegebenheiten.`}
                                </p>
                                <p className="mb-4">
                                    {locationData?.description}
                                </p>
                                <p>
                                    Für eine belastbare Planung besichtigen wir die Fläche vor Ort. Dabei
                                    klären wir Untergrund, Zugang, Entwässerung und die gewünschte Nutzung.
                                    Auf dieser Grundlage erhalten Sie ein unverbindliches Angebot mit den
                                    vorgesehenen Arbeiten.
                                </p>
                            </div>

                            {/* Service features */}
                            <ul className="space-y-4 mb-8">
                                {(serviceData?.features || [
                                    'Vor-Ort-Besichtigung',
                                    'Abgestimmte Ausführung',
                                    'Termingerechte Umsetzung',
                                    'Fachgerechte Materialwahl'
                                ]).slice(0, 7).map((item) => (
                                    <li key={item} className="flex items-start text-gray-700 font-medium">
                                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* 3D fence planner */}
                            {service === 'zaunbau' && (
                                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-3 my-4">
                                    <div>
                                        <h4 className="font-bold text-sm text-emerald-900">Zaun vorab online in 3D planen</h4>
                                        <p className="text-xs text-emerald-800">
                                            Grundriss zeichnen, Matten und Tore konfigurieren und unverbindlich anfragen.
                                        </p>
                                    </div>
                                    <Link
                                        to="/zaun-konfigurator"
                                        className="shrink-0 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition"
                                    >
                                        3D-Planer öffnen
                                    </Link>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/kontakt"
                                    className="bg-[#4a7c59] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide hover:bg-[#3d664a] transition-all text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                >
                                    <Phone className="w-5 h-5" />
                                    Angebot anfragen
                                </Link>
                                <a
                                    href="tel:+4917647999118"
                                    className="border-2 border-[#4a7c59] text-[#4a7c59] px-8 py-4 rounded-lg font-bold uppercase tracking-wide hover:bg-[#4a7c59] hover:text-white transition-all text-center"
                                >
                                    0176 47999118
                                </a>
                            </div>
                        </div>

                        {/* Right sidebar */}
                        <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
                            <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-6">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-700">
                                    <MapPin className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">Einsatzgebiet {formattedCity}</h2>
                                    <p className="text-gray-500">
                                        {locationData?.postalCode} · {locationData?.region}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-stone-50 p-6 rounded-xl mb-6">
                                <h3 className="font-bold text-gray-900 mb-3">Leistungsumfang</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {serviceData?.description ||
                                        `${formattedService} in ${formattedCity}.`}
                                </p>
                            </div>

                            {locationData?.services && locationData.services.length > 0 && (
                                <div className="border-t border-gray-100 pt-6">
                                    <h3 className="font-bold text-gray-900 mb-3">Leistungen in {formattedCity}</h3>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        {locationData.services.map((item) => (
                                            <li key={item} className="flex items-start">
                                                <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {locationData?.landmarks && locationData.landmarks.length > 0 && (
                                <div className="border-t border-gray-100 pt-6">
                                    <h3 className="font-bold text-gray-900 mb-3">Häufige Einsatzorte</h3>
                                    <ul className="space-y-2 text-sm text-gray-600">
                                        {locationData.landmarks.map((landmark) => (
                                            <li key={landmark} className="flex items-start">
                                                <MapPin className="w-4 h-4 text-gold-500 mr-2 mt-0.5 shrink-0" />
                                                {landmark}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="border-t border-gray-100 pt-6 mt-6">
                                <Link
                                    to="/kontakt"
                                    className="inline-flex items-center text-green-700 font-bold hover:underline text-sm"
                                >
                                    Jetzt Kontakt aufnehmen <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* FAQ */}
                    <div className="mt-20">
                        <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-8 text-center flex items-center justify-center gap-3">
                            <HelpCircle className="w-8 h-8 text-green-700" />
                            Häufig gestellte Fragen zu {formattedService} in {formattedCity}
                        </h2>
                        <div className="max-w-3xl mx-auto space-y-6">
                            {faqs.map((faq) => (
                                <div key={faq.question} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                                    <h3 className="font-bold text-lg text-gray-900 mb-3">{faq.question}</h3>
                                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Internal links */}
                    <div className="mt-20 border-t border-stone-200 pt-12">
                        <h2 className="text-2xl md:text-3xl font-serif text-earth-900 mb-6">
                            Weitere Leistungen in {formattedCity}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                            {otherServices.map((item) => {
                                const data = getServiceBySlug(item);
                                return (
                                    <Link
                                        key={item}
                                        to={`/${item}-${citySlug}`}
                                        className="flex items-center justify-between p-4 bg-white border border-stone-200 hover:border-gold-500 hover:text-gold-600 transition-colors font-bold text-earth-900"
                                    >
                                        {data?.name || item} {formattedCity}
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                );
                            })}
                        </div>

                        <h2 className="text-2xl md:text-3xl font-serif text-earth-900 mb-6">
                            {formattedService} in der Nähe
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {otherCities.map((item) => (
                                <Link
                                    key={item.slug}
                                    to={`/${service}-${item.slug}`}
                                    className="px-4 py-2 border border-stone-300 hover:border-gold-500 text-earth-900 hover:text-gold-600 transition-colors"
                                >
                                    {formattedService} {item.city}
                                </Link>
                            ))}
                            <Link
                                to={`/standorte/${citySlug}`}
                                className="px-4 py-2 bg-earth-900 text-white hover:bg-gold-500 hover:text-earth-900 transition-colors font-bold"
                            >
                                Standort {formattedCity}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LocalServicePage;
