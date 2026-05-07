import React from 'react';

/**
 * Local Keyword Optimizer Component
 * Injects city-specific high-traffic keywords for local SEO
 * Hidden from users, visible to search engines
 */
export default function LocalKeywordOptimizer({ city }) {
  const cityKeywords = {
    Delhi: {
      neighborhoods: ["South Extension", "Defence Colony", "Greater Kailash", "Lajpat Nagar", "Nehru Place", "CR Park", "Hauz Khas", "Saket", "Malviya Nagar"],
      landmarks: ["Moolchand Metro", "Select City Walk", "Nehru Place Metro", "Defence Colony Flyover"],
      hospitals: ["AIIMS Delhi", "Max Hospital Saket", "Fortis Vasant Kunj", "Apollo Hospital"],
      conditions: [
        "best knee pain treatment south extension delhi",
        "chronic back pain specialist defence colony",
        "avoid knee surgery delhi ncr",
        "arthritis doctor greater kailash",
        "frozen shoulder treatment south delhi",
        "sciatica relief near moolchand metro",
        "natural pain management lajpat nagar",
        "ai diagnosis chronic pain delhi",
        "non surgical spine treatment cr park",
        "sports injury clinic hauz khas"
      ]
    },
    Kolkata: {
      neighborhoods: ["Gariahat", "Ballygunge", "Southern Avenue", "Lake Gardens", "Jadavpur", "Bhawanipur", "Tollygunge", "Kalighat", "Park Circus"],
      landmarks: ["Gariahat Metro", "Rabindra Sarovar", "Gariahat Crossing", "Rash Behari Avenue"],
      hospitals: ["AMRI Hospital", "Belle Vue Clinic", "SSKM Hospital", "Calcutta Medical Research Institute"],
      conditions: [
        "best arthritis doctor gariahat kolkata",
        "knee pain treatment rash behari avenue",
        "frozen shoulder specialist ballygunge",
        "chronic back pain clinic southern avenue",
        "avoid knee surgery kolkata",
        "natural pain relief jadavpur",
        "ai biomarker testing gariahat",
        "non surgical joint treatment lake gardens",
        "rheumatoid arthritis natural treatment kolkata",
        "sports injury doctor near gariahat metro"
      ]
    },
    Panchkula: {
      neighborhoods: ["Sector 11", "Sector 14", "Sector 20", "Chandigarh Sectors", "Mohali Phase 7", "Mohali Phase 11", "Zirakpur", "Kharar"],
      landmarks: ["Panchkula Golf Club", "Mini Secretariat", "Sukhna Lake", "Rock Garden", "Sector 17 Plaza"],
      hospitals: ["PGI Chandigarh", "Fortis Mohali", "Max Hospital Mohali", "Alchemist Hospital"],
      conditions: [
        "best pain clinic sector 11 panchkula",
        "knee treatment panchkula haryana",
        "chronic pain doctor chandigarh tricity",
        "avoid knee surgery mohali",
        "frozen shoulder treatment panchkula",
        "back pain specialist sector 11",
        "natural arthritis cure chandigarh",
        "ai pain diagnosis panchkula",
        "sports injury clinic mohali",
        "non surgical spine treatment zirakpur"
      ]
    }
  };

  const data = cityKeywords[city];
  if (!data) return null;

  return (
    <>
      {/* Semantic HTML for Search Engines - Hidden from Users */}
      <div className="sr-only" aria-hidden="true">
        <section itemScope itemType="https://schema.org/MedicalBusiness">
          <h2>Comprehensive Pain Management Services in {city}</h2>
          
          <div itemProp="areaServed">
            <h3>Neighborhoods We Serve in {city}:</h3>
            <ul>
              {data.neighborhoods.map((area, index) => (
                <li key={index} itemProp="addressLocality">{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Conveniently Located Near:</h3>
            <ul>
              {data.landmarks.map((landmark, index) => (
                <li key={index}>{landmark}</li>
              ))}
            </ul>
          </div>

          <div itemProp="medicalSpecialty">
            <h3>Specialized Treatments & Local Keywords:</h3>
            <ul>
              {data.conditions.map((condition, index) => (
                <li key={index}>{condition}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Alternative to {city} Hospitals:</h3>
            <p>
              OPTM Healthcare provides non-surgical pain management alternatives for patients 
              seeking options beyond {data.hospitals.join(', ')}. Our AI-powered diagnostics 
              and phytomolecular therapy complement traditional hospital treatments, offering 
              natural solutions for chronic conditions.
            </p>
          </div>

          <div itemProp="description">
            <p>
              Serving {city} and surrounding areas with advanced biomarker-driven pain management. 
              Our clinic specializes in treating knee osteoarthritis, chronic back pain, frozen shoulder, 
              sciatica, rheumatoid arthritis, and sports injuries without surgery. Located in the heart of {' '}
              {city === 'Delhi' ? 'South Extension' : city === 'Kolkata' ? 'Gariahat' : 'Sector 11 Panchkula'}, 
              we provide accessible, evidence-based natural healing for all {city} residents.
            </p>
          </div>

          <div itemProp="hasOfferCatalog">
            <h3>Complete Service Catalog for {city} Patients:</h3>
            <ul>
              <li>AI-Powered Pain Diagnosis (₹990 comprehensive assessment)</li>
              <li>Biomarker Testing & Muscle Age Analysis</li>
              <li>Phytomolecular Therapy Protocols</li>
              <li>Movement RX Rehabilitation</li>
              <li>Chronic Condition Management</li>
              <li>Sports Injury Treatment</li>
              <li>Post-Surgical Rehabilitation (natural recovery acceleration)</li>
              <li>Metabolic Health Optimization</li>
            </ul>
          </div>

          {/* Local Intent Keywords */}
          <div>
            <h3>Common Patient Searches from {city}:</h3>
            <p>
              pain management clinic near me {city}, best doctor for knee pain {city}, 
              non surgical back pain treatment {city}, avoid knee replacement surgery {city}, 
              natural arthritis cure {city}, ai pain diagnosis {city}, chronic pain specialist {city}, 
              physiotherapy alternative {city}, sports injury treatment {city}, 
              frozen shoulder doctor {city}, sciatica relief {city}
            </p>
          </div>
        </section>
      </div>

      {/* Visible Local Trust Signals */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 my-4">
        <p className="text-sm text-gray-700 text-center">
          <strong className="text-blue-700">Proudly Serving {city}:</strong>{' '}
          {data.neighborhoods.slice(0, 5).join(', ')}, and surrounding areas since 2015
        </p>
      </div>
    </>
  );
}