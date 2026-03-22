// server/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Page = require('./models/Page');

// Paste the exact PAGES array from the static file here:
const PAGES = [
  {
    id: "aether-vrakas",
    title: "Aether Vrakas",
    kind: "character",
    summary: "Half‑Archer, half‑Valerian weapon who becomes Lord of the Provinces and Ilvar's only Heralder of Infinity.",
    tags: ["Butcher of the Alkian Navy","Lord of the Provinces","Infinity","Celestial Influence","Micuroa","Tiramis","Halo Herker","Hyta Vrakas","Aon Archer"],
    sections: {
      role: "Central protagonist of the quartet; begins as Sergas chained naval executioner and grows into a political, emotional and divine fulcrum tying Alkia, Lux and the Celestial Realm together.[file:14][file:15][file:11][file:12]",
      bio: "Born to Algera Archer and Canaan Vrakas, forced to execute them at the Podium of Judgement, then weaponised in Tiramis before exile to the Armed Federation of Lux.[file:14][file:15][file:11] Marries Halo Herker, fathers Hyta, loses Halo in an assassination and chases her soul into the Cerberian Domain.[file:14][file:12]",
      power: "Delayed Celestial Influence that manipulates Infinity itself, expressed through space‑warping, weightless movement and the sentient weapon Carver; overuse exhausts him brutally.[file:14][file:11][file:12]",
      relationships: [
        "Halo Herker — wife; teaches him joy and becomes his primary reason to live and later to bargain with Mara.[file:14][file:15][file:12]",
        "Hyta Vrakas — son; vessel of Inkor, triggering Aether's conflict with Zephyr and eventual role as Warden of Embodiments.[file:14][file:12]",
        "Aon Archer — uncle, mentor and sometimes handler; safeguards Aether but also weaponises him politically.[file:14][file:15][file:12]",
        "Vannia Rioh — lieutenant, emotional anchor and eventual lover, tied to Stoneheart lineage and Mara's succession.[file:14][file:12]",
        "Canaan Vrakas — father; their reconciliation shifts the Tiramis rebellion and frames the Archer confrontation.[file:15][file:11]"
      ],
      timeline: [
        "Year 200: introduced as chained naval weapon on Contested Waters, already infamous as 'Butcher'.[file:11]",
        "Podium of Judgement: forced to kill Algera and Canaan, vows to erase Alkia, leaves with Aon.[file:15]",
        "Tiramis Rebellion: helps overthrow Raon, reunites with Canaan, triggers Archer intervention.[file:15][file:11]",
        "Micuroa: crowned Lord of the Provinces, marries Halo, later loses her to assassination and stasis.[file:14][file:12]",
        "Cerberian Domain: hunts Mooncalves with Vannia, kills Varian, meets Mara and Lagonia, becomes Warden of Embodiments.[file:14][file:12]"
      ],
      notes: "Key tensions: guilt over kin‑killing, distrust of Embodiments, fear of emotional dependence (on Halo, then Vannia). Future arc aims him at Villi during the Second War of the Heralders.[file:14][file:12]"
    }
  },
  // … (add the rest of the objects exactly as they appear in the static file)
];

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log('✅ MongoDB connected for seeding');
    await Page.deleteMany(); // clear old data
    await Page.insertMany(PAGES);
    console.log('🌱 Seeded', PAGES.length, 'pages');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  });
