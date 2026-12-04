
const apartments = [
  { id: 1, Estate: "Amber Court", location: "KITENGELA", bedrooms: "1 Bedroom", price: 14500, image: "images/ambercourt.jpeg", contact: "0722 123 456" },
  { id: 2, Estate: "Sapphire Suites", location: "RUAKA", bedrooms: "Bedsitter", price: 11000, image: "images/sapphiresuites.jpeg", contact: "0722 123 456" },
  { id: 3, Estate: "Gachororo Gardens", location: "JUJA", bedrooms: "2 Bedrooms", price: 19000, image: "images/gachororogardens.jpeg", contact: "0722 123 456" },
  { id: 4, Estate: "Rosewood Suites", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 47500, image: "images/rosewoodsuites.jpeg", contact: "0722 123 456" },
  { id: 5, Estate: "Falcon Court", location: "KASARANI", bedrooms: "Bedsitter", price: 12000, image: "images/falconcourt.jpeg", contact: "0722 123 456" },
  { id: 6, Estate: "Kingfisher Apartments", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/kingfisherapartments.jpeg", contact: "0722 123 456" },
  { id: 7, Estate: "Diamond Court", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/diamondcourt.jpeg", contact: "0722 123 456" },
  { id: 8, Estate: "Blue Gum Residency", location: "JUJA", bedrooms: "1 Bedroom", price: 16500, image: "images/bluegumresidency.jpeg", contact: "0722 123 456" },
  { id: 9, Estate: "Clay City Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/claycitycourt.jpeg", contact: "0722 123 456" },
  { id: 10, Estate: "Lotus Residency", location: "RUIRU", bedrooms: "2 Bedrooms", price: 21000, image: "images/lotusresidency.jpeg", contact: "0722 123 456" },
  { id: 11, Estate: "Highpoint Residency", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/highpointresidency.jpeg", contact: "0722 123 456" },
  { id: 12, Estate: "Valley Arcade Flats", location: "KILIMANI", bedrooms: "1 Bedroom", price: 29500, image: "images/valleyarcadeflats.jpeg", contact: "0722 123 456" },
  { id: 13, Estate: "Ruaka Gardens", location: "RUAKA", bedrooms: "Bedsitter", price: 12500, image: "images/ruakagardens.jpeg", contact: "0722 123 456" },
  { id: 14,Estate:"Kenyatta Road Court", location: "JUJA", bedrooms: "1 Bedroom", price: 14000,  image: "images/kenyattaroadcourt.jpeg", contact: "0722 123 456" },
  { id: 17, Estate: "Golden Acres", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/goldenacres.jpeg", contact: "0722 123 456" },
  { id: 18, Estate: "Bluehills Residency", location: "RUAKA", bedrooms: "Bedsitter", price: 13000, image: "images/bluehillsresidency.jpeg", contact: "0722 123 456" },
  { id: 19, Estate: "Ngong Road Court", location: "KILIMANI", bedrooms: "1 Bedroom", price: 35000, image: "images/ngongroadcourt.jpeg", contact: "0722 123 456" },
  { id: 20, Estate: "Athi View", location: "KITENGELA", bedrooms: "Bedsitter", price: 8500, image: "images/athiview.jpeg", contact: "0722 123 456" },
  { id: 21, Estate: "Juja Palms", location: "JUJA", bedrooms: "2 Bedrooms", price: 21000, image: "images/jujapalms.jpeg", contact: "0722 123 456" },
  { id: 22, Estate: "Meadow Lane", location: "KITENGELA", bedrooms: "Bedsitter", price: 9000, image: "images/meadowlane.jpeg", contact: "0722 123 456" },
  { id: 23, Estate: "Stadium View", location: "KASARANI", bedrooms: "1 Bedroom", price: 16500, image: "images/stadiumview.jpeg", contact: "0722 123 456" },
  { id: 26, Estate: "Garden Estate Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 20500, image: "images/gardenestatecourt.jpeg", contact: "0722 123 456" },
  { id: 27, Estate: "Jade Park", location: "RUAKA", bedrooms: "1 Bedroom", price: 18500, image: "images/jadepark.jpeg", contact: "0722 123 456" },
  { id: 28, Estate: "Baobab Terrace", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 43000, image: "images/baobabterrace.jpeg", contact: "0722 123 456" },
  { id: 29, Estate: "Pinnacle Place", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/pinnacleplace.jpeg", contact: "0722 123 456" },
  { id: 30, Estate: "Starlight Apartments", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 33000, image: "images/starlightapartments.jpeg", contact: "0722 123 456" },
  { id: 31, Estate: "Lavender Place", location: "RUAKA", bedrooms: "Bedsitter", price: 12000, image: "images/lavenderplace.jpeg", contact: "0722 123 456" },
  { id: 32, Estate: "Bypass Heights", location: "RUIRU", bedrooms: "2 Bedrooms", price: 25500, image: "images/bypassheights.jpeg", contact: "0722 123 456" },
  { id: 33, Estate: "Kitengela Springs", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/kitengelasprings.jpeg", contact: "0722 123 456" },
  { id: 34, Estate: "Tamarind Court", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/tamarindcourt.jpeg", contact: "0722 123 456" },
  { id: 35, Estate: "Two Rivers View", location: "RUAKA", bedrooms: "2 Bedrooms", price: 25000, image: "images/tworiversview.jpeg", contact: "0722 123 456" },
  { id: 36, Estate: "Namanga Road Flats", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 21000, image: "images/namangaroadflats.jpeg", contact: "0722 123 456" },
  { id: 37, Estate: "Hillcrest Residency", location: "RUIRU", bedrooms: "1 Bedroom", price: 13500, image: "images/hillcrestresidency.jpeg", contact: "0722 123 456" },
  { id: 38, Estate: "Safari View", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/safariview.jpeg", contact: "0722 123 456" },
  { id: 39, Estate: "Silver Oaks", location: "JUJA", bedrooms: "1 Bedroom", price: 17500, image: "images/silveroaks.jpeg", contact: "0722 123 456" },
  { id: 40, Estate: "Kamiti View", location: "RUIRU", bedrooms: "2 Bedrooms", price: 23500, image: "images/kamitiview.jpeg", contact: "0722 123 456" },
  { id: 41, Estate: "Fairview Terrace", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 12500, image: "images/fairviewterrace.jpeg", contact: "0722 123 456" },
  { id: 42, Estate: "Sunset Villas", location: "KITENGELA", bedrooms: "1 Bedroom", price: 15500, image: "images/sunsetvillas.jpeg", contact: "0722 123 456" },
  { id: 43, Estate: "Maplewood Court", location: "RUAKA", bedrooms: "2 Bedrooms", price: 28000, image: "images/maplewoodcourt.jpeg", contact: "0722 123 456" },
  { id: 44, Estate: "Cedar Grove", location: "KILIMANI", bedrooms: "Bedsitter", price: 22000, image: "images/cedargrove.jpeg", contact: "0722 123 456" },
  { id: 45, Estate: "Peak View Suites", location: "RUIRU", bedrooms: "Bedsitter", price: 11500, image: "images/peakviewsuites.jpeg", contact: "0722 123 456" },
  { id: 46, Estate: "Victory Villas", location: "KASARANI", bedrooms: "1 Bedroom", price: 18000, image: "images/victoryvillas.jpeg", contact: "0722 123 456" },
  { id: 47, Estate: "Prairie Heights", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 19000, image: "images/prairieheights.jpeg", contact: "0722 123 456" },
  { id: 48, Estate: "Unity Heights", location: "KASARANI", bedrooms: "1 Bedroom", price: 17500, image: "images/unityheights.jpeg", contact: "0722 123 456" },
  { id: 50, Estate: "Grevillea Gardens", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/grevilleagardens.jpeg", contact: "0722 123 456" },
  { id: 51, Estate: "Jacaranda Heights", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/jacarandaheights.jpeg", contact: "0722 123 456" },
  { id: 52, Estate: "Tulip Court", location: "RUAKA", bedrooms: "2 Bedrooms", price: 32000, image: "images/tulipcourt.jpeg", contact: "0722 123 456" },
  { id: 53, Estate: "Elgon View", location: "KILIMANI", bedrooms: "1 Bedroom", price: 27500, image: "images/elgonview.jpeg", contact: "0722 123 456" },
  { id: 54, Estate: "Mirema Gate Flats", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 19500, image: "images/miremagateflats.jpeg", contact: "0722 123 456" },
  { id: 55, Estate: "Ridgeway Apartments", location: "KASARANI", bedrooms: "2 Bedrooms", price: 26500, image: "images/ridgewayapartments.jpeg", contact: "0722 123 456" },
  { id: 56, Estate: "Coffee Valley Apartments", location: "RUIRU", bedrooms: "1 Bedroom", price: 16000, image: "images/coffeevalleyapartments.jpeg", contact: "0722 123 456" },
  { id: 60, Estate: "Emerald Towers", location: "RUAKA", bedrooms: "2 Bedrooms", price: 27500, image: "images/emeraldtowers.jpeg", contact: "0722 123 456" },
  { id: 61, Estate: "Mwiki Gardens", location: "KASARANI", bedrooms: "2 Bedrooms", price: 32000, image: "images/mwikigardens.jpeg", contact: "0722 123 456" },
  { id: 62, Estate: "Wisteria Flats", location: "RUAKA", bedrooms: "1 Bedroom", price: 17000, image: "images/wisteriaflats.jpeg", contact: "0722 123 456" },
  { id: 63, Estate: "Oakwood Suites", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23000, image: "images/oakwoodsuites.jpeg", contact: "0722 123 456" },
  { id: 64, Estate: "Skyline Residency", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 46000, image: "images/skylineresidency.jpeg", contact: "0722 123 456" },
  { id: 65, Estate: "Orchid Place", location: "KILIMANI", bedrooms: "1 Bedroom", price: 34500, image: "images/orchidplace.jpeg", contact: "0722 123 456" },
  { id: 66, Estate: "Savannah Heights", location: "JUJA", bedrooms: "2 Bedrooms", price: 19500, image: "images/savannahheights.jpeg", contact: "0722 123 456" },
  { id: 67, Estate: "Acacia Grove", location: "JUJA", bedrooms: "Bedsitter", price: 9000, image: "images/acaciagrove.jpeg", contact: "0722 123 456" },
  { id: 70, Estate: "Spring Valley Flats", location: "RUIRU", bedrooms: "1 Bedroom", price: 15000, image: "images/springvalleyflats.jpeg", contact: "0722 123 456" },
  { id: 71, Estate: "Pearl Place", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 38000, image: "images/pearlplace.jpeg", contact: "0722 123 456" },
  { id: 72, Estate: "Ivory Heights", location: "KILIMANI", bedrooms: "1 Bedroom", price: 33500, image: "images/ivoryheights.jpeg", contact: "0722 123 456" },
  { id: 73, Estate: "Savanna Ridge", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/savannaridge.jpeg", contact: "0722 123 456" },
  { id: 74, Estate: "Champions Place", location: "KASARANI", bedrooms: "2 Bedrooms", price: 27500, image: "images/championsplace.jpeg", contact: "0722 123 456" },
  { id: 75, Estate: "Sandalwood Place", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/sandalwoodplace.jpeg", contact: "0722 123 456" },
  { id: 76, Estate: "Zimmerman Heights", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 34500, image: "images/zimmermanheights.jpeg", contact: "0722 123 456" },
  { id: 77, Estate: "Crown Heights", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 14000, image: "images/crownheights.jpeg", contact: "0722 123 456" },
  { id: 79, Estate: "Redwood Terrace", location: "RUIRU", bedrooms: "1 Bedroom", price: 14000, image: "images/redwoodterrace.jpeg", contact: "0722 123 456" },
  { id: 80, Estate: "Limuru Road Villas", location: "RUAKA", bedrooms: "1 Bedroom", price: 22500, image: "images/limururoadvillas.jpeg", contact: "0722 123 456" },
  { id: 81, Estate: "Argwings Towers", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 39500, image: "images/argwingstowers.jpeg", contact: "0722 123 456" },
  { id: 82, Estate: "Vineyard Heights", location: "RUAKA", bedrooms: "Bedsitter", price: 11500, image: "images/vineyardheights.jpeg", contact: "0722 123 456" },
  { id: 83, Estate: "Kilimani Crest", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/kilimanicrest.jpeg", contact: "0722 123 456" },
  { id: 84, Estate: "Ruiru Heights", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/ruiruheights.jpeg", contact: "0722 123 456" },
  { id: 85, Estate: "Regal Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23500, image: "images/regalcourt.jpeg", contact: "0722 123 456" },
  { id: 90, Estate: "Arena Residency", location: "KASARANI", bedrooms: "Bedsitter", price: 14000, image: "images/arenaresidency.jpeg", contact: "0722 123 456" },
  { id: 91, Estate: "Roysambu Plaza", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/roysambuplaza.jpeg", contact: "0722 123 456" },
  { id: 92, Estate: "Cedar Ridge", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/cedarridge.jpeg", contact: "0722 123 456" },
  { id: 93, Estate: "Maple Terrace", location: "JUJA", bedrooms: "2 Bedrooms", price: 20000, image: "images/mapleterrace.jpeg", contact: "0722 123 456" },
  { id: 94, Estate: "Marigold Apartments", location: "RUAKA", bedrooms: "1 Bedroom", price: 21500, image: "images/marigoldapartments.jpeg", contact: "0722 123 456" },
  { id: 95, Estate: "Citrus Park", location: "KITENGELA", bedrooms: "1 Bedroom", price: 15000, image: "images/citruspark.jpeg", contact: "0722 123 456" },
  { id: 96, Estate: "Cypress Court", location: "RUAKA", bedrooms: "1 Bedroom", price: 24000, image: "images/cypresscourt.jpeg", contact: "0722 123 456" },
  { id: 100, Estate: "Harmony Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/harmonycourt.jpeg", contact: "0722 123 456"}
];
const apartmentContainer = document.getElementById("apartment-container");
const estateFilter = document.getElementById("Estate");
const searchButton = document.getElementById("Search");
const locationFilter = document.getElementById("Locations");
const bedroomFilter = document.getElementById("Bedrooms");
const priceFilter = document.getElementById("SortPrice");
const resetButton = document.getElementById("Reset");
const filtersForm = document.querySelector(".filters");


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
      <p>Contact: ${apartment.contact}</p>
    `;
    apartmentContainer.appendChild(card);
  });
}


function filterApartments() {
  let filtered = [...apartments]; 

  const location = locationFilter.value;
  const bedrooms = bedroomFilter.value;
  const estate = estateFilter.value.trim().toLowerCase();

  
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


function resetFilters() {
  estateFilter.value = "";
  locationFilter.selectedIndex = 0;  
  bedroomFilter.selectedIndex = 0;   
  priceFilter.selectedIndex = 0;     
  filterApartments();
}

locationFilter.addEventListener("change", filterApartments);
bedroomFilter.addEventListener("change", filterApartments);
priceFilter.addEventListener("change", filterApartments);
estateFilter.addEventListener("input", filterApartments);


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
filterApartments();
