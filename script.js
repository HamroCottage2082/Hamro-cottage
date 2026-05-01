const googleMapsUrl = "https://www.google.com/maps?q=27.5559567,83.0527387";

const menuSections = [
  { title: "Chowmein", emoji: "🍜", keywords: ["chowmein", "chow mein", "noodle", "noodles"], items: [
    ["Plain Chowmein", 100, 60], ["Chicken Chowmein", 200, 100], ["Paneer Chowmein", 180, 100], ["Mushroom Chowmein", 200, 100], ["Mutton Chowmein", 250, 150], ["Egg Chowmein", 180, 100]
  ]},
  { title: "Mo:Mo", emoji: "🥟", keywords: ["momo", "mo mo", "mo:mo", "dumpling", "dumplings"], items: [
    ["Vegetable Mo:Mo", 120, 60], ["Vegetable C-Mo:Mo", 200, 120], ["Vegetable Mo:Mo Fry", 150, 80], ["Vegetable Jhol Mo:Mo", 160, 90], ["Chicken Mo:Mo", 150, 80], ["Chicken Mo:Mo Fry", 180, 100], ["Chicken C-Mo:Mo", 240, 130], ["Chicken Jhol Mo:Mo", 180, 100]
  ]},
  { title: "Chicken Specials", emoji: "🍗", keywords: ["chicken", "kukhura", "chilli", "sekuwa", "fried rice"], items: [
    ["Chicken Chilli", 340, 180], ["Chicken Fry / Roast", 250, 140], ["Chicken Lollipop", 250, 120], ["Chicken Tikka", 250, 130], ["Chicken Khaja Set", 340, 200], ["Chicken Leg Piece", 250, null], ["Chicken Taas", 280, 150], ["Chicken Taas Set", 340, 180], ["Chicken Fried Rice", 280, 150], ["Chicken Byal Sadeko", 220, 120], ["Chicken Fry Sekuwa", 280, 150], ["Chicken Sekuwa Poleko", 280, 150], ["Chicken Lollipop Chilli", 300, 170], ["Chicken Leg Piece Chilli", 320, null], ["Chicken Sausage per Piece", null, 60], ["Chicken Chhoila", 280, 150], ["Chicken Sausage Chilli per Piece", null, 80]
  ]},
  { title: "Fish", emoji: "🐟", keywords: ["fish", "macha", "prawn", "chips"], items: [["Fish Fry", 350, 180], ["Fish Gravy", 350, 180], ["Prawn Chips", 100, 60]]},
  { title: "Salad", emoji: "🥗", keywords: ["salad", "green", "fruit"], items: [["Green Salad", 100, 60], ["Fruit Salad", 200, 100]]},
  { title: "Sadeko Snacks", emoji: "🌶️", keywords: ["sadeko", "snack", "peanut", "bhatmas", "wai wai", "kaju"], items: [["Bhujia Peanut Sadeko", 100, 60], ["Chiura Peanut Sadeko", 100, 60], ["Peanut Sadeko", 100, 60], ["Wai Wai Sadeko", 50, null], ["Wai Wai Peanut Sadeko", 100, null], ["Bhatmas Sadeko", 100, 60], ["Kaju Fry Sadeko", 250, 150]]},
  { title: "Egg", emoji: "🍳", keywords: ["egg", "anda", "omelette", "boiled"], items: [["Omelette per Egg", null, 60], ["Boiled Egg per Egg", null, 50], ["Egg Fried Rice", 250, 140]]},
  { title: "Soup", emoji: "🍲", note: "Per bowl", keywords: ["soup", "jhol", "bowl"], items: [["Mushroom Soup", null, 80], ["Paneer Soup", null, 100], ["Chicken Soup", null, 120], ["Mixed Veg Soup", null, 120]]},
  { title: "Vegetarian", emoji: "🥦", keywords: ["veg", "vegetarian", "paneer", "mushroom", "fries", "pakoda"], items: [
    ["Mushroom Chilli", 280, 180], ["Mushroom Pakoda", 220, 120], ["Mushroom Fry Sekuwa", 250, 140], ["Mushroom Peanut Sadeko", 250, 140], ["Paneer Chilli", 280, 180], ["Paneer Pakoda", 220, 120], ["Paneer Fry Sekuwa", 250, 140], ["Paneer Byal Sadeko", 200, 100], ["Mixed Veg Pakoda", 110, 60], ["Plain Fried Rice", 200, 100], ["Paneer Fried Rice", 250, 150], ["Mushroom Fried Rice", 250, 150], ["Mixed Fried Rice", 300, 180], ["French Fries", 200, 100], ["French Fries Chilli", 250, 150]
  ]},
  { title: "Mutton", emoji: "🍖", keywords: ["mutton", "khasi", "taas", "bhutan", "gravy"], items: [["Mutton Gravy", 350, 190], ["Bhutan", 250, 140], ["Mutton Fry Sekuwa", 380, 190], ["Mutton Sekuwa Poleko", 380, 190], ["Mutton Taas", 350, 180], ["Mutton Taas Set", 380, 200], ["Bhutan Set", 280, 170]]}
];

function normalize(text) {
  return String(text).toLowerCase().replace(/mo[:\-\s]*mo/g, "momo").replace(/[^a-z0-9]+/g, " ").trim();
}

function price(value) {
  return value === null || value === undefined ? "—" : `Rs. ${value}`;
}

function filterMenu(query) {
  const q = normalize(query);
  if (!q) return menuSections;
  return menuSections.map(section => {
    const sectionText = normalize([section.title, ...(section.keywords || [])].join(" "));
    const sectionMatches = sectionText.includes(q);
    return {
      ...section,
      items: section.items.filter(item => sectionMatches || normalize(item[0]).includes(q))
    };
  }).filter(section => section.items.length > 0);
}

function renderMenu(sections) {
  const grid = document.getElementById("menuGrid");
  const noResults = document.getElementById("noResults");
  grid.innerHTML = "";
  noResults.hidden = sections.length !== 0;

  sections.forEach(section => {
    const card = document.createElement("section");
    card.className = "menu-card";

    const rows = section.items.map((item, index) => `
      <div class="menu-row">
        <span class="item-name">${item[0]}</span>
        <span class="item-price">${price(item[1])}</span>
        <span class="item-price half">${price(item[2])}</span>
      </div>
    `).join("");

    card.innerHTML = `
      <div class="menu-card-head">
        <div class="menu-title">
          <span class="menu-emoji">${section.emoji}</span>
          <div>
            <h3>${section.title}</h3>
            ${section.note ? `<p>${section.note}</p>` : ""}
          </div>
        </div>
        <div class="price-head"><span>Full</span><span>Half</span></div>
      </div>
      <div class="menu-items">${rows}</div>
    `;
    grid.appendChild(card);
  });
}

function runTests() {
  console.assert(price(100) === "Rs. 100", "price should format numbers");
  console.assert(price(null) === "—", "price should format null as dash");
  console.assert(filterMenu("momo")[0]?.title === "Mo:Mo", "momo should find Mo:Mo");
  console.assert(filterMenu("mo mo")[0]?.title === "Mo:Mo", "mo mo should find Mo:Mo");
  console.assert(filterMenu("mo:mo")[0]?.title === "Mo:Mo", "mo:mo should find Mo:Mo");
  console.assert(filterMenu("not-real-item").length === 0, "missing search should return no sections");
  console.assert(googleMapsUrl.includes("27.5559567,83.0527387"), "maps URL should include coordinates");
}

runTests();
renderMenu(menuSections);

document.getElementById("menuSearch").addEventListener("input", (event) => {
  renderMenu(filterMenu(event.target.value));
});
