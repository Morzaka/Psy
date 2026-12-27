import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import App from './App.tsx';
import {address, email, fullName, phone, portrait, services, socials} from './content.ts';

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

export const jsonLd = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `Психолог ${fullName}`,
    url: __SITE_URL__,
    image: `${__SITE_URL__}${portrait}`,
    telephone: phone.e164,
    email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: address.city,
      addressRegion: address.region,
      addressCountry: 'UA',
    },
    sameAs: socials.map((s) => s.href),
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {'@type': 'Service', name: s.title, description: s.desc},
      priceSpecification: {'@type': 'PriceSpecification', minPrice: s.priceFrom, priceCurrency: 'UAH'},
    })),
  }).replaceAll('<', '\\u003c');
