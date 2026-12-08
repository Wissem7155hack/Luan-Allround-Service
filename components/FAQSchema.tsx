import React from 'react';
import { Helmet } from 'react-helmet-async';

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSchemaProps {
    faqs?: FAQItem[];
}

/**
 * Adds FAQPage structured data. Only use on pages where the same questions
 * and answers are visible to users. No prices, no invented reviews.
 */
export const FAQSchema: React.FC<FAQSchemaProps> = ({ faqs }) => {
    const defaultFAQs: FAQItem[] = [
        {
            question: 'Welche Leistungen bietet Luan Allround Service in Kuppenheim?',
            answer: 'Luan Allround Service übernimmt Zaunbau, Pflasterarbeiten, Terrassenbau, Gartenpflege, Rasenpflege, Heckenschnitt, Rollrasenverlegung und Baumpflege in Kuppenheim, Rastatt und der umliegenden Region.'
        },
        {
            question: 'Wie läuft eine Anfrage bei Luan Allround Service ab?',
            answer: 'Nach Ihrer Anfrage per Telefon oder Kontaktformular klären wir das Projekt, den Standort und den gewünschten Leistungsumfang. Bei Bedarf folgt ein Vor-Ort-Termin zur Besichtigung und Abstimmung der Ausführung.'
        },
        {
            question: 'In welchem Gebiet ist Luan Allround Service tätig?',
            answer: 'Der Betrieb sitzt in Kuppenheim (PLZ 76456). Regelmäßige Einsätze erfolgen in Kuppenheim, Rastatt, Baden-Baden, Karlsruhe, Gaggenau, Bischweier, Waldbronn und Landau in der Pfalz.'
        },
        {
            question: 'Welche Zaunarten montiert Luan Allround Service?',
            answer: 'Montiert werden unter anderem Doppelstabmattenzäune in 6/5/6 und 8/6/8, Sichtschutzzäune aus Holz, WPC oder Aluminium, Gabionen sowie passende Flügel- und Schiebetore.'
        }
    ];

    const faqItems = faqs && faqs.length > 0 ? faqs : defaultFAQs;

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };

    return (
        <Helmet>
            <script type="application/ld+json" data-schema="faq">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

export default FAQSchema;
