// =====================================================
// House Finder - Househunting.js
// Works with House_Hunting.html (IDs: Estate, Search, Locations,
// Bedrooms, SortPrice, Reset, apartment-container)
// =====================================================

// ---------- 1. DATA ----------
const apartments = [
  { id: 1, Estate: "Amber Court", location: "KITENGELA", bedrooms: "1 Bedroom", price: 14500, image: "images/ambercourt.jpeg" },
  { id: 2, Estate: "Sapphire Suites", location: "RUAKA", bedrooms: "Bedsitter", price: 11000, image: "images/sapphiresuites.jpeg" },
  { id: 3, Estate: "Gachororo Gardens", location: "JUJA", bedrooms: "2 Bedrooms", price: 19000, image: "images/gachororogardens.jpeg" },
  { id: 4, Estate: "Rosewood Suites", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 47500, image: "images/rosewoodsuites.jpeg" },
  { id: 5, Estate: "Falcon Court", location: "KASARANI", bedrooms: "Bedsitter", price: 12000, image: "images/falconcourt.jpeg" },
  { id: 6, Estate: "Kingfisher Apartments", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/kingfisherapartments.jpeg" },
  { id: 7, Estate: "Diamond Court", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/diamondcourt.jpeg" },
  { id: 8, Estate: "Blue Gum Residency", location: "JUJA", bedrooms: "1 Bedroom", price: 16500, image: "images/bluegumresidency.jpeg" },
  { id: 9, Estate: "Clay City Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/claycitycourt.jpeg" },
  { id: 10, Estate: "Lotus Residency", location: "RUIRU", bedrooms: "2 Bedrooms", price: 21000, image: "images/lotusresidency.jpeg" },
  { id: 11, Estate: "Highpoint Residency", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/highpointresidency.jpeg" },
  { id: 12, Estate: "Valley Arcade Flats", location: "KILIMANI", bedrooms: "1 Bedroom", price: 29500, image: "images/valleyarcadeflats.jpeg" },
  { id: 13, Estate: "Ruaka Gardens", location: "RUAKA", bedrooms: "Bedsitter", price: 12500, image: "images/ruakagardens.jpeg" },
  { id: 14, Estate: "Kenyatta Road Court", location: "JUJA", bedrooms: "1 Bedroom", price: 14000, image: "images/kenyattaroadcourt.jpeg" },
  { id: 15, Estate: "Zebra Crossing Apartments", location: "KITENGELA", bedrooms: "Bedsitter", price: 7500, image: "images/zebracrossingapartments.jpeg" },
  { id: 16, Estate: "Yaya Court", location: "KILIMANI", bedrooms: "Bedsitter", price: 18000, image: "images/yayacourt.jpeg" },
  { id: 17, Estate: "Golden Acres", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/goldenacres.jpeg" },
  { id: 18, Estate: "Bluehills Residency", location: "RUAKA", bedrooms: "Bedsitter", price: 13000, image: "images/bluehillsresidency.jpeg" },
  { id: 19, Estate: "Ngong Road Court", location: "KILIMANI", bedrooms: "1 Bedroom", price: 35000, image: "images/ngongroadcourt.jpeg" },
  { id: 20, Estate: "Athi View", location: "KITENGELA", bedrooms: "Bedsitter", price: 8500, image: "images/athiview.jpeg" },
  { id: 21, Estate: "Juja Palms", location: "JUJA", bedrooms: "2 Bedrooms", price: 21000, image: "images/jujapalms.jpeg" },
  { id: 22, Estate: "Meadow Lane", location: "KITENGELA", bedrooms: "Bedsitter", price: 9000, image: "images/meadowlane.jpeg" },
  { id: 23, Estate: "Stadium View", location: "KASARANI", bedrooms: "1 Bedroom", price: 16500, image: "images/stadiumview.jpeg" },
  { id: 24, Estate: "Moonlight Residency", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 19500, image: "images/moonlightresidency.jpeg" },
  { id: 25, Estate: "Dawn Ridge", location: "RUIRU", bedrooms: "Bedsitter", price: 10500, image: "images/dawnridge.jpeg" },
  { id: 26, Estate: "Garden Estate Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 20500, image: "images/gardenestatecourt.jpeg" },
  { id: 27, Estate: "Jade Park", location: "RUAKA", bedrooms: "1 Bedroom", price: 18500, image: "images/jadepark.jpeg" },
  { id: 28, Estate: "Baobab Terrace", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 43000, image: "images/baobabterrace.jpeg" },
  { id: 29, Estate: "Pinnacle Place", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/pinnacleplace.jpeg" },
  { id: 30, Estate: "Starlight Apartments", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 33000, image: "images/starlightapartments.jpeg" },
  { id: 31, Estate: "Lavender Place", location: "RUAKA", bedrooms: "Bedsitter", price: 12000, image: "images/lavenderplace.jpeg" },
  { id: 32, Estate: "Bypass Heights", location: "RUIRU", bedrooms: "2 Bedrooms", price: 25500, image: "images/bypassheights.jpeg" },
  { id: 33, Estate: "Kitengela Springs", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/kitengelasprings.jpeg" },
  { id: 34, Estate: "Tamarind Court", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/tamarindcourt.jpeg" },
  { id: 35, Estate: "Two Rivers View", location: "RUAKA", bedrooms: "2 Bedrooms", price: 25000, image: "images/tworiversview.jpeg" },
  { id: 36, Estate: "Namanga Road Flats", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 21000, image: "images/namangaroadflats.jpeg" },
  { id: 37, Estate: "Hillcrest Residency", location: "RUIRU", bedrooms: "1 Bedroom", price: 13500, image: "images/hillcrestresidency.jpeg" },
  { id: 38, Estate: "Safari View", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/safariview.jpeg" },
  { id: 39, Estate: "Silver Oaks", location: "JUJA", bedrooms: "1 Bedroom", price: 17500, image: "images/silveroaks.jpeg" },
  { id: 40, Estate: "Kamiti View", location: "RUIRU", bedrooms: "2 Bedrooms", price: 23500, image: "images/kamitiview.jpeg" },
  { id: 41, Estate: "Fairview Terrace", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 12500, image: "images/fairviewterrace.jpeg" },
  { id: 42, Estate: "Olive Grove", location: "KITENGELA", bedrooms: "Bedsitter", price: 8500, image: "images/olivegrove.jpeg" },
  { id: 43, Estate: "The Palms Kilimani", location: "KILIMANI", bedrooms: "Bedsitter", price: 18000, image: "images/thepalmskilimani.jpeg" },
  { id: 44, Estate: "Hazel Heights", location: "RUAKA", bedrooms: "2 Bedrooms", price: 30500, image: "images/hazelheights.jpeg" },
  { id: 45, Estate: "Peak View Suites", location: "RUIRU", bedrooms: "Bedsitter", price: 11500, image: "images/peakviewsuites.jpeg" },
  { id: 46, Estate: "Victory Villas", location: "KASARANI", bedrooms: "1 Bedroom", price: 18000, image: "images/victoryvillas.jpeg" },
  { id: 47, Estate: "Prairie Heights", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 19000, image: "images/prairieheights.jpeg" },
  { id: 48, Estate: "Unity Heights", location: "KASARANI", bedrooms: "1 Bedroom", price: 17500, image: "images/unityheights.jpeg" },
  { id: 49, Estate: "Sports Road Flats", location: "KASARANI", bedrooms: "1 Bedroom", price: 17000, image: "images/sportsroadflats.jpeg" },
  { id: 50, Estate: "Grevillea Gardens", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/grevilleagardens.jpeg" },
  { id: 51, Estate: "Jacaranda Heights", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/jacarandaheights.jpeg" },
  { id: 52, Estate: "Tulip Court", location: "RUAKA", bedrooms: "2 Bedrooms", price: 32000, image: "images/tulipcourt.jpeg" },
  { id: 53, Estate: "Elgon View", location: "KILIMANI", bedrooms: "1 Bedroom", price: 27500, image: "images/elgonview.jpeg" },
  { id: 54, Estate: "Mirema Gate Flats", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 19500, image: "images/miremagateflats.jpeg" },
  { id: 55, Estate: "Ridgeway Apartments", location: "KASARANI", bedrooms: "2 Bedrooms", price: 26500, image: "images/ridgewayapartments.jpeg" },
  { id: 56, Estate: "Coffee Valley Apartments", location: "RUIRU", bedrooms: "1 Bedroom", price: 16000, image: "images/coffeevalleyapartments.jpeg" },
  { id: 57, Estate: "Flamingo Court", location: "KITENGELA", bedrooms: "1 Bedroom", price: 14500, image: "images/flamingocourt.jpeg" },
  { id: 58, Estate: "Lenana Heights", location: "KILIMANI", bedrooms: "Bedsitter", price: 23500, image: "images/lenanaheights.jpeg" },
  { id: 59, Estate: "Summit Suites", location: "KASARANI", bedrooms: "1 Bedroom", price: 20000, image: "images/summitsuites.jpeg" },
  { id: 60, Estate: "Emerald Towers", location: "RUAKA", bedrooms: "2 Bedrooms", price: 27500, image: "images/emeraldtowers.jpeg" },
  { id: 61, Estate: "Mwiki Gardens", location: "KASARANI", bedrooms: "2 Bedrooms", price: 32000, image: "images/mwikigardens.jpeg" },
  { id: 62, Estate: "Wisteria Flats", location: "RUAKA", bedrooms: "1 Bedroom", price: 17000, image: "images/wisteriaflats.jpeg" },
  { id: 63, Estate: "Oakwood Suites", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23000, image: "images/oakwoodsuites.jpeg" },
  { id: 64, Estate: "Skyline Residency", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 46000, image: "images/skylineresidency.jpeg" },
  { id: 65, Estate: "Orchid Place", location: "KILIMANI", bedrooms: "1 Bedroom", price: 34500, image: "images/orchidplace.jpeg" },
  { id: 66, Estate: "Savannah Heights", location: "JUJA", bedrooms: "2 Bedrooms", price: 19500, image: "images/savannahheights.jpeg" },
  { id: 67, Estate: "Acacia Grove", location: "JUJA", bedrooms: "Bedsitter", price: 9000, image: "images/acaciagrove.jpeg" },
  { id: 68, Estate: "Crestview Homes", location: "JUJA", bedrooms: "2 Bedrooms", price: 19500, image: "images/crestviewhomes.jpeg" },
  { id: 69, Estate: "Kasarani Heights", location: "KASARANI", bedrooms: "Bedsitter", price: 12500, image: "images/kasaraniheights.jpeg" },
  { id: 70, Estate: "Spring Valley Flats", location: "RUIRU", bedrooms: "1 Bedroom", price: 15000, image: "images/springvalleyflats.jpeg" },
  { id: 71, Estate: "Pearl Place", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 38000, image: "images/pearlplace.jpeg" },
  { id: 72, Estate: "Ivory Heights", location: "KILIMANI", bedrooms: "1 Bedroom", price: 33500, image: "images/ivoryheights.jpeg" },
  { id: 73, Estate: "Savanna Ridge", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/savannaridge.jpeg" },
  { id: 74, Estate: "Champions Place", location: "KASARANI", bedrooms: "2 Bedrooms", price: 27500, image: "images/championsplace.jpeg" },
  { id: 75, Estate: "Sandalwood Place", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/sandalwoodplace.jpeg" },
  { id: 76, Estate: "Zimmerman Heights", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 34500, image: "images/zimmermanheights.jpeg" },
  { id: 77, Estate: "Crown Heights", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 14000, image: "images/crownheights.jpeg" },
  { id: 78, Estate: "Magnolia Place", location: "RUIRU", bedrooms: "1 Bedroom", price: 13500, image: "images/magnoliaplace.jpeg" },
  { id: 79, Estate: "Redwood Terrace", location: "RUIRU", bedrooms: "1 Bedroom", price: 14000, image: "images/redwoodterrace.jpeg" },
  { id: 80, Estate: "Limuru Road Villas", location: "RUAKA", bedrooms: "1 Bedroom", price: 22500, image: "images/limururoadvillas.jpeg" },
  { id: 81, Estate: "Argwings Towers", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 39500, image: "images/argwingstowers.jpeg" },
  { id: 82, Estate: "Vineyard Heights", location: "RUAKA", bedrooms: "Bedsitter", price: 11500, image: "images/vineyardheights.jpeg" },
  { id: 83, Estate: "Kilimani Crest", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/kilimanicrest.jpeg" },
  { id: 84, Estate: "Ruiru Heights", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/ruiruheights.jpeg" },
  { id: 85, Estate: "Regal Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23500, image: "images/regalcourt.jpeg" },
  { id: 86, Estate: "Rift Valley Residency", location: "KITENGELA", bedrooms: "Bedsitter", price: 7000, image: "images/riftvalleyresidency.jpeg" },
  { id: 87, Estate: "Mugumo Court", location: "RUIRU", bedrooms: "2 Bedrooms", price: 19500, image: "images/mugumocourt.jpeg" },
  { id: 88, Estate: "Horizon Flats", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 37500, image: "images/horizonflats.jpeg" },
  { id: 89, Estate: "Eagle Heights", location: "KASARANI", bedrooms: "2 Bedrooms", price: 25500, image: "images/eagleheights.jpeg" },
  { id: 90, Estate: "Arena Residency", location: "KASARANI", bedrooms: "Bedsitter", price: 14000, image: "images/arenaresidency.jpeg" },
  { id: 91, Estate: "Roysambu Plaza", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/roysambuplaza.jpeg" },
  { id: 92, Estate: "Cedar Ridge", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/cedarridge.jpeg" },
  { id: 93, Estate: "Maple Terrace", location: "JUJA", bedrooms: "2 Bedrooms", price: 20000, image: "images/mapleterrace.jpeg" },
  { id: 94, Estate: "Marigold Apartments", location: "RUAKA", bedrooms: "1 Bedroom", price: 21500, image: "images/marigoldapartments.jpeg" },
  { id: 95, Estate: "Citrus Park", location: "KITENGELA", bedrooms: "1 Bedroom", price: 15000, image: "images/citruspark.jpeg" },
  { id: 96, Estate: "Cypress Court", location: "RUAKA", bedrooms: "1 Bedroom", price: 24000, image: "images/cypresscourt.jpeg" },
  { id: 97, Estate: "Thika Road Suites", location: "JUJA", bedrooms: "1 Bedroom", price: 15500, image: "images/thikaroadsuites.jpeg" },
  { id: 98, Estate: "Platinum Plaza", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 45500, image: "images/platinumplaza.jpeg" },
  { id: 99, Estate: "Evergreen Court", location: "JUJA", bedrooms: "1 Bedroom", price: 14000, image: "images/evergreencourt.jpeg" },
  { id: 100, Estate: "Harmony Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/harmonycourt.jpeg" },
];

// ---------- 2. GRAB THE PAGE ELEMENTS ----------
const apartmentContainer = document.getElementById("apartment-container");
const estateFilter = document.getElementById("Estate");
const searchButton = document.getElementById("Search");
const locationFilter = document.getElementById("Locations");
const bedroomFilter = document.getElementById("Bedrooms");
const priceFilter = document.getElementById("SortPrice");
const resetButton = document.getElementById("Reset");
const filtersForm = document.querySelector(".filters");

// ---------- 3. DRAW THE APARTMENT CARDS ----------
function displayApartments(list) {
  apartmentContainer.innerHTML = "";

  if (list.length === 0) {
    apartmentContainer.innerHTML = "<p>No apartments match your filters.</p>";
    return;
  }

  list.forEach(apartment => {
    const card = document.createElement("div");
    card.classList.add("apartment");
    card.innerHTML = `
      <img src="${apartment.image}" alt="${apartment.Estate}">
      <h3>${apartment.Estate}</h3>
      <p>Location: ${apartment.location.trim()}</p>
      <p>Bedrooms: ${apartment.bedrooms}</p>
      <p>Price: KSh ${apartment.price.toLocaleString()}</p>
    `;
    apartmentContainer.appendChild(card);
  });
}

// ---------- 4. FILTER + SORT ----------
function filterApartments() {
  let filtered = [...apartments]; // copy, so the original 100 stay untouched

  const location = locationFilter.value;
  const bedrooms = bedroomFilter.value;
  const estate = estateFilter.value.trim().toLowerCase();

  // "ALL" (or an empty value) means: don't filter on this field
  if (location && location !== "ALL") {
    filtered = filtered.filter(a => a.location.trim() === location);
  }

  if (bedrooms && bedrooms !== "ALL") {
    filtered = filtered.filter(a => a.bedrooms === bedrooms);
  }

  if (estate) {
    filtered = filtered.filter(a => a.Estate.toLowerCase().includes(estate));
  }

  if (priceFilter.value === "Low to High") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (priceFilter.value === "High to Low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayApartments(filtered);
}

// ---------- 5. RESET ----------
function resetFilters() {
  estateFilter.value = "";
  locationFilter.selectedIndex = 0;  // ALL
  bedroomFilter.selectedIndex = 0;   // ALL
  priceFilter.selectedIndex = 0;     // Low to High
  filterApartments();
}

// ---------- 6. EVENTS ----------
// Dropdowns update the list instantly
locationFilter.addEventListener("change", filterApartments);
bedroomFilter.addEventListener("change", filterApartments);
priceFilter.addEventListener("change", filterApartments);

// Estate box updates as you type
estateFilter.addEventListener("input", filterApartments);

// Search button (also runs when you press Enter in the estate box).
// preventDefault stops the form from reloading the page.
searchButton.addEventListener("click", event => {
  event.preventDefault();
  filterApartments();
});

if (filtersForm) {
  filtersForm.addEventListener("submit", event => {
    event.preventDefault();
    filterApartments();
  });
}

resetButton.addEventListener("click", resetFilters);

// ---------- 7. FIRST LOAD ----------
// Runs the filter once so the list matches the dropdowns
// (the sort box starts on "Low to High").
filterApartments();
