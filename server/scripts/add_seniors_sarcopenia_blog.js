// server/scripts/add_seniors_sarcopenia_blog.js
const path = require('path');
const crypto = require('crypto');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const Blog = require('../models/Blog');

dotenv.config({ path: path.join(__dirname, '../.env') });

const content = `<p>Yesterday, on September 8, 2026, we launched Week 2 of our September stakeholder series by examining pediatric glycemic kinetics in the school tiffin box, showing how refined biscuits and boxed fruit juices trigger mid-morning adrenaline spikes while oil-free roasted makhana sustains calm classroom focus.</p>

<p>Today, on Wednesday, September 9, 2026, we turn our attention to parents, grandparents, and adults entering their second half of life: Sarcopenia Prevention and Digestive Efficiency After Age 50. We are breaking down the dual physiological shift of healthy aging&mdash;progressive anabolic resistance in skeletal muscle paired with natural declines in gastric hydrochloric acid (HCl) and pancreatic protease output&mdash;explaining why heavy fried snacks and chalky dairy-isolate geriatric shakes frequently cause painful gas and reflux, and demonstrating how light, porous aquatic seeds and gently prepared plant proteins support lean muscle maintenance without digestive strain.</p>

<p>Across households in India, adults over 50 often face a frustrating nutritional bind. On one hand, maintaining functional strength, balance, and metabolic vitality requires consistent daily protein and mineral intake to counter age-related muscle loss (sarcopenia). On the other hand, the digestive tract becomes noticeably more sensitive to heavy fats, dense fried namkeens, and ultra-processed protein powders.</p>

<p>To bridge nutritional gaps, many families purchase commercial &ldquo;senior nutrition&rdquo; tins&mdash;sweetened milk-powder mixes loaded with maltodextrin, vegetable oils, and synthetic vitamins&mdash;or serve traditional fried tea-time snacks.</p>

<p>Yet, these choices frequently produce uncomfortable side effects: upper-abdominal fullness lasting hours, acid reflux at night, erratic blood sugar spikes, and sluggish bowel motility.</p>

<p>This raises an essential generational health question: <em>&ldquo;Why does digesting heavy meals and commercial protein powders become uncomfortable after age 50, even as muscle preservation becomes more important? How can older adults absorb bioavailable amino acids and prebiotic fiber gently without triggering bloating or glycemic surges?&rdquo;</em></p>

<p>At VEYANO Foods, our foundational benchmark is uncompromising biological clarity. After 50, nutritional success depends not on how much dense food you force into the stomach, but on how effortlessly your gastrointestinal tract can break down, absorb, and utilize those nutrients. When gastric acid output naturally tapers (hypochlorhydria), dense fried snacks coated in refined palm oil and heavily processed protein isolates sit in the stomach for hours&mdash;causing reflux while failing to deliver clean amino acids to muscle tissue.</p>

<p>To protect lean muscle mass, keep bowel motility regular, and enjoy effortless evening energy, families must understand aging digestive physiology and anchor daily snacking to light, oil-free Real Food foundations.</p>

<h2>The Biological Reality: Anabolic Resistance Meets Declining Gastric Acid</h2>
<p>Two parallel physiological changes occur gradually after age 50: skeletal muscle requires cleaner, more frequent amino acid signaling to maintain mass, while the stomach and pancreas produce lower concentrations of digestive secretions:</p>

<div style="background: #fdfdfd; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin: 2rem 0; font-family: monospace; white-space: pre; overflow-x: auto; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); line-height: 1.4; color: #2d3748;">
              ┌────────────────────────────────────────┐
              │    AGING MUSCLE &amp; DIGESTION DYNAMICS   │
              └───────────────────┬────────────────────┘
                                  │
         ┌────────────────________┴________────────────────┐
         ▼                                                 ▼
 ❌ Fried Namkeen &amp; Maltodextrin Senior Powders    🟢 Oil-Free Makhana + Gentle Plant Proteins
 (Palm Oil, Refined Maida, Heavy Isolate Blends)   (Porous Aquatic Seeds, Sprouted Pulses, Nuts)
 Delays Gastric Emptying + Spikes Blood Glucose    Rapid 30&ndash;45 Min Clearance ➔ Clean Amino Uptake
 ➔ Acid Reflux, Gas &amp; Poor Muscle Protein Synthesis ➔ Steady Muscle Support &amp; Gentle Colon Butyrate
</div>

<h3>1. Hypochlorhydria and Protease Efficiency After 50</h3>
<p>In the stomach, hydrochloric acid (HCl) unfolds complex dietary proteins and activates pepsin, the primary enzyme that cleaves polypeptide chains into absorbable peptides. As adults enter their 50s and 60s, parietal cell acid secretion often declines modestly. When meals contain heavy refined frying oils or ultra-dense, chemically denatured protein isolates, gastric emptying slows&mdash;leaving partially digested food fermenting in the upper gut and triggering heartburn or early fullness.</p>

<h3>2. Overcoming Anabolic Resistance Without Heavy Gastric Load</h3>
<p>Sarcopenia&mdash;the gradual loss of skeletal muscle mass and strength&mdash;accelerates when aging muscles become less sensitive to small protein doses (anabolic resistance). Rather than relying on one massive, difficult-to-digest meal, older adults benefit from smaller, frequent feedings of light, easily assimilated whole-food proteins and minerals spaced across morning, afternoon, and early evening. Whole dry-roasted makhana provides roughly 9.7 g of light, gluten-free plant protein per 100 g alongside bioavailable magnesium (~67 mg/100 g) and potassium (~500 mg/100 g), clearing the stomach smoothly within 30 to 45 minutes.</p>

<h3>3. Gentle Prebiotic Resistant Starch vs. Harsh Bran Roughage</h3>
<p>Constipation and sluggish colonic transit are common complaints after 50. Many seniors add coarse raw wheat bran or synthetic laxative powders, which can irritate sensitive intestinal linings and create painful gas. Dry-roasted makhana supplies Resistant Starch Type 2 (RS<sub>2</sub>)&mdash;a smooth, non-abrasive prebiotic carbohydrate that bypasses the small intestine cleanly and ferments slowly in the colon into anti-inflammatory butyrate, nourishing colonocytes without mechanical irritation.</p>

<h2>Comparative Architecture: Senior-Friendly Snack &amp; Nutrition Options</h2>
<p style="font-size: 0.9rem; color: #718096; font-style: italic;">Note: Nutritional and digestive metrics reflect typical reference ranges for standard portions; individual tolerance and protein requirements vary with activity level, kidney function, and overall daily diet.</p>

<div style="overflow-x: auto; margin: 2rem 0;">
  <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
    <thead>
      <tr style="background-color: #f7fafc; border-bottom: 2px solid #edf2f7;">
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Geriatric &amp; Digestive Metric</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">VEYANO Dry-Roasted Whole Makhana</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Makhana + Sprouted Moong / Soaked Nuts</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Commercial &ldquo;Senior Health&rdquo; Drink / Fried Snack</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Gastric Emptying Speed</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Rapid (~30 &ndash; 45 minutes; ultra-light)</td>
        <td style="padding: 12px 16px; color: #38a169;">Gentle (~45 &ndash; 60 minutes; well-tolerated)</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Delayed (~2.5 &ndash; 4+ hours due to oil/emulsifiers)</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Protein Assimilation</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Light, intact aquatic seed protein (~9.7 g/100 g)</td>
        <td style="padding: 12px 16px; color: #38a169;">Complete complementary amino acid profile</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Heavily processed dairy/soy isolates + sugars</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Glycemic Stability (GI)</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Low (GI 37 &ndash; 45; protects aging insulin tone)</td>
        <td style="padding: 12px 16px; color: #38a169;">Low (GI 30 &ndash; 40; steady energy curve)</td>
        <td style="padding: 12px 16px; color: #e53e3e;">High (Maltodextrin &amp; sucrose spike glucose)</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Prebiotic Fiber Quality</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Gentle Resistant Starch Type 2 (RS<sub>2</sub>)</td>
        <td style="padding: 12px 16px; color: #38a169;">Smooth soluble fiber + enzymatic sprouts</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Harsh bran roughage or synthetic gums</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Lipid Profile &amp; Reflux Risk</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">0% Added Palm Oil (Near-zero reflux risk)</td>
        <td style="padding: 12px 16px; color: #38a169;">Clean monounsaturated fats (when peeled)</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Refined palm olein / vegetable oil; high reflux risk</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-weight: 600;">Electrolyte &amp; Muscle Support</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">High Potassium (~500 mg) &amp; Magnesium (~67 mg)</td>
        <td style="padding: 12px 16px; color: #38a169;">Iron, zinc, folate &amp; intracellular electrolytes</td>
        <td style="padding: 12px 16px; color: #e53e3e;">High sodium preservatives or synthetic salts</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>3 Pillars of Digestively Light, Muscle-Supportive Nutrition After 50</h2>
<p>To preserve physical strength, balance, and comfortable digestion at every family meal and tea break, build daily habits around three physiological principles:</p>

<div style="background: #fdfdfd; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin: 2rem 0; font-family: monospace; white-space: pre; overflow-x: auto; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); line-height: 1.4; color: #2d3748;">
               ┌────────────────────────────────────────┐
               │     GENERATIONAL VITALITY BENCHMARK    │
               └───────────────────┬────────────────────┘
                                   │
         ┌─────────────────────────┴─────────────────────────┐
         ▼                                                   ▼
 ❌ Commercial &ldquo;Senior Nutrition&rdquo; Shakes &amp; Biscuits  🟢 The Sovereign Whole-Food Protocol
 • Maltodextrin + Palm Oil + Artificial Flavors      • Dry-Roasted Whole Makhana (30&ndash;40 g Afternoon)
 • Triggers Bloating, Acid Reflux &amp; Glucose Spikes   • 100% Oil-Free Mechanical Whole-Spice Adhesion
 • Low-Quality Protein Isolates Strain Digestion     • Pair with Sprouted Lentils or Soaked Almonds
</div>

<h3>1. Eliminate Oxidized Frying Oils from Afternoon Tea Time</h3>
<p>At 5:00 PM, many older adults enjoy tea alongside fried bhujia, mathri, or cream biscuits. Because gastric acid and lipase secretion naturally wind down toward evening, the refined palm oil in packaged snacks triggers delayed stomach emptying, evening bloating, and nocturnal acid reflux. Replacing fried tea-time snacks with 100% oil-free dry-roasted makhana keeps the crunchy ritual intact while leaving the stomach light before dinner.</p>

<h3>2. Pair Porous Aquatic Seeds with Gently Prepared Plant Proteins</h3>
<p>To give aging muscles steady amino acid support without digestive heaviness, combine a 30 g bowl of dry-roasted makhana with lightly steamed sprouted green moong, a tablespoon of roasted Bengal gram (chana), or four to five soaked and peeled almonds. Sprouting and soaking deactivate phytic acid and enzyme inhibitors, making plant proteins noticeably easier for mature digestive tracts to absorb.</p>

<h3>3. Protect Muscle Contraction and Cramps with Intracellular Magnesium</h3>
<p>Nighttime calf cramps and restless legs become increasingly common after 50 as intracellular magnesium reserves decline. Supplying bioavailable magnesium (~67 mg/100 g) and potassium (~500 mg/100 g) through whole foods like makhana supports smooth neuromuscular relaxation without the osmotic diarrhea caused by synthetic magnesium oxide tablets.</p>

<p style="text-align: center; margin: 2.5rem 0;">
  <img src="./assets/seniors_sarcopenia_digestion_makhana.png" alt="Easy to digest snacks for seniors sarcopenia prevention VEYANO Classic Salted 200g roasted makhana" style="max-width: 100%; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.12);" />
</p>

<h2>Unmasking Deceptive &ldquo;Senior Nutrition &amp; Digestive&rdquo; Market Loops</h2>
<p>As India&rsquo;s demographic over 50 expands rapidly, packaged food and supplement corporations aggressively market products aimed at older adults and their children:</p>

<ul>
  <li><strong>The &ldquo;Adult Nutrition Health Drink&rdquo; Maltodextrin Trap:</strong> Tins sold in pharmacies and supermarkets with imagery of active seniors prominently advertise &ldquo;Muscle Strength, Immunity &amp; Bone Health.&rdquo; Reading the back ingredient deck typically reveals maltodextrin (GI 105&ndash;136), refined sucrose, and high-oleic vegetable oils making up the bulk of the powder, mixed with low-bioavailability mineral oxides and artificial vanilla flavoring. For adults over 50&mdash;many of whom already have borderline insulin resistance&mdash;these shakes drive sharp postprandial blood sugar spikes.</li>
  <li><strong>The &ldquo;Marie / Digestive Biscuit&rdquo; Tea-Time Habit:</strong> Plain tea biscuits are widely perceived across Indian households as light, gentle food for elders and convalescents. In reality, standard biscuits consist primarily of refined wheat flour (maida), invert sugar syrup, and refined palm oil&mdash;offering negligible protein or prebiotic fiber while promoting constipation and glycemic instability.</li>
</ul>

<h2>The VEYANO Standard: Honest Generational Nutrition, Zero Industrial Compromise</h2>
<p>At VEYANO Foods, our operational ethos is grounded in biological integrity: We help every parent, elder, and household decode modern food processing, understand human aging and digestive biochemistry, and nourish their bodies with pure, unadulterated real food. We refuse to build products using maltodextrin fillers, refined flours, synthetic preservatives, or industrial oil sprays.</p>

<p>Operating directly from our dedicated production facility in Karnal, Haryana, under active FSSAI License No: 20826010000397, we craft our signature Dry-Roasted Makhana lines with absolute integrity:</p>

<ul>
  <li><strong>Single-Origin Aquatic Purity:</strong> We source unadulterated water lily seeds directly from certified wetland ecosystems, preserving their light, porous digestibility, low Glycemic Index (GI 37&ndash;45), clean plant protein (~9.7 g/100 g), and bioavailable magnesium (~67 mg/100 g) and potassium (~500 mg/100 g) without chemical bleaching agents or synthetic additives.</li>
  <li><strong>100% Oil-Free Mechanical Misting:</strong> We reject post-bake palm oil sprays and maltodextrin binders. VEYANO utilizes an advanced mechanical misting process that adheres pure whole ground spices directly to the porous seed surface using physical principles alone, keeping our snacks completely free from added fats and reflux triggers.</li>
  <li><strong>Clean Real Food for Graceful Longevity:</strong> Supplying gentle prebiotic resistant starch, crisp texture that softens effortlessly during chewing, and clean cellular minerals, VEYANO makhana offers a trusted daily staple for adults over 50 seeking strength without digestive heaviness.</li>
</ul>

<hr style="border: 0; border-top: 1px solid #eee; margin: 3rem 0;" />

<h2>Frequently Asked Questions (Senior Nutrition, Sarcopenia, Digestion &amp; Makhana)</h2>
<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q1: Why does digesting heavy snacks and protein powders become harder after age 50?</h3>
  <p>A: After age 50, the stomach naturally produces slightly less hydrochloric acid (HCl) and digestive enzymes, slowing the breakdown of dense proteins and heavy frying oils. Ultra-processed protein isolates and palm-oil snacks linger in the stomach, causing fullness, gas, and acid reflux.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q2: How can older adults help prevent muscle loss (sarcopenia) without eating heavy meals?</h3>
  <p>A: Rather than relying on single large meals or sugary shakes, older adults benefit from spacing smaller portions of light, easily assimilated whole-food proteins and minerals across the day&mdash;such as dry-roasted makhana paired with sprouted lentils, roasted chana, or soaked peeled nuts&mdash;combined with regular resistance or walking movement.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q3: Is dry-roasted makhana gentle enough for sensitive senior digestion?</h3>
  <p>A: Yes. Dry-roasted makhana contains near-zero native fat and 0% added oil, clearing the stomach within 30 to 45 minutes without triggering reflux. Its crisp, airy structure softens immediately with saliva, while its Resistant Starch Type 2 acts as a smooth, non-irritating prebiotic for healthy bowel regularity.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q4: How does VEYANO season its roasted makhana without using refined oil sprays?</h3>
  <p>A: We use physical engineering instead of industrial chemistry shortcuts. At our Karnal processing center, our proprietary mechanical oil-free misting method binds pure whole spices directly to the porous seed surface, providing clean crunch and rich flavor without added oils or maltodextrin binders.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q5: Where can I order official VEYANO roasted makhana directly from the manufacturing source?</h3>
  <p>A: To ensure you receive small batches roasted fresh and shipped directly from our manufacturing floor, place orders exclusively through our official website at veyano.in. Ordering direct guarantees verified batch production, strict FSSAI compliance (No: 20826010000397), and fresh inventory free from middleman warehousing delays.</p>
</div>

<h2>Conclusion</h2>
<p>Physical strength, light digestion, and independent vitality after 50 are not built on chalky maltodextrin tins or refined tea-time biscuits. They grow out of consistent daily nourishment that respects mature digestive physiology&mdash;delivering clean plant proteins, gentle prebiotic resistant starches, and bioavailable magnesium and potassium inside whole, unadulterated foods. Stop letting hidden frying oils and synthetic fillers weigh down your family&rsquo;s health. Choose real food with transparent sourcing that works in harmony with every stage of life. By making VEYANO oil-free roasted makhana a daily staple at home, you give parents and elders clean, comforting crunch they genuinely enjoy&mdash;and the cellular nourishment needed to stay active and vibrant day after day.</p>

<hr style="border: 0; border-top: 1px solid #eee; margin: 3rem 0;" />

<h2>Internal Linking Optimization</h2>
<ul style="line-height: 1.8;">
  <li><strong>Silo Link 1 (Pediatric &amp; Family Tiffins):</strong> Discover how clean whole foods keep school-aged children focused without sugar crashes in <a href="blog-post.html?slug=healthy-school-tiffin-snacks-childhood-attention-makhana">The School Tiffin Glucose Rollercoaster: How Refined Biscuits and Packaged Juices Impair Childhood Attention and Focus</a>.</li>
  <li><strong>Silo Link 2 (Bone &amp; Skeletal Longevity):</strong> Learn how phosphorus, magnesium, and Vitamin K2 protect bone density after 50 in <a href="blog-post.html?slug=plant-based-calcium-absorption-phosphorus-magnesium-k2-makhana">Beyond Dairy Calcium: How Phosphorus, Magnesium, and Vitamin K2 Build Bone Density Without Arterial Calcification</a>.</li>
  <li><strong>Cross-Silo Link (Prebiotic Gut Health):</strong> Explore how Resistant Starch Type 2 fuels colonic butyrate synthesis in <a href="blog-post.html?slug=resistant-starch-type-2-colonocyte-health-butyrate-makhana">Resistant Starch Type 2 and Colonocyte Health: Fueling Butyrate Synthesis Without Postprandial Glucose Spikes</a>.</li>
  <li><strong>Cross-Silo Link (Food Transparency):</strong> Examine deceptive manufacturing techniques in our investigative report on <a href="blog-post.html?slug=maltodextrin-glycemic-spike-healthy-snacks-india">The Maltodextrin Trap: Why Your &ldquo;Healthy&rdquo; Snacks Spike Your Blood Sugar Faster Than Table Sugar</a>.</li>
</ul>

<div style="background: linear-gradient(135deg, #FF9900 0%, #FF6600 100%); padding: 3rem; border-radius: 16px; text-align: center; color: white; margin-top: 4rem; box-shadow: 0 10px 25px rgba(255, 153, 0, 0.25); font-family: 'Outfit', sans-serif;">
  <h3 style="margin-top: 0; font-size: 2rem; font-weight: 700; color: white; font-family: 'Outfit', sans-serif;">Democratizing Clean Snacking</h3>
  <p style="font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.95; max-width: 600px; margin-left: auto; margin-right: auto;">Demand real labels. Choose VEYANO Foods for honest, oil-free superfoods.</p>
  <a href="product.html" style="background: white; color: #FF6600; padding: 1.2rem 3rem; border-radius: 50px; text-decoration: none; font-weight: bold; font-size: 1.15rem; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: all 0.3s ease;">Shop Clean Roasted Makhana - ₹399</a>
</div>`;

