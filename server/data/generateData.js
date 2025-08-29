const fs = require('fs');

const localities = [
  // Chennai
  "Anna Nagar", "T. Nagar", "Nungambakkam", "Adyar", "Velachery", "Porur", "Pallikaranai", "OMR", "Medavakkam", "Guindy",
  // Coimbatore
  "Race Course", "Gandhipuram", "Uppilipalayam", "Ramanathapuram", "Vellalur", "Sitra", "Kuniyamuthur",
  // Madurai
  "Vandiyur", "Koodal Nagar", "Anna Nagar", "Yanaikkal", "Kattapuli Nagar",
  // Trichy (Tiruchirappalli)
  "Srirangam", "Lalgudi", "Thillainagar", "Cantonment", "Golden Rock",
  // Salem
  "Ammapet", "Shevapet", "Fairlands", "Kondalampatti",
  // Tirunelveli
  "Palayamkottai", "Tirunelveli", "Melapalayam",
  // Erode
  "Bharathiyar Nagar", "Periyar Nagar", "Surampatti",
  // Vellore
  "Katpadi", "Gandhinagar", "Kamaraj Nagar",
  // Thanjavur
  "Thiruvaiyaru", "Vaidyanathapuram", "Ariyakudi"
];

const names = {
  Planner: ["Royal Weddings", "Blissful Events", "Celebrate Right", "Fiesta Planners", "Dream Day Events", "Elegant Affairs", "Mangal Deep Events", "Urban Wed", "The Wedding Project", "Saffron Events"],
  Photographer: ["SnapVilla", "LensCraft", "ShutterJoy", "Focus Point", "Pixel Perfect", "Vision Studio", "Frame Magic"],
  "Food & Catering": [
    "Royal Banquet",
    "Taste of India",
    "Spice Garden",
    "Delicious Moments",
    "Gourmet Feast",
    "Nalpakam Caterers",
    "Sangeetha Caterers",
    "A2B Caterers"
  ],
  Makeup: ["GlamourPond", "Belleza", "Flawless Faces", "Makeup Magic", "Aura Beauty", "Bridal Glow", "Chic Looks"],
  Decoration: ["Bloom & Co", "Fiesta Decor", "Ornate Events", "Floral Dreams", "Decorify", "Event Aura", "Grand Touch"],
  Outfits: ["Bridal Vogue", "Royal Attire", "Saree Studio", "Tux & Gown", "Ethnic Elegance", "Velvet Closet", "Wedding Drapes"],
  "Car Rental": ["Luxury Rides", "Elite Wheels", "Royal Fleet", "Shaheen Motors", "Velvet Drive", "King's Car", "Star Rides"],
  Venue: ["Grand Ballroom", "Sky Garden", "Heritage Lawns", "Crystal Pavilion", "Zenith Hall", "Palm Grove", "Royal Palace"]
};

// ✅ Cleaned & Unique Category-Specific Images (no spaces, working URLs)
const categoryImages = {
  Planner: [
    "https://www.bmpwedding.co.in/storage/app/public/uploads/blog/Luxury%20Wedding%20Planner%20in%20Delhi.jpg",
    "https://www.thetamarindtree.in/wp-content/uploads/2024/09/SAL04106-1500x1000.jpg",
    "https://www.thetamarindtree.in/wp-content/uploads/2024/10/449838272_18446822863033985_8597910414876712845_n.jpg"
  ],
  Photographer: [
    "https://img.weddingbazaar.com/shaadisaga_production/photos/pictures/004/303/203/new_medium/Sutej_Pannu.jpg?1657270773",
    "https://i.pinimg.com/736x/2d/85/aa/2d85aa4fea7dd266f98d26f44967899c.jpg",
    "https://i.pinimg.com/736x/d2/1d/a0/d21da0685c3e108d0535c206c7942696.jpg"
  ],
  Makeup: [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr5S1nnPZPy3-8wfRBkWJt-3ERB3e00WT9AA&s",
    "https://yesmadam.com/blog/wp-content/uploads/2021/12/5-3.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-vwfC-pT4AzauNYOlK7iIt2cdDi9t5NZZjQ&s"
  ],
  Decoration: [
    "https://images.pexels.com/photos/4495641/pexels-photo-4495641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://images.pexels.com/photos/1819239/pexels-photo-1819239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    "https://dst-international.com/wp-content/uploads/2020/06/Modern-Contemporary-Wedding-Reception-Stage-Frames.jpg"
  ],
  Outfits: [
    "https://cdn.rajwadi.com/image/cache/data-2024/silk-red-a-line-lehenga-choli-53057-800x1100.jpg",
    "https://weddingsecrets.in/wp-content/uploads/2024/07/s1-2.jpeg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_uT9GIEyNqzAoiRrcj2x5BPN8DRAQbljaOA&s"
  ],
" Car Rental":   [
    "https://vintagecarforwedding.com/wp-content/uploads/2021/06/Honeyview__LAK8572-2.jpg",
    "https://vintagecarforwedding.com/wp-content/uploads/2021/06/Honeyview__LAK8572-2.jpg",
    "https://vintagecarforwedding.com/wp-content/uploads/2021/06/Honeyview__LAK8572-2.jpg"
  ],
  "Food & Catering": [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA1NxNAiMOp2sv4G6i7CUJ8y9S2ZKE3Urk6g&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA1NxNAiMOp2sv4G6i7CUJ8y9S2ZKE3Urk6g&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA1NxNAiMOp2sv4G6i7CUJ8y9S2ZKE3Urk6g&s"
],
  Venue:
   [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvl8eUp1siqm-4JNKdNo6mnwiNNXZPUXQetA&s",
    "https://www.partyvillas.in/blog/wp-content/uploads/2024/11/jan2623_15_458242-170057506849347-1.jpeg",
    "https://www.diwas.in/wp-content/uploads/2015/08/DWV-JAIPUR-01.jpg"
  ]
};

