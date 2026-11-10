/**
 * High-traffic keyword targeting component
 * Provides valuable, user-focused information about our services
 */
export default function HighTrafficKeywords({ city = "Delhi" }) {
  const address = city === 'Delhi' ? 'F-38 South Extension-1, New Delhi 110049' :
                  city === 'Kolkata' ? '145 Rash Behari Avenue, Gariahat, Kolkata 700029' :
                  '1003 Sector 11, Panchkula, Haryana 134109';
  const phone = city === 'Delhi' ? '+91-11-4059-5555' :
                city === 'Kolkata' ? '+91-9555-9555-95' :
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
        <li>Knee osteoarthritis and joint degeneration</li>
        <li>Chronic back pain and spinal conditions</li>
        <li>Sciatica and nerve-related pain</li>
        <li>Frozen shoulder and mobility issues</li>
        <li>Sports injuries and athletic performance</li>
        <li>Chronic pain syndromes including fibromyalgia</li>
        <li>Slipped disc and spinal disc conditions</li>
        <li>Neck pain and cervical spondylosis</li>
        <li>Arthritis and inflammatory joint conditions</li>
        <li>Post-surgical fibrosis and scar tissue management</li>
      </ul>
      <h3>Why Choose OPTM Healthcare {city}?</h3>
      <ul>
        <li>AI biomarker testing reveals the exact root cause of your pain — 97% diagnostic accuracy</li>
        <li>Natural phytotherapy protocols eliminate chronic pain without surgery or injections</li>
        <li>96% of knee osteoarthritis patients avoid knee replacement surgery</li>
        <li>Treat 30+ conditions: knee OA, slipped disc, sciatica, frozen shoulder, sports injuries</li>
        <li>Comprehensive assessment includes AI diagnosis, biomarker analysis, and treatment plan</li>
        <li>Founded by Dr. Apurba Ganguly with 35+ years of musculoskeletal medicine expertise</li>
        <li>Serving patients from Delhi, Kolkata, Panchkula and surrounding regions</li>
        <li>Evidence-based treatments supported by clinical research and patient outcomes</li>
      </ul>
    </section>
  );
}