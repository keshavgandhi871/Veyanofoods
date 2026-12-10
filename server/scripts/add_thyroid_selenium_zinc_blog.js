// server/scripts/add_thyroid_selenium_zinc_blog.js
const path = require('path');
const crypto = require('crypto');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');
const Blog = require('../models/Blog');

dotenv.config({ path: path.join(__dirname, '../.env') });

const content = `<p>Yesterday, on September 5, 2026, we explored skeletal mineral architecture, showing how calcium relies on phosphorus, magnesium, and Vitamin K2 to crystallize safely into bone hydroxyapatite rather than depositing inside arterial walls.</p>

<p>Today, on Sunday, September 6, 2026, we examine the master thermostat of human metabolic rate: Thyroid Hormone Conversion (T<sub>4</sub> to T<sub>3</sub>) and Trace Mineral Cofactors (Selenium, Zinc, and Iodine). We are breaking down how selenoprotein deiodinase enzymes activate metabolic hormone signaling inside peripheral tissues, why ultra-processed soy isolates, brominated flours, and oxidized vegetable oils disrupt thyroid receptor sensitivity, and how oil-free whole foods like dry-roasted makhana and whole seeds sustain steady cellular thermogenesis.</p>

<p>Across urban clinics and households in India, subclinical hypothyroidism and sluggish metabolic symptoms have become remarkably widespread. Individuals report persistent afternoon fatigue, unexplained weight plateaus, dry skin, thinning hair, and sensitivity to cold&mdash;even when standard blood tests show Thyroid Stimulating Hormone (TSH) sitting inside broad laboratory reference ranges.</p>

<p>To boost energy and metabolism, many turn to extreme diets, raw cruciferous juice cleanses, or synthetic over-the-counter &ldquo;thyroid booster&rdquo; capsules packed with isolated stimulants.</p>

<p>Yet, these harsh shortcuts frequently backfire: aggressive calorie restriction spikes cortisol, which actively blocks thyroid hormone activation and slows resting metabolic rate even further.</p>

<p>This raises a crucial endocrine question: <em>&ldquo;Why can you experience classic hypothyroid fatigue and slow metabolism even when basic TSH numbers look normal? Which specific trace minerals are required to convert inactive thyroid hormone into its active cellular form?&rdquo;</em></p>

<p>At VEYANO Foods, our foundational benchmark is uncompromising biological clarity. Your thyroid gland produces primarily inactive storage hormone (T<sub>4</sub>); your metabolic rate depends on peripheral conversion into active triiodothyronine (T<sub>3</sub>) inside the liver, kidneys, and gut. That enzymatic conversion cannot proceed without bioavailable selenium and zinc, and it falters rapidly when ultra-processed snacks flood the liver with oxidized seed oils, refined sugars, and chemical additives.</p>

<p>To protect cellular thermogenesis, sustain steady metabolic energy, and support endocrine balance, you must understand deiodinase biochemistry and anchor your daily snacking to clean, oil-free Real Food foundations.</p>

<h2>The Biological Reality: Deiodinase Enzymes and the T<sub>4</sub>-to-T<sub>3</sub> Activation Switch</h2>
<p>The thyroid gland synthesizes roughly 80% to 90% thyroxine (T<sub>4</sub>)&mdash;a pro-hormone containing four iodine atoms&mdash;and only 10% to 20% active triiodothyronine (T<sub>3</sub>). To ignite mitochondrial ATP production and cellular thermogenesis, peripheral tissues must cleave one iodine atom from T<sub>4</sub> using selenium-dependent enzymes:</p>

<div style="background: #fdfdfd; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin: 2rem 0; font-family: monospace; white-space: pre; overflow-x: auto; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); line-height: 1.4; color: #2d3748;">
              ┌────────────────────────────────────────┐
              │    THYROID HORMONE ACTIVATION PATH     │
              └───────────────────┬────────────────────┘
                                  │
         ┌────────────────________┴________────────────────┐
         ▼                                                 ▼
 ❌ Ultra-Processed Snacks &amp; Crash Dieting         🟢 Trace Mineral Whole Foods (Makhana + Seeds)
 (Oxidized Palm Oil, Refined Sugar, Soy Isolates)  (Selenium + Zinc + Magnesium + Low-GI Carbs)
 Elevates Cortisol &amp; Hepatic Inflammation          Fuels Selenoprotein D1/D2 Deiodinase Enzymes
 ➔ Shunts T4 Into Inactive Reverse T3 (rT3)        ➔ Converts T4 Into Active T3 &amp; Ignites Metabolism
</div>

<h3>1. Selenium and the Deiodinase Enzyme Family (D1 and D2)</h3>
<p>The enzymes responsible for converting T<sub>4</sub> into metabolically active T<sub>3</sub>&mdash;iodothyronine deiodinases Type 1 (D1) and Type 2 (D2)&mdash;are selenoproteins. Each enzyme contains a rare amino acid, selenocysteine, at its active catalytic core. Furthermore, the thyroid gland holds the highest concentration of selenium per gram of tissue in the entire human body, using glutathione peroxidase (GPx) to neutralize hydrogen peroxide free radicals generated during hormone synthesis.</p>

<h3>2. Zinc: Activating TSH Signaling and Nuclear T<sub>3</sub> Receptors</h3>
<p>Zinc plays a dual role in thyroid physiology. First, it is required for the synthesis of Thyrotropin-Releasing Hormone (TRH) in the hypothalamus. Second, inside target cells across muscle, brain, and adipose tissue, zinc forms the structural &ldquo;zinc-finger&rdquo; proteins of nuclear thyroid hormone receptors&mdash;allowing active T<sub>3</sub> to bind to DNA and switch on metabolic genes. Without adequate zinc, circulating T<sub>3</sub> struggles to communicate with cells.</p>

<h3>3. Why Stress and Crash Dieting Create Reverse T<sub>3</sub> (rT<sub>3</sub>)</h3>
<p>When individuals skip meals, eat high-sugar snacks that trigger cortisol rebounds, or overload the liver with oxidized frying oils, Type 3 deiodinase (D3) upregulates&mdash;converting T<sub>4</sub> into Reverse T<sub>3</sub> (rT<sub>3</sub>), an inactive mirror-image molecule that plugs thyroid receptors without stimulating metabolism. Steady, low-glycemic whole-food nourishment keeps cortisol calm and favors active T<sub>3</sub> production.</p>

<h2>Comparative Architecture: Endocrine &amp; Trace-Mineral Food Sources</h2>
<p style="font-size: 0.9rem; color: #718096; font-style: italic;">Note: Nutrient figures below reflect typical reference ranges per 100 g of food or standard daily serving; actual trace-mineral levels vary significantly based on regional soil selenium and zinc concentrations.</p>

<div style="overflow-x: auto; margin: 2rem 0;">
  <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
    <thead>
      <tr style="background-color: #f7fafc; border-bottom: 2px solid #edf2f7;">
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Endocrine &amp; Metabolic Metric</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">VEYANO Dry-Roasted Whole Makhana</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Pumpkin Seeds, Chana &amp; Brazil Nuts</th>
        <th style="padding: 12px 16px; font-weight: 600; color: #2d3748;">Ultra-Processed &ldquo;Diet&rdquo; Namkeen / Soy Puffs</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Trace Mineral &amp; Cofactor Support</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Bioavailable Zinc, Magnesium (~67 mg), K (~500 mg)</td>
        <td style="padding: 12px 16px; color: #38a169;">Rich Zinc (~7.5 mg in pumpkin seeds), Selenium</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Stripped during industrial grain refining</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Glycemic Impact on T<sub>4</sub> &rarr; T<sub>3</sub></td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Low GI (37&ndash;45; prevents cortisol-driven rT<sub>3</sub>)</td>
        <td style="padding: 12px 16px; color: #38a169;">Very Low GI (Steady insulin-glucagon tone)</td>
        <td style="padding: 12px 16px; color: #e53e3e;">High GI (Spikes insulin &amp; rebound cortisol)</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Hepatic Conversion Environment</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Zero hepatic lipid strain (Near-zero fat)</td>
        <td style="padding: 12px 16px; color: #38a169;">Clean whole-seed fats &amp; antioxidants</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Oxidized palm oil promotes hepatic inflammation</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Endocrine Disruptor Exposure</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">0% Chemical Additives, 0% Solvent Isolates</td>
        <td style="padding: 12px 16px; color: #38a169;">0% (When raw, non-GMO, and unroasted in oil)</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Hexane-extracted soy meal, synthetic emulsifiers</td>
      </tr>
      <tr style="border-bottom: 1px solid #edf2f7;">
        <td style="padding: 12px 16px; font-weight: 600;">Gastric Transit &amp; Comfort</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">Ultra-light; clears stomach in 30&ndash;45 mins</td>
        <td style="padding: 12px 16px; color: #3182ce;">Calorie-dense; ideal in measured 15&ndash;20 g portions</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Heavy, sluggish, promotes gut dysbiosis</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-weight: 600;">Industrial Oil &amp; Binders</td>
        <td style="padding: 12px 16px; color: #38a169; font-weight: 600;">0% Added Palm Oil, 0% Maltodextrin</td>
        <td style="padding: 12px 16px; color: #38a169;">None when minimally processed</td>
        <td style="padding: 12px 16px; color: #e53e3e;">Refined palm olein, MSG, silicon dioxide</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>3 Pillars of Thyroid-Supportive Daily Snacking</h2>
<p>To protect peripheral T<sub>4</sub>-to-T<sub>3</sub> conversion and support clean cellular metabolism without relying on harsh stimulants, align your daily eating habits with three physiological principles:</p>

<div style="background: #fdfdfd; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; margin: 2rem 0; font-family: monospace; white-space: pre; overflow-x: auto; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); line-height: 1.4; color: #2d3748;">
               ┌────────────────────────────────────────┐
               │     ENDOCRINE METABOLIC BENCHMARK      │
               └───────────────────┬────────────────────┘
                                   │
         ┌─────────────────────────┴─────────────────────────┐
         ▼                                                   ▼
 ❌ Commercial &ldquo;Metabolism&rdquo; Crackers &amp; Soy Crisps    🟢 The Sovereign Whole-Food Protocol
 • Hexane-Extracted Soy Meal + Palm Oil Sprays       • Whole Aquatic Seeds (Dry-Roasted Makhana)
 • Refined Starches Spike Cortisol &amp; Reverse T3      • 100% Oil-Free Mechanical Seasoning Adhesion
 • Emulsifiers Impair Gut-Thyroid T3 Activation      • Pair with Pumpkin Seeds &amp; Chana for Zinc/Se
</div>

<h3>1. Support the Liver&ndash;Gut Axis Where T<sub>3</sub> Activation Occurs</h3>
<p>Roughly 60% of peripheral T<sub>4</sub>-to-T<sub>3</sub> conversion takes place in the liver, while another 20% occurs in the gastrointestinal tract via beneficial gut bacteria that express sulfatase enzymes. Eating snacks fried or misted with refined palm oil burdens hepatic cells with oxidized fatty acids, while synthetic emulsifiers erode the gut mucus layer. Keeping daily snacks 100% oil-free and rich in prebiotic resistant starch (such as dry-roasted makhana) preserves both hepatic and enteric thyroid conversion.</p>

<h3>2. Pair Slow-Releasing Whole Carbs with Zinc and Selenium</h3>
<p>Strict zero-carbohydrate crash diets frequently lower active T<sub>3</sub> levels because insulin plays a permissive role in hepatic D1 deiodinase activity. Conversely, refined sugar spikes trigger cortisol and Reverse T<sub>3</sub>. A 30 g&ndash;40 g afternoon bowl of oil-free dry-roasted makhana paired with a small sprinkle of raw pumpkin seeds or roasted chana delivers gentle, low-GI complex carbohydrates alongside bioavailable zinc, magnesium, and potassium.</p>

<h3>3. Avoid Chemically Extracted Soy Isolates and Brominated Flours</h3>
<p>While whole fermented soy foods consumed in moderation fit cleanly into balanced diets, ultra-processed snacks packed with concentrated soy protein isolate (SPI) and refined wheat flours treated with industrial conditioners can interfere with thyroid peroxidase activity and mineral uptake when iodine or selenium status is marginal. Stick to intact, single-origin whole foods.</p>

<p style="text-align: center; margin: 2.5rem 0;">
  <img src="./assets/thyroid_selenium_zinc_makhana.png" alt="Selenium zinc iodine thyroid conversion T4 to T3 VEYANO Plain 200g roasted makhana" style="max-width: 100%; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.12);" />
</p>

<h2>Unmasking Deceptive &ldquo;Metabolism-Boosting Snack&rdquo; Market Loops</h2>
<p>As thyroid awareness and weight-management searches grow across India, packaged food brands increasingly market afternoon snacks with metabolism-boosting claims:</p>

<ul>
  <li><strong>The &ldquo;High-Protein Soya Diet Puff&rdquo; Illusion:</strong> Front wrappers advertise &ldquo;Boosts Metabolism &amp; Burns Fat&rdquo; alongside images of fitness athletes. Checking the back ingredient deck typically exposes defatted hexane-washed soy flour, refined corn grits, and refined palm olein oil coated in synthetic spice dust. These oxidized lipids and denatured proteins promote gut inflammation rather than clean thyroid conversion.</li>
  <li><strong>The &ldquo;Green Tea &amp; Herb Digestive Cookie&rdquo; Trap:</strong> Many commercial biscuits add trace green tea extract to a base of refined wheat flour (maida), invert sugar syrup, and palm oil, claiming to &ldquo;ignite metabolism.&rdquo; In reality, the sugar-and-fat load triggers insulin spikes and hepatic triglyceride storage while delivering negligible active catechins or trace minerals.</li>
</ul>

<h2>The VEYANO Standard: Pure Aquatic Seeds, Zero Industrial Compromise</h2>
<p>At VEYANO Foods, our operational ethos is grounded in biological integrity: We help every reader and customer decode modern food processing, understand human endocrine and cellular biochemistry, and nourish their bodies with pure, unadulterated real food. We refuse to build products using solvent-extracted isolates, refined flours, or industrial oil sprays.</p>

<p>Operating directly from our dedicated production facility in Karnal, Haryana, under active FSSAI License No: 20826010000397, we craft our signature Dry-Roasted Makhana lines with absolute integrity:</p>

<ul>
  <li><strong>Single-Origin Aquatic Purity:</strong> We source unadulterated water lily seeds directly from certified wetland ecosystems, preserving their native trace minerals, potassium (~500 mg/100 g), magnesium (~67 mg/100 g), and low Glycemic Index (GI 37&ndash;45) without chemical bleaching agents or synthetic additives.</li>
  <li><strong>100% Oil-Free Mechanical Misting:</strong> We reject post-bake palm oil sprays and maltodextrin binders. VEYANO utilizes an advanced mechanical misting process that adheres pure whole ground spices directly to the porous seed surface using physical principles alone, keeping our snacks completely free from added fats.</li>
  <li><strong>Clean Real Food for Steady Endocrine Balance:</strong> Supplying volumetric crunch, gentle prebiotic fiber, and effortless liver-friendly digestibility, VEYANO makhana offers a clean, uncompromised snack foundation that supports healthy metabolic rate and steady daily energy.</li>
</ul>

<hr style="border: 0; border-top: 1px solid #eee; margin: 3rem 0;" />

<h2>Frequently Asked Questions (Thyroid Conversion, Selenium, Zinc &amp; Makhana)</h2>
<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q1: Why can someone have low-thyroid symptoms like fatigue and cold hands even with normal TSH results?</h3>
  <p>A: Standard TSH tests measure pituitary signaling rather than how efficiently peripheral tissues convert inactive T<sub>4</sub> into active T<sub>3</sub>. Nutrient deficiencies in selenium or zinc, high cortisol from crash dieting, or liver inflammation from oxidized seed oils can shunt T<sub>4</sub> into inactive Reverse T<sub>3</sub> (rT<sub>3</sub>), slowing cellular metabolism even when TSH looks normal.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q2: How do selenium and zinc support thyroid hormone activation?</h3>
  <p>A: Selenium is an essential component of the deiodinase enzymes (D1 and D2) that remove an iodine atom from T<sub>4</sub> to create active T<sub>3</sub>, and it protects the thyroid gland from oxidative stress. Zinc supports hypothalamic TRH signaling and forms the zinc-finger structure of nuclear thyroid receptors so active T<sub>3</sub> can enter cells and regulate metabolism.</p>
</div>

<div style="margin-bottom: 2rem;">
  <h3 style="font-size: 1.15rem; color: #1a202c; margin-bottom: 0.5rem;">Q3: How does dry-roasted makhana fit into a thyroid-supportive diet?</h3>
  <p>A: Dry-roasted makhana is 100% oil-free, gluten-free, and naturally low-GI (37&ndash;45), meaning it provides steady complex carbohydrates without spiking cortisol or burdening the liver with oxidized fats. It also supplies bioavailable magnesium, potassium, and trace minerals that support gut and liver health&mdash;the primary sites where T<sub>4</sub> converts into T<sub>3</sub>.</p>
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
<p>A vibrant metabolic rate, steady body temperature, and clear daily energy are not built on harsh stimulant supplements or restrictive crash diets that spike cortisol. They grow out of consistent daily nourishment that supplies your liver, gut, and endocrine system with bioavailable trace minerals, clean complex carbohydrates, and unoxidized whole foods. Stop letting ultra-processed snacks and hidden frying oils interfere with your body&rsquo;s natural hormone conversion. Choose real food with transparent sourcing that works in harmony with your internal biology. By anchoring your daily snacking to the oil-free purity of VEYANO roasted makhana alongside mineral-rich seeds and pulses, you give your metabolism the clean, steady support it needs to thrive day after day.</p>

<hr style="border: 0; border-top: 1px solid #eee; margin: 3rem 0;" />

<h2>Internal Linking Optimization</h2>
<ul style="line-height: 1.8;">
  <li><strong>Silo Link 1 (Bone &amp; Mineral Synergy):</strong> Discover how calcium, phosphorus, magnesium, and Vitamin K2 build strong bones safely in <a href="blog-post.html?slug=plant-based-calcium-absorption-phosphorus-magnesium-k2-makhana">Beyond Dairy Calcium: How Phosphorus, Magnesium, and Vitamin K2 Build Bone Density Without Arterial Calcification</a>.</li>
  <li><strong>Silo Link 2 (Stress &amp; Endocrinology):</strong> Learn how afternoon sugar snacks trigger evening cortisol surges in <a href="blog-post.html?slug=foods-to-lower-cortisol-naturally-insulin-loop-makhana">The Cortisol-Insulin Loop: How 4:00 PM Refined Sugar Snacks Trigger Evening Anxiety and Visceral Fat Storage</a>.</li>
  <li><strong>Cross-Silo Link (Botanicals &amp; Longevity):</strong> Explore whole-plant trace minerals and antioxidants in <a href="blog-post.html?slug=moringa-powder-benefits-cellular-longevity-makhana">Moringa Oleifera and Cellular Longevity: Sourcing Bioavailable Polyphenols and Trace Minerals Without Synthetic Fortification</a>.</li>
  <li><strong>Cross-Silo Link (Food Transparency):</strong> Examine deceptive manufacturing techniques in our investigative report on <a href="blog-post.html?slug=maltodextrin-glycemic-spike-healthy-snacks-india">The Maltodextrin Trap: Why Your &ldquo;Healthy&rdquo; Snacks Spike Your Blood Sugar Faster Than Table Sugar</a>.</li>
</ul>

<div style="background: linear-gradient(135deg, #FF9900 0%, #FF6600 100%); padding: 3rem; border-radius: 16px; text-align: center; color: white; margin-top: 4rem; box-shadow: 0 10px 25px rgba(255, 153, 0, 0.25); font-family: 'Outfit', sans-serif;">
  <h3 style="margin-top: 0; font-size: 2rem; font-weight: 700; color: white; font-family: 'Outfit', sans-serif;">Democratizing Clean Snacking</h3>
  <p style="font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.95; max-width: 600px; margin-left: auto; margin-right: auto;">Demand real labels. Choose VEYANO Foods for honest, oil-free superfoods.</p>
  <a href="product.html" style="background: white; color: #FF6600; padding: 1.2rem 3rem; border-radius: 50px; text-decoration: none; font-weight: bold; font-size: 1.15rem; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: all 0.3s ease;">Shop Clean Roasted Makhana - ₹399</a>
</div>`;

const postObj = {
  id: crypto.randomUUID(),
  title: 'Selenium, Zinc, and Iodine: Protecting Thyroid Hormone Conversion (T4 to T3) from Ultra-Processed Goitrogens',
  slug: 'selenium-zinc-foods-for-thyroid-conversion-t4-t3-makhana',
  content: content,
  image_url: './assets/thyroid_selenium_zinc_makhana.png',
  author: 'VEYANO Team',
  created_at: '2026-09-06T10:00:00+00:00'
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
