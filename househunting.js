const apartments = [
  { id: 1, Estate: "Amber Court", location: "KITENGELA", bedrooms: "1 Bedroom", price: 14500, image: "images/ambercourt.jpg" },
  { id: 2, Estate: "Sapphire Suites", location: "RUAKA", bedrooms: "Bedsitter", price: 11000, image: "images/sapphiresuites.jpg" },
  { id: 3, Estate: "Gachororo Gardens", location: "JUJA", bedrooms: "2 Bedrooms", price: 19000, image: "images/gachororogardens.jpg" },
  { id: 4, Estate: "Rosewood Suites", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 47500, image: "images/rosewoodsuites.jpg" },
  { id: 5, Estate: "Falcon Court", location: "KASARANI", bedrooms: "Bedsitter", price: 12000, image: "images/falconcourt.jpg" },
  { id: 6, Estate: "Kingfisher Apartments", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/kingfisherapartments.jpg" },
  { id: 7, Estate: "Diamond Court", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/diamondcourt.jpg" },
  { id: 8, Estate: "Blue Gum Residency", location: "JUJA", bedrooms: "1 Bedroom", price: 16500, image: "images/bluegumresidency.jpg" },
  { id: 9, Estate: "Clay City Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/claycitycourt.jpg" },
  { id: 10, Estate: "Lotus Residency", location: "RUIRU", bedrooms: "2 Bedrooms", price: 21000, image: "images/lotusresidency.jpg" },
  { id: 11, Estate: "Highpoint Residency", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/highpointresidency.jpg" },
  { id: 12, Estate: "Valley Arcade Flats", location: " KILIMANI", bedrooms: "1 Bedroom", price: 29500, image: "images/valleyarcadeflats.jpg" },
  { id: 13, Estate: "Ruaka Gardens", location: "RUAKA", bedrooms: "Bedsitter", price: 12500, image: "images/ruakagardens.jpg" },
  { id: 14, Estate: "Kenyatta Road Court", location: "JUJA", bedrooms: "1 Bedroom", price: 14000, image: "images/kenyattaroadcourt.jpg" },
  { id: 15, Estate: "Zebra Crossing Apartments", location: "KITENGELA", bedrooms: "Bedsitter", price: 7500, image: "images/zebracrossingapartments.jpg" },
  { id: 16, Estate: "Yaya Court", location: "KILIMANI", bedrooms: "Bedsitter", price: 18000, image: "images/yayacourt.jpg" },
  { id: 17, Estate: "Golden Acres", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/goldenacres.jpg" },
  { id: 18, Estate: "Bluehills Residency", location: "RUAKA", bedrooms: "Bedsitter", price: 13000, image: "images/bluehillsresidency.jpg" },
  { id: 19, Estate: "Ngong Road Court", location: "KILIMANI", bedrooms: "1 Bedroom", price: 35000, image: "images/ngongroadcourt.jpg" },
  { id: 20, Estate: "Athi View", location: "KITENGELA", bedrooms: "Bedsitter", price: 8500, image: "images/athiview.jpg" },
  { id: 21, Estate: "Juja Palms", location: "JUJA", bedrooms: "2 Bedrooms", price: 21000, image: "images/jujapalms.jpg" },
  { id: 22, Estate: "Meadow Lane", location: "KITENGELA", bedrooms: "Bedsitter", price: 9000, image: "images/meadowlane.jpg" },
  { id: 23, Estate: "Stadium View", location: "KASARANI", bedrooms: "1 Bedroom", price: 16500, image: "images/stadiumview.jpg" },
  { id: 24, Estate: "Moonlight Residency", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 19500, image: "images/moonlightresidency.jpg" },
  { id: 25, Estate: "Dawn Ridge", location: "RUIRU", bedrooms: "Bedsitter", price: 10500, image: "images/dawnridge.jpg" },
  { id: 26, Estate: "Garden Estate Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 20500, image: "images/gardenestatecourt.jpg" },
  { id: 27, Estate: "Jade Park", location: "RUAKA", bedrooms: "1 Bedroom", price: 18500, image: "images/jadepark.jpg" },
  { id: 28, Estate: "Baobab Terrace", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 43000, image: "images/baobabterrace.jpg" },
  { id: 29, Estate: "Pinnacle Place", location: "JUJA", bedrooms: "Bedsitter", price: 11000, image: "images/pinnacleplace.jpg" },
  { id: 30, Estate: "Starlight Apartments", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 33000, image: "images/starlightapartments.jpg" },
  { id: 31, Estate: "Lavender Place", location: "RUAKA", bedrooms: "Bedsitter", price: 12000, image: "images/lavenderplace.jpg" },
  { id: 32, Estate: "Bypass Heights", location: "RUIRU", bedrooms: "2 Bedrooms", price: 25500, image: "images/bypassheights.jpg" },
  { id: 33, Estate: "Kitengela Springs", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/kitengelasprings.jpg" },
  { id: 34, Estate: "Tamarind Court", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/tamarindcourt.jpg" },
  { id: 35, Estate: "Two Rivers View", location: "RUAKA", bedrooms: "2 Bedrooms", price: 25000, image: "images/tworiversview.jpg" },
  { id: 36, Estate: "Namanga Road Flats", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 21000, image: "images/namangaroadflats.jpg" },
  { id: 37, Estate: "Hillcrest Residency", location: "RUIRU", bedrooms: "1 Bedroom", price: 13500, image: "images/hillcrestresidency.jpg" },
  { id: 38, Estate: "Safari View", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/safariview.jpg" },
  { id: 39, Estate: "Silver Oaks", location: "JUJA", bedrooms: "1 Bedroom", price: 17500, image: "images/silveroaks.jpg" },
  { id: 40, Estate: "Kamiti View", location: "RUIRU", bedrooms: "2 Bedrooms", price: 23500, image: "images/kamitiview.jpg" },
  { id: 41, Estate: "Fairview Terrace", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 12500, image: "images/fairviewterrace.jpg" },
  { id: 42, Estate: "Olive Grove", location: "KITENGELA", bedrooms: "Bedsitter", price: 8500, image: "images/olivegrove.jpg" },
  { id: 43, Estate: "The Palms Kilimani", location: "KILIMANI", bedrooms: "Bedsitter", price: 18000, image: "images/thepalmskilimani.jpg" },
  { id: 44, Estate: "Hazel Heights", location: "RUAKA", bedrooms: "2 Bedrooms", price: 30500, image: "images/hazelheights.jpg" },
  { id: 45, Estate: "Peak View Suites", location: "RUIRU", bedrooms: "Bedsitter", price: 11500, image: "images/peakviewsuites.jpg" },
  { id: 46, Estate: "Victory Villas", location: "KASARANI", bedrooms: "1 Bedroom", price: 18000, image: "images/victoryvillas.jpg" },
  { id: 47, Estate: "Prairie Heights", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 19000, image: "images/prairieheights.jpg" },
  { id: 48, Estate: "Unity Heights", location: "KASARANI", bedrooms: "1 Bedroom", price: 17500, image: "images/unityheights.jpg" },
  { id: 49, Estate: "Sports Road Flats", location: "KASARANI", bedrooms: "1 Bedroom", price: 17000, image: "images/sportsroadflats.jpg" },
  { id: 50, Estate: "Grevillea Gardens", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/grevilleagardens.jpg" },
  { id: 51, Estate: "Jacaranda Heights", location: "JUJA", bedrooms: "Bedsitter", price: 10500, image: "images/jacarandaheights.jpg" },
  { id: 52, Estate: "Tulip Court", location: "RUAKA", bedrooms: "2 Bedrooms", price: 32000, image: "images/tulipcourt.jpg" },
  { id: 53, Estate: "Elgon View", location: "KILIMANI", bedrooms: "1 Bedroom", price: 27500, image: "images/elgonview.jpg" },
  { id: 54, Estate: "Mirema Gate Flats", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 19500, image: "images/miremagateflats.jpg" },
  { id: 55, Estate: "Ridgeway Apartments", location: "KASARANI", bedrooms: "2 Bedrooms", price: 26500, image: "images/ridgewayapartments.jpg" },
  { id: 56, Estate: "Coffee Valley Apartments", location: "RUIRU", bedrooms: "1 Bedroom", price: 16000, image: "images/coffeevalleyapartments.jpg" },
  { id: 57, Estate: "Flamingo Court", location: "KITENGELA", bedrooms: "1 Bedroom", price: 14500, image: "images/flamingocourt.jpg" },
  { id: 58, Estate: "Lenana Heights", location: "KILIMANI", bedrooms: "Bedsitter", price: 23500, image: "images/lenanaheights.jpg" },
  { id: 59, Estate: "Summit Suites", location: "KASARANI", bedrooms: "1 Bedroom", price: 20000, image: "images/summitsuites.jpg" },
  { id: 60, Estate: "Emerald Towers", location: "RUAKA", bedrooms: "2 Bedrooms", price: 27500, image: "images/emeraldtowers.jpg" },
  { id: 61, Estate: "Mwiki Gardens", location: "KASARANI", bedrooms: "2 Bedrooms", price: 32000, image: "images/mwikigardens.jpg" },
  { id: 62, Estate: "Wisteria Flats", location: "RUAKA", bedrooms: "1 Bedroom", price: 17000, image: "images/wisteriaflats.jpg" },
  { id: 63, Estate: "Oakwood Suites", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23000, image: "images/oakwoodsuites.jpg" },
  { id: 64, Estate: "Skyline Residency", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 46000, image: "images/skylineresidency.jpg" },
  { id: 65, Estate: "Orchid Place", location: "KILIMANI", bedrooms: "1 Bedroom", price: 34500, image: "images/orchidplace.jpg" },
  { id: 66, Estate: "Savannah Heights", location: "JUJA", bedrooms: "2 Bedrooms", price: 19500, image: "images/savannahheights.jpg" },
  { id: 67, Estate: "Acacia Grove", location: "JUJA", bedrooms: "Bedsitter", price: 9000, image: "images/acaciagrove.jpg" },
  { id: 68, Estate: "Crestview Homes", location: "JUJA", bedrooms: "2 Bedrooms", price: 19500, image: "images/crestviewhomes.jpg" },
  { id: 69, Estate: "Kasarani Heights", location: "KASARANI", bedrooms: "Bedsitter", price: 12500, image: "images/kasaraniheights.jpg" },
  { id: 70, Estate: "Spring Valley Flats", location: "RUIRU", bedrooms: "1 Bedroom", price: 15000, image: "images/springvalleyflats.jpg" },
  { id: 71, Estate: "Pearl Place", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 38000, image: "images/pearlplace.jpg" },
  { id: 72, Estate: "Ivory Heights", location: "KILIMANI", bedrooms: "1 Bedroom", price: 33500, image: "images/ivoryheights.jpg" },
  { id: 73, Estate: "Savanna Ridge", location: "KITENGELA", bedrooms: "2 Bedrooms", price: 20000, image: "images/savannaridge.jpg" },
  { id: 74, Estate: "Champions Place", location: "KASARANI", bedrooms: "2 Bedrooms", price: 27500, image: "images/championsplace.jpg" },
  { id: 75, Estate: "Sandalwood Place", location: "KITENGELA", bedrooms: "1 Bedroom", price: 12500, image: "images/sandalwoodplace.jpg" },
  { id: 76, Estate: "Zimmerman Heights", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 34500, image: "images/zimmermanheights.jpg" },
  { id: 77, Estate: "Crown Heights", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 14000, image: "images/crownheights.jpg" },
  { id: 78, Estate: "Magnolia Place", location: "RUIRU", bedrooms: "1 Bedroom", price: 13500, image: "images/magnoliaplace.jpg" },
  { id: 79, Estate: "Redwood Terrace", location: "RUIRU", bedrooms: "1 Bedroom", price: 14000, image: "images/redwoodterrace.jpg" },
  { id: 80, Estate: "Limuru Road Villas", location: "RUAKA", bedrooms: "1 Bedroom", price: 22500, image: "images/limururoadvillas.jpg" },
  { id: 81, Estate: "Argwings Towers", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 39500, image: "images/argwingstowers.jpg" },
  { id: 82, Estate: "Vineyard Heights", location: "RUAKA", bedrooms: "Bedsitter", price: 11500, image: "images/vineyardheights.jpg" },
  { id: 83, Estate: "Kilimani Crest", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/kilimanicrest.jpg" },
  { id: 84, Estate: "Ruiru Heights", location: "RUIRU", bedrooms: "Bedsitter", price: 9000, image: "images/ruiruheights.jpg" },
  { id: 85, Estate: "Regal Court", location: "ROYSAMBU", bedrooms: "1 Bedroom", price: 23500, image: "images/regalcourt.jpg" },
  { id: 86, Estate: "Rift Valley Residency", location: "KITENGELA", bedrooms: "Bedsitter", price: 7000, image: "images/riftvalleyresidency.jpg" },
  { id: 87, Estate: "Mugumo Court", location: "RUIRU", bedrooms: "2 Bedrooms", price: 19500, image: "images/mugumocourt.jpg" },
  { id: 88, Estate: "Horizon Flats", location: "ROYSAMBU", bedrooms: "2 Bedrooms", price: 37500, image: "images/horizonflats.jpg" },
  { id: 89, Estate: "Eagle Heights", location: "KASARANI", bedrooms: "2 Bedrooms", price: 25500, image: "images/eagleheights.jpg" },
  { id: 90, Estate: "Arena Residency", location: "KASARANI", bedrooms: "Bedsitter", price: 14000, image: "images/arenaresidency.jpg" },
  { id: 91, Estate: "Roysambu Plaza", location: "ROYSAMBU", bedrooms: "Bedsitter", price: 15000, image: "images/roysambuplaza.jpg" },
  { id: 92, Estate: "Cedar Ridge", location: "KILIMANI", bedrooms: "Bedsitter", price: 20000, image: "images/cedarridge.jpg" },
  { id: 93, Estate: "Maple Terrace", location: "JUJA", bedrooms: "2 Bedrooms", price: 20000, image: "images/mapleterrace.jpg" },
  { id: 94, Estate: "Marigold Apartments", location: "RUAKA", bedrooms: "1 Bedroom", price: 21500, image: "images/marigoldapartments.jpg" },
  { id: 95, Estate: "Citrus Park", location: "KITENGELA", bedrooms: "1 Bedroom", price: 15000, image: "images/citruspark.jpg" },
  { id: 96, Estate: "Cypress Court", location: "RUAKA", bedrooms: "1 Bedroom", price: 24000, image: "images/cypresscourt.jpg" },
  { id: 97, Estate: "Thika Road Suites", location: "JUJA", bedrooms: "1 Bedroom", price: 15500, image: "images/thikaroadsuites.jpg" },
  { id: 98, Estate: "Platinum Plaza", location: "KILIMANI", bedrooms: "2 Bedrooms", price: 45500, image: "images/platinumplaza.jpg" },
  { id: 99, Estate: "Evergreen Court", location: "JUJA", bedrooms: "1 Bedroom", price: 14000, image: "images/evergreencourt.jpg" },
  { id: 100, Estate: "Harmony Court", location: "KASARANI", bedrooms: "Bedsitter", price: 13000, image: "images/harmonycourt.jpg" },
];

function displayApartments(apartments) {
  const apartmentContainer = document.getElementById("apartment-container");
  apartmentContainer.innerHTML = "";
  apartments.forEach(apartments => {
    const apartmentElement = document.createElement("div");
    apartmentElement.classList.add("apartment");
    apartmentElement.innerHTML = `
      <img src="${apartments.image}" alt="${apartments.Estate}">
      <h3>${apartments.Estate}</h3>
      <p>Location: ${apartments.location}</p>
      <p>Bedrooms: ${apartments.bedrooms}</p>
      <p>Price: KSh ${apartments.price.toLocaleString()}</p>
    `;
    apartmentContainer.appendChild(apartmentElement);
  });
}
displayApartments(apartments);
const locationFilter = document.getElementById("Locations");
const bedroomFilter = document.getElementById("Bedrooms");
const priceFilter = document.getElementById("SortPrice");

function filterApartments() {

    let filtered = [...apartments];

    const location = locationFilter.value;
    const bedrooms = bedroomFilter.value;
    const estate = document.getElementById("Estate").value.toLowerCase();

    if (location) {
        filtered = filtered.filter(a => a.location === location);
    }

    if (bedrooms) {
        filtered = filtered.filter(a => a.bedrooms === bedrooms);
    }

    if (estate) {
        filtered = filtered.filter(a =>
            a.Estate.toLowerCase().includes(estate)
        );
    }

    if (priceFilter.value === "Low to High") {
        filtered.sort((a, b) => a.price - b.price);
    } else {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayApartments(filtered);
}