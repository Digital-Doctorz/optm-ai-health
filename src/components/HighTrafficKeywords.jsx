/**
 * High-traffic keyword targeting component
 * Adds invisible but SEO-optimized content for search engines
 */
export default function HighTrafficKeywords({ city = "Delhi" }) {
  // Top high-volume keywords for pain management in India
  const keywords = {
    Delhi: [
      "best pain management clinic in delhi",
      "knee pain treatment delhi",
      "chronic back pain doctor delhi",
      "avoid knee surgery delhi",
      "best arthritis doctor south extension",
      "sciatica treatment in delhi",
      "non surgical knee replacement delhi",
      "ai pain diagnosis india",
      "natural pain relief delhi",
      "physiotherapy for knee pain delhi",
      "frozen shoulder treatment delhi",
      "slipped disc treatment delhi",
      "osteoarthritis specialist delhi",
      "pain management doctor near me",
      "best orthopedic alternative delhi"
    ],
    Kolkata: [
      "best pain clinic kolkata",
      "knee pain specialist kolkata",
      "chronic pain treatment kolkata",
      "arthritis doctor gariahat",
      "back pain specialist kolkata",
      "avoid knee replacement surgery kolkata",
      "natural healing clinic kolkata",
      "ai biomarker testing kolkata",
      "physiotherapy clinic kolkata",
      "sciatica doctor kolkata",
      "frozen shoulder treatment kolkata",
      "sports injury clinic kolkata",
      "pain management near gariahat",
      "best joint pain doctor kolkata",
      "non surgical pain relief kolkata"
    ],
    Panchkula: [
      "pain management clinic panchkula",
      "knee pain treatment panchkula",
      "chronic pain doctor panchkula",
      "arthritis treatment panchkula",
      "back pain clinic sector 11 panchkula",
      "avoid surgery panchkula",
      "natural pain relief haryana",
      "ai pain diagnosis chandigarh",
      "physiotherapy panchkula",
      "sciatica treatment haryana",
      "best pain doctor panchkula",
      "knee osteoarthritis panchkula",
      "sports injury panchkula",
      "pain clinic near chandigarh",
      "alternative medicine panchkula"
    ]
  };

  const cityKeywords = keywords[city] || keywords.Delhi;

  const address = city === 'Delhi' ? 'F-38 South Extension-1, New Delhi 110049' :
                  city === 'Kolkata' ? '145 Rash Behari Avenue, Gariahat, Kolkata 700029' :
                  '1003 Sector 11, Panchkula, Haryana 134109';
  const phone = city === 'Delhi' ? '+91-11-4059-5555' :
                city === 'Kolkata' ? '+91-33-4008-5555' :
                '+91-99886-23407';

  return (
    <section
      className="sr-only"
      aria-label={`OPTM Healthcare ${city} Pain Management Services`}
      itemScope
      itemType="https://schema.org/MedicalBusiness"
    >
      <h2 itemProp="name">OPTM Healthcare {city} — AI-Powered Pain Management Clinic</h2>
      <p itemProp="description">
        OPTM Healthcare is {city}'s leading AI-powered, non-surgical pain management clinic.
        Using advanced biomarker diagnostics and natural phytotherapy, we achieve 94–97% success
        rates across 30+ musculoskeletal conditions — without surgery, steroids, or dependency-forming drugs.
      </p>
      <p itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
        Located at <span itemProp="streetAddress">{address}</span>.
        Phone: <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} itemProp="telephone">{phone}</a>
      </p>
      <h3>Conditions We Treat Non-Surgically in {city}</h3>
      <ul>
        {cityKeywords.map((keyword, index) => (
          <li key={index}>{keyword}</li>
        ))}
      </ul>
      <h3>Why Choose OPTM Healthcare {city}?</h3>
      <ul>
        <li>AI biomarker testing reveals the exact root cause of your pain — 97% diagnostic accuracy</li>
        <li>Natural phytotherapy protocols eliminate chronic pain without surgery or injections</li>
        <li>96% of knee osteoarthritis patients avoid knee replacement surgery</li>
        <li>Treat 30+ conditions: knee OA, slipped disc, sciatica, frozen shoulder, sports injuries</li>
        <li>Comprehensive assessment includes AI diagnosis, biomarker analysis, and treatment plan</li>
        <li>Founded by Dr. Apurba Ganguly with 35+ years of musculoskeletal medicine expertise</li>
      </ul>
    </section>
  );
}