const data = [];

// ✅ Helper: Get random item from array
function getRandom(arr) {
  if (!arr || arr.length === 0) {
    return "https://via.placeholder.com/300x200.png?text=No+Image";
  }
  return arr[Math.floor(Math.random() * arr.length)].trim();
}

function generatePhone() {
  const num = '9' + Math.floor(Math.random() * 900000000 + 100000000);
  return `+91 ${num.slice(0,5)} ${num.slice(5)}`;
}

// 779 Wedding Planners
for (let i = 1; i <= 779; i++) {
  const locality = localities[Math.floor(Math.random() * localities.length)];
  const plannerName = `${names.Planner[Math.floor(Math.random() * names.Planner.length)]} ${i <= 20 ? "" : "Events"}`;
  const cleanName = plannerName.toLowerCase().replace(/\s+/g, '');

  data.push({
    name: plannerName,
    type: "Planner",
    locality,
    contact: {
      phone: generatePhone(),
      email: `${cleanName}@vendor.com`,
      whatsapp: generatePhone(),
      website: Math.random() > 0.5 ? `https://www.${cleanName}.com` : null
    },
    price: Math.floor(Math.random() * 200000) + 100000,
    startingPrice: Math.floor(Math.random() * 100000) + 50000,
    rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
    reviews: Math.floor(Math.random() * 300) + 10,
    hasAward: Math.random() > 0.7,
    image: getRandom(categoryImages.Planner).trim(),
    tagline: "Creating dream weddings with perfection",
    services: ["Full Planning", "Design", "Coordination", "Partial Planning"].sort(() => 0.5 - Math.random()).slice(0, 2),
    weddingsDone: Math.floor(Math.random() * 200) + 10
  });
}

// Add 150 of each other service
Object.keys(names).forEach(type => {
  if (type === "Planner") return;
  for (let i = 0; i < 150; i++) {
    const serviceName = `${names[type][Math.floor(Math.random() * names[type].length)]} ${type}`;
    const cleanName = serviceName.toLowerCase().replace(/\s+/g, '');

    data.push({
      name: serviceName,
      type,
      locality: localities[Math.floor(Math.random() * localities.length)],
      contact: {
        phone: generatePhone(),
        email: `${cleanName}@vendor.com`,
        whatsapp: generatePhone(),
        website: Math.random() > 0.5 ? `https://www.${cleanName}.com` : null
      },
      price: Math.floor(Math.random() * 300000) + 20000,
      startingPrice: Math.floor(Math.random() * 100000) + 20000,
      rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
      reviews: Math.floor(Math.random() * 250) + 5,
      hasAward: Math.random() > 0.6,
      image: getRandom(categoryImages[type]).trim(),
      tagline: `Top ${type} in Tamil Nadu`
    });
  }
});

// Write to file
fs.writeFileSync('server/data/vendors.json', JSON.stringify(data, null, 2));
console.log(`✅ Generated ${data.length} vendors (779 Planners + others)`);