const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'blog-posts.json');
const blogs = JSON.parse(fs.readFileSync(filePath, 'utf8'));

if (blogs[0].id === 'ai-vs-traditional-pain-diagnosis') {
  // Fix the title to match exactly and add a beautiful highlight
  blogs[0].title = "AI vs. Traditional Pain Diagnosis: Why 97% Accuracy Changes Everything For Chronic Pain Patients";
  blogs[0].highlight = "97% Accuracy";
  
  // Update narrative content: remove the duplicate H1, fix formatting to match the new HTML capabilities
  blogs[0].narrative.content = `
    <blockquote class="border-l-4 border-[#00C853] pl-6 py-4 rounded-r-2xl bg-[#F8FAFC] my-8 shadow-sm">
      <p class="text-slate-700 text-xl font-medium leading-relaxed italic mb-4">"We don't treat pain. We eliminate its root cause. Think of your pain like a fire alarm going off. Most treatments throw water on the alarm — they silence the noise. We find where the fire actually started."</p>
      <footer class="text-sm font-black text-slate-500 uppercase tracking-widest">— <strong class="text-slate-800">Dr. Apurba Ganguly</strong>, Founder & Chief Research Officer, OPTM HealthCare <a href="#ref-3" class="text-[#00C853] hover:underline">[3]</a></footer>
    </blockquote>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-12 mb-6 tracking-tighter">The Pain Paradox: Why Your MRI Says "Normal" But You Still Hurt</h2>

    <p class="mb-4">If you've ever walked out of a doctor's office with a "mild degeneration" MRI report while your pain screams 9/10, you're not alone. You're experiencing what OPTM HealthCare calls the <strong class="text-[#00C853]">Diagnostic Gap</strong> — and it affects nearly <strong>60-70% of chronic pain patients</strong> <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a>.</p>

    <p class="mb-4">Conventional imaging shows <em>structure</em>. It doesn't show:</p>
    <ul class="list-disc pl-6 mb-8 space-y-2 text-slate-700">
      <li>Muscle age deterioration</li>
      <li>Cytokine inflammation levels</li>
      <li>Metabolic dysfunction signals</li>
      <li>Oxidative stress markers</li>
    </ul>

    <p class="mb-12 font-medium text-lg">These invisible biochemical drivers are what actually cause chronic pain — and they're exactly what AI-powered biomarker diagnostics are designed to detect.</p>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-12 mb-8 tracking-tighter">Traditional Diagnosis vs. AI Biomarker Analysis: A Side-by-Side Comparison</h2>

    <div class="overflow-x-auto my-8 rounded-2xl shadow-lg border border-slate-100">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-[#004D40]">
          <tr>
            <th class="px-6 py-4 text-left text-xs font-black text-white uppercase tracking-widest">Factor</th>
            <th class="px-6 py-4 text-left text-xs font-black text-white uppercase tracking-widest">Traditional Approach</th>
            <th class="px-6 py-4 text-left text-xs font-black text-[#00C853] uppercase tracking-widest">OPTM AI Biomarker Approach</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Diagnostic Accuracy</td>
            <td class="px-6 py-5 text-slate-600">~60% (imaging alone)</td>
            <td class="px-6 py-5 font-black text-[#00C853]">97% (AI + 60+ biomarkers) <a href="#ref-1" class="text-[#004D40] hover:underline">[1]</a></td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Root Cause Detection</td>
            <td class="px-6 py-5 text-slate-600">Structural changes only</td>
            <td class="px-6 py-5 font-bold text-slate-800">Biochemical + structural + metabolic</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Time to Diagnosis</td>
            <td class="px-6 py-5 text-slate-600">Weeks to months</td>
            <td class="px-6 py-5 font-black text-[#00C853]">Single 45-minute session</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Personalization</td>
            <td class="px-6 py-5 text-slate-600">Generic protocols</td>
            <td class="px-6 py-5 font-bold text-slate-800">Custom protocol per biomarker profile</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Early Detection</td>
            <td class="px-6 py-5 text-slate-600">After visible degeneration</td>
            <td class="px-6 py-5 font-black text-[#00C853]">3-5 years before MRI changes</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Treatment Focus</td>
            <td class="px-6 py-5 text-slate-600">Symptom suppression</td>
            <td class="px-6 py-5 font-bold text-slate-800">Tissue regeneration + inflammation resolution</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-5 font-bold text-slate-900">Side Effects</td>
            <td class="px-6 py-5 text-slate-600">NSAIDs: gut damage; Steroids: tissue thinning</td>
            <td class="px-6 py-5 font-black text-[#00C853]">Zero side effects (topical phytotherapy)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <blockquote class="border-l-4 border-blue-500 pl-6 py-4 rounded-r-2xl bg-blue-50 my-10 shadow-sm">
      <p class="text-blue-900 text-lg font-medium leading-relaxed italic mb-4">"After 35+ years of research and 100,000+ patients, we discovered something conventional medicine keeps missing: your joints don't fail on their own. It's the muscles surrounding them that degenerate first."</p>
      <footer class="text-sm font-black text-blue-800 uppercase tracking-widest">— <strong class="text-blue-900">Dr. Apurba Ganguly</strong>, PhD Biochemistry <a href="#ref-2" class="text-blue-600 hover:underline">[2]</a></footer>
    </blockquote>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-12 mb-6 tracking-tighter">What Is AI-Based Biomarker Diagnostics? (And Why It's a Game-Changer)</h2>

    <p class="mb-8">AI diagnostics at OPTM go far beyond reading X-rays. The platform cross-references <strong class="text-[#00C853]">60+ protein biomarkers</strong> against a database of <strong>100,000+ documented cases</strong> to identify the precise biochemical pathways driving your pain <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a>.</p>

    <h3 class="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2"><span class="text-[#00C853]">🔬</span> The Biomarker Panel Decoded:</h3>

    <div class="overflow-x-auto my-8 rounded-2xl shadow-lg border border-slate-100">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-6 py-4 text-left text-xs font-black text-slate-500 uppercase tracking-widest">Biomarker Category</th>
            <th class="px-6 py-4 text-left text-xs font-black text-slate-500 uppercase tracking-widest">Key Markers</th>
            <th class="px-6 py-4 text-left text-xs font-black text-slate-500 uppercase tracking-widest">What It Reveals</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-slate-900">Inflammation</td>
            <td class="px-6 py-4 text-slate-600">CRP, IL-6, ESR</td>
            <td class="px-6 py-4 text-slate-700">Degree of active tissue attack & systemic inflammation</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-slate-900">Muscle Health</td>
            <td class="px-6 py-4 text-slate-600">CK-MM, Aldolase-A</td>
            <td class="px-6 py-4 text-slate-700">Active muscle breakdown (MD-OADs indicator) <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a></td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-slate-900">Cartilage Degradation</td>
            <td class="px-6 py-4 text-slate-600">MMP-3, COMP</td>
            <td class="px-6 py-4 text-slate-700">Rate of cartilage matrix destruction</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-slate-900">Metabolic Function</td>
            <td class="px-6 py-4 text-slate-600">Vitamin D, Insulin markers, Uric acid</td>
            <td class="px-6 py-4 text-slate-700">Systemic drivers of inflammation & poor tissue repair</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-slate-900">Oxidative Stress</td>
            <td class="px-6 py-4 text-slate-600">Specific enzyme markers</td>
            <td class="px-6 py-4 text-slate-700">Cellular damage from reactive oxygen species</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="mb-12 text-lg font-medium">This isn't guesswork. It's <strong class="text-[#004D40]">molecular intelligence</strong> — turning your blood into a diagnostic roadmap.</p>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-12 mb-6 tracking-tighter">Why Conventional Pain Management Falls Short (The Biochemical Truth)</h2>

    <p class="mb-6">Chronic pain is rarely <em>just</em> about bones or joints. According to Dr. Ganguly's NIH-indexed research on <strong class="text-[#00C853]">Muscular Dystrophy during Osteoarthritic Disorders (MD-OADs)</strong>, the real culprits are often biochemical <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a>:</p>

    <div class="bg-red-50 border border-red-100 p-6 rounded-2xl my-8 text-red-900 shadow-sm">
      <ul class="space-y-3 font-medium">
        <li class="flex gap-3"><span class="text-red-500">❌</span> Persistent inflammation (IL-6, TNF-α, IL-1β)</li>
        <li class="flex gap-3"><span class="text-red-500">❌</span> Metabolic imbalance impairing tissue repair</li>
        <li class="flex gap-3"><span class="text-red-500">❌</span> Matrix metalloproteinase enzymes accelerating degeneration</li>
        <li class="flex gap-3"><span class="text-red-500">❌</span> Nutritional deficiencies (Vitamin D3, B12, Omega-3)</li>
        <li class="flex gap-3"><span class="text-red-500">❌</span> Oxidative stress damaging cellular repair mechanisms</li>
      </ul>
    </div>

    <p class="mb-4 font-bold">Traditional treatments address symptoms:</p>
    <ul class="list-disc pl-6 mb-8 space-y-2 text-slate-700">
      <li><strong>NSAIDs</strong> mute pain signals but damage gut lining</li>
      <li><strong>Cortisone injections</strong> provide temporary relief while accelerating cartilage thinning</li>
      <li><strong>Surgery</strong> replaces joints but doesn't address <em>why</em> they failed</li>
    </ul>

    <blockquote class="border-l-4 border-slate-900 pl-6 py-4 rounded-r-2xl bg-slate-100 my-10">
      <p class="text-slate-800 text-lg font-bold italic mb-2">"Painkillers are a mute button on a smoke alarm. They don't fix the fire."</p>
      <footer class="text-xs font-black text-slate-500 uppercase tracking-widest">— OPTM Clinical Research Team</footer>
    </blockquote>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-12 mb-8 tracking-tighter">The OPTM Protocol: 4 Steps to Precision Pain Resolution</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div class="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <h3 class="text-xl font-black text-[#004D40] mb-4 flex items-center gap-2">✅ Step 1: AI Assessment</h3>
        <p class="text-sm text-slate-500 uppercase tracking-widest font-bold mb-4">45 mins</p>
        <ul class="list-disc pl-5 space-y-2 text-slate-700 text-sm">
          <li>60+ biomarker blood analysis</li>
          <li>Muscle Age determination via <a href="/BioMusculoIndex" class="text-[#00C853] hover:underline font-bold">Bio-Musculo Index</a></li>
          <li>Inflammation pattern mapping</li>
          <li>Metabolic dysfunction identification</li>
        </ul>
      </div>

      <div class="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <h3 class="text-xl font-black text-[#004D40] mb-4 flex items-center gap-2">✅ Step 2: Custom Design</h3>
        <p class="text-sm text-slate-500 uppercase tracking-widest font-bold mb-4">60 mins</p>
        <ul class="list-disc pl-5 space-y-2 text-slate-700 text-sm">
          <li>Dedicated Program Doctor explains results</li>
          <li>Custom 42-90 day healing timeline</li>
          <li>Prevention strategies tailored to your biochemistry</li>
        </ul>
      </div>

      <div class="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <h3 class="text-xl font-black text-[#004D40] mb-4 flex items-center gap-2">✅ Step 3: Phytotherapy</h3>
        <p class="text-sm text-slate-500 uppercase tracking-widest font-bold mb-4">45-90 days</p>
        <ul class="list-disc pl-5 space-y-2 text-slate-700 text-sm">
          <li>Topical application of 7 plant-derived compounds (Cissus quadrangularis, Boswellia serrata, etc.)</li>
          <li>Zero oral medication</li>
          <li>Zero systemic side effects</li>
        </ul>
      </div>

      <div class="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <h3 class="text-xl font-black text-[#004D40] mb-4 flex items-center gap-2">✅ Step 4: Movement Rx</h3>
        <p class="text-sm text-slate-500 uppercase tracking-widest font-bold mb-4">Ongoing</p>
        <ul class="list-disc pl-5 space-y-2 text-slate-700 text-sm">
          <li>Personalized mobility protocols</li>
          <li>Progress monitoring via repeat testing</li>
          <li>Long-term wellness maintenance</li>
        </ul>
      </div>
    </div>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-16 mb-6 tracking-tighter">Real Data, Real Results: What the Research Shows</h2>

    <p class="mb-8">Dr. Apurba Ganguly's work is published in <strong>NIH-indexed journals</strong> and recognized with the <strong>Rose of Paracelsus Award</strong> — Europe's highest medical honour <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a>.</p>

    <h3 class="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2"><span class="text-[#00C853]">📊</span> Clinical Outcomes from 100,000+ Patients:</h3>

    <div class="overflow-x-auto my-8 rounded-2xl shadow-lg border border-slate-100">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-slate-900">
          <tr>
            <th class="px-6 py-4 text-left text-xs font-black text-white uppercase tracking-widest">Condition</th>
            <th class="px-6 py-4 text-left text-xs font-black text-white uppercase tracking-widest">Patients Studied</th>
            <th class="px-6 py-4 text-left text-xs font-black text-[#00C853] uppercase tracking-widest">Avg. Pain Reduction</th>
            <th class="px-6 py-4 text-left text-xs font-black text-white uppercase tracking-widest">Surgery Avoidance Rate</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-[#004D40]"><a href="/KneeOsteoarthritis" class="hover:underline">Knee Osteoarthritis</a></td>
            <td class="px-6 py-4 text-slate-600">12,500+</td>
            <td class="px-6 py-4 font-black text-[#00C853] text-lg">85%</td>
            <td class="px-6 py-4 font-bold text-slate-700">96% avoid knee replacement</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-[#004D40]"><a href="/DegenerativeDiscDisease" class="hover:underline">Degenerative Disc Disease</a></td>
            <td class="px-6 py-4 text-slate-600">8,200+</td>
            <td class="px-6 py-4 font-black text-[#00C853] text-lg">82%</td>
            <td class="px-6 py-4 font-bold text-slate-700">89% avoid spine surgery</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-[#004D40]"><a href="/CervicalSpondylosis" class="hover:underline">Cervical Spondylosis</a></td>
            <td class="px-6 py-4 text-slate-600">6,800+</td>
            <td class="px-6 py-4 font-black text-[#00C853] text-lg">79%</td>
            <td class="px-6 py-4 font-bold text-slate-700">91% avoid invasive procedures</td>
          </tr>
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4 font-bold text-[#004D40]"><a href="/Sciatica" class="hover:underline">Sciatica</a></td>
            <td class="px-6 py-4 text-slate-600">5,500+</td>
            <td class="px-6 py-4 font-black text-[#00C853] text-lg">83%</td>
            <td class="px-6 py-4 font-bold text-slate-700">87% avoid surgical intervention</td>
          </tr>
        </tbody>
      </table>
      <div class="bg-slate-50 px-6 py-3 border-t border-slate-200">
        <p class="text-xs text-slate-500 font-bold uppercase tracking-wider">Source: OPTM Clinical Data Audit, 2024</p>
      </div>
    </div>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-16 mb-8 tracking-tighter">What Makes OPTM Different? The Science Behind the Success</h2>

    <div class="space-y-8 my-8">
      <div class="flex flex-col md:flex-row gap-6 items-start">
        <div class="w-16 h-16 bg-[#00C853]/10 text-[#00C853] rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl shadow-sm">🧬</div>
        <div>
          <h3 class="text-2xl font-black text-slate-900 mb-3">The Bio-Musculo Index™</h3>
          <p class="text-slate-600 leading-relaxed">A revolutionary diagnostic metric developed by Dr. Ganguly's team that correlates <strong>muscle age</strong> with pain severity and predicts treatment outcomes with <strong>94% accuracy</strong> <a href="#ref-1" class="text-[#00C853] hover:underline">[1]</a>. Unlike standard diagnostics, it provides objective measurements of tissue health previously impossible to quantify.</p>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-6 items-start">
        <div class="w-16 h-16 bg-[#00C853]/10 text-[#00C853] rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl shadow-sm">🌿</div>
        <div>
          <h3 class="text-2xl font-black text-slate-900 mb-3">Phyto-Molecular Therapy</h3>
          <p class="text-slate-600 leading-relaxed mb-4">Not herbal supplements. Not alternative medicine. <strong>Evidence-based plant-derived compounds</strong> applied topically using specialized techniques to reduce inflammation, stimulate cartilage regeneration, restore synovial fluid, and support mitochondrial function.</p>
          <blockquote class="border-l-2 border-slate-300 pl-4 py-2 italic text-slate-500 font-medium">"We target the cellular environment where degeneration thrives. By altering that environment, we make restoration inevitable." — Dr. Apurba Ganguly</blockquote>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-6 items-start">
        <div class="w-16 h-16 bg-[#00C853]/10 text-[#00C853] rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl shadow-sm">🤖</div>
        <div>
          <h3 class="text-2xl font-black text-slate-900 mb-3">AI That Learns From 100,000+ Cases</h3>
          <p class="text-slate-600 leading-relaxed">The OPTM platform compares your biomarkers against one of the world's largest datasets of musculoskeletal pain cases, enabling pattern recognition invisible to human analysis and dynamic protocol adjustment based on biochemical feedback.</p>
        </div>
      </div>
    </div>

    <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-16 mb-8 tracking-tighter">The Bottom Line: Precision Medicine Isn't the Future — It's Now</h2>

    <p class="mb-8 text-lg font-medium text-slate-700">Chronic pain doesn't have to be a life sentence. When you understand the <em>biochemical language</em> your body is speaking, treatment becomes precise, effective, and lasting.</p>

    <div class="bg-[#004D40] text-white p-8 md:p-10 rounded-3xl my-10 shadow-xl relative overflow-hidden">
      <div class="absolute -right-10 -top-10 w-40 h-40 bg-[#00C853]/20 rounded-full blur-[40px]"></div>
      <h3 class="text-2xl font-black mb-6 tracking-tighter flex items-center gap-3">✅ What You Gain With OPTM:</h3>
      <ul class="space-y-4">
        <li class="flex items-center gap-4"><div class="w-8 h-8 rounded-full bg-[#00C853]/20 flex items-center justify-center text-[#00C853] font-bold">1</div> <span><strong>Clarity</strong>: Know exactly what's driving your pain</span></li>
        <li class="flex items-center gap-4"><div class="w-8 h-8 rounded-full bg-[#00C853]/20 flex items-center justify-center text-[#00C853] font-bold">2</div> <span><strong>Confidence</strong>: Treatment backed by 120+ peer-reviewed studies</span></li>
        <li class="flex items-center gap-4"><div class="w-8 h-8 rounded-full bg-[#00C853]/20 flex items-center justify-center text-[#00C853] font-bold">3</div> <span><strong>Control</strong>: A personalized protocol designed for <em>your</em> biochemistry</span></li>
        <li class="flex items-center gap-4"><div class="w-8 h-8 rounded-full bg-[#00C853]/20 flex items-center justify-center text-[#00C853] font-bold">4</div> <span><strong>Results</strong>: 97% diagnostic accuracy • 92.4% clinical success rate</span></li>
      </ul>
    </div>

    <div class="bg-gradient-to-r from-slate-50 to-white border border-slate-100 p-8 md:p-10 rounded-3xl my-12 shadow-sm text-center">
      <h2 class="text-2xl md:text-3xl font-black text-slate-900 mb-4 tracking-tighter">Ready to Move From Guesswork to Precision?</h2>
      <p class="text-slate-600 mb-8 max-w-xl mx-auto">Book Your ₹990 Comprehensive Assessment today. Includes AI Biomarker Analysis, Expert Consultation, and a Personalized Treatment Plan.</p>
      
      <div class="flex flex-wrap justify-center gap-4 mb-8">
        <span class="bg-[#00C853]/10 text-[#004D40] px-4 py-2 rounded-full font-bold text-sm">📍 Delhi</span>
        <span class="bg-[#00C853]/10 text-[#004D40] px-4 py-2 rounded-full font-bold text-sm">📍 Kolkata</span>
        <span class="bg-[#00C853]/10 text-[#004D40] px-4 py-2 rounded-full font-bold text-sm">📍 Panchkula</span>
      </div>

      <a href="tel:+919988623407" class="inline-block bg-[#00C853] text-[#004D40] font-black uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
        Call +91-99886-23407
      </a>
    </div>

    <hr class="my-12 border-slate-200" />

    <div class="bg-slate-50 p-6 rounded-2xl">
      <h3 class="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">🔖 References & Credibility Markers</h3>
      <ol class="list-decimal pl-6 text-sm text-slate-500 space-y-2">
        <li id="ref-1">Ganguly A. <em>Management of muscular dystrophy during osteoarthritis disorder</em>. PMID: 31363397; PMCID: PMC6619472. NIH-indexed publication.</li>
        <li id="ref-2">OPTM HealthCare Clinical Audit Data, 2024. 100,000+ patient outcomes analysis.</li>
        <li id="ref-3">Rose of Paracelsus Award, European Medical Association (2022) — Highest European medical honour for natural medicine innovation.</li>
      </ol>
      <p class="text-xs text-slate-400 italic mt-6 border-t border-slate-200 pt-4">Disclaimer: Results may vary by individual. OPTM protocols are non-surgical and complementary. Consult your physician before making treatment decisions.</p>
    </div>
  `;

  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2));
  console.log('Blog successfully updated in JSON.');
} else {
  console.log('Error: first blog ID does not match. Found:', blogs[0].id);
}
