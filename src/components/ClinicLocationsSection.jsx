import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowRight, Navigation } from 'lucide-react';
import { CLINICS } from '@/seo/constants';

const MAP_EMBEDS = {
  delhi:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0926834164893!2d77.2177309!3d28.567087799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2425cf9a9ad%3A0xe51db686539e08fa!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  kolkata:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2443026367375!2d88.3653155!3d22.5137592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a16eb88383%3A0xc48deee3839217e1!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  panchkula:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.737482813589!2d76.8584877!3d30.697669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f935fcd91c13d%3A0xeabff19fe99bbdbf!2sSector%2011%2C%20Panchkula%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
};

const CLINIC_ORDER = ['delhi', 'kolkata', 'panchkula'];

function getClinicKeysForPath(pathname = '') {
  const p = String(pathname).toLowerCase();
  if (/(?:^|[/-])panchkula(?:[/-]|$)/.test(p)) return ['panchkula'];
  if (/(?:^|[/-])kolkata(?:[/-]|$)/.test(p)) return ['kolkata'];
  if (/(?:^|[/-])delhi(?:[/-]|$)/.test(p)) return ['delhi'];
  return CLINIC_ORDER;
}

function formatHours(hours) {
  if (!hours?.opens || !hours?.closes) return 'Open daily';
  const fmt = (t) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${String(m).padStart(2, '0')} ${ampm}`;
  };
  return `${fmt(hours.opens)} – ${fmt(hours.closes)}`;
}

function buildClinicSchema(clinic) {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: clinic.streetAddress,
    addressLocality: clinic.addressLocality,
    addressRegion: clinic.addressRegion,
    postalCode: clinic.postalCode,
    addressCountry: clinic.country || 'IN',
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: clinic.name,
    url: `https://optmhealthcare.com/${clinic.pageSlug}`,
    telephone: clinic.phone,
    email: clinic.email,
    address,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinic.geo?.latitude,
      longitude: clinic.geo?.longitude,
    },
    hasMap: clinic.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: clinic.hours?.opens,
        closes: clinic.hours?.closes,
      },
    ],
    areaServed: (clinic.areaServed || []).slice(0, 12).map((name) => ({
      '@type': 'City',
      name,
    })),
  };
}

export default function ClinicLocationsSection() {
  const location = useLocation();
  const clinicKeys = useMemo(() => getClinicKeysForPath(location.pathname), [location.pathname]);
  const clinics = clinicKeys.map((key) => CLINICS[key]).filter(Boolean);
  const single = clinics.length === 1;

  const schemaData = useMemo(
    () => clinics.map(buildClinicSchema),
    [clinics]
  );

  return (
    <section
      className="bg-slate-50 border-t border-slate-200"
      aria-labelledby="clinic-locations-heading"
    >
      {schemaData.map((schema, i) => (
        <script
          key={schema.url || i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-emerald-700 mb-3">
            Visit OPTM Healthcare
          </p>
          <h2
            id="clinic-locations-heading"
            className="text-3xl sm:text-4xl font-bold text-slate-900"
          >
            {single ? `${clinics[0].shortName} Clinic` : 'Our Clinic Locations'}
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            {single
              ? `Visit our ${clinics[0].shortName} clinic for non-surgical pain treatment, AI biomarker diagnostics, and phyto-molecular therapy.`
              : 'Find the nearest OPTM clinic for non-surgical pain treatment, AI biomarker diagnostics, and phyto-molecular therapy.'}
          </p>
        </div>

        <div className={`grid grid-cols-1 ${single ? 'max-w-4xl mx-auto' : 'lg:grid-cols-3'} gap-6 lg:gap-8`}>
          {clinics.map((clinic) => {
            const key = clinic.key;
            const address = `${clinic.streetAddress}, ${clinic.addressLocality}, ${clinic.addressRegion} ${clinic.postalCode}`;
            return (
              <article
                key={key}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
              >
                <div className="p-6 pb-4 flex-1">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        <Link
                          to={`/${clinic.pageSlug}`}
                          className="hover:text-emerald-700 transition-colors"
                        >
                          {clinic.shortName}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {address}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <a
                      href={`tel:${clinic.phoneRaw}`}
                      className="flex items-center gap-2 text-slate-700 hover:text-emerald-700 transition-colors"
                    >
                      <Phone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>{clinic.phone}</span>
                    </a>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>{formatHours(clinic.hours)}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      to={`/${clinic.pageSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      View clinic
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={clinic.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700"
                    >
                      Directions
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-slate-100">
                  <iframe
                    title={`OPTM Healthcare ${clinic.shortName} map`}
                    src={MAP_EMBEDS[key]}
                    className={`w-full ${single ? 'h-72 sm:h-80' : 'h-52 sm:h-56'}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen=""
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