const postObj = {
  id: crypto.randomUUID(),
  title: 'Sarcopenia and Digestive Efficiency After 50: Easy-to-Assimilate Plant Proteins and Gentle Prebiotic Fibers',
  slug: 'easy-to-digest-snacks-for-seniors-sarcopenia-makhana',
  content: content,
  image_url: './assets/seniors_sarcopenia_digestion_makhana.png',
  author: 'VEYANO Team',
  created_at: '2026-09-09T10:00:00+00:00'
};

async function execute() {
  console.log('1. Inserting into Supabase...');
  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
    const { data: sbData, error: sbError } = await supabase
      .from('blogs')
      .upsert([postObj], { onConflict: 'slug' })
      .select();
    if (sbError) {
      console.error('Supabase upsert error:', sbError);
    } else {
      console.log('✅ Supabase upsert successful:', sbData[0]?.slug);
    }
  } catch (err) {
    console.error('Supabase exception:', err.message);
  }

  console.log('2. Inserting into SQLite...');
  try {
    const existing = await Blog.findOne({ where: { slug: postObj.slug } });
    if (existing) {
      const updateData = { ...postObj };
      delete updateData.id;
      await existing.update(updateData);
      console.log('✅ SQLite updated existing record');
    } else {
      await Blog.create(postObj);
      console.log('✅ SQLite created record');
    }
  } catch (err) {
    console.error('SQLite error:', err.message);
  }

  console.log('3. Running generate_blogs_data.js...');
  require('./generate_blogs_data');
}

execute();
