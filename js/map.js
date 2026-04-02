/* =====================================================
   Providence Parks — Leaflet.js Map Module
   ===================================================== */

const PARKS_DATA = [
  {
    name: "Roger Williams Park",
    lat: 41.7889, lng: -71.4281,
    neighborhood: "South Providence / Elmwood",
    description: "Providence's flagship 435-acre Victorian park, home to the Museum of Natural History, Botanical Center, Casino, Zoo Gateway, boating, and year-round events.",
    amenities: ["Museum of Natural History", "Botanical Center", "Zoo Gateway", "Boathouse Café", "Paddleboats", "Tennis", "Golf"],
    slug: "roger-williams-park"
  },
  {
    name: "India Point Park",
    lat: 41.8189, lng: -71.3970,
    neighborhood: "East Side / Fox Point",
    description: "A beloved waterfront park on Providence's Narragansett Bay, featuring a rebuilt playground, sailing center, and stunning views of the Providence River.",
    amenities: ["Playground", "Community Boating Center", "Walking Paths", "Waterfront Views"],
    slug: "india-point-park"
  },
  {
    name: "Waterplace Park",
    lat: 41.8253, lng: -71.4139,
    neighborhood: "Downtown",
    description: "Downtown Providence's amphitheater park on the Providence River, hosting WaterFire and featuring a new performance stage and center.",
    amenities: ["Performance Stage", "Amphitheater", "Riverwalk", "Events"],
    slug: "waterplace-park"
  },
  {
    name: "Prospect Terrace Park",
    lat: 41.8255, lng: -71.4051,
    neighborhood: "College Hill",
    description: "A historic overlook park with panoramic views of Providence's skyline, undergoing major infrastructure improvements to serve residents for generations.",
    amenities: ["Scenic Overlook", "Statue of Roger Williams", "Walking Paths"],
    slug: "prospect-terrace"
  },
  {
    name: "Lippitt Memorial Park",
    lat: 41.8266, lng: -71.4008,
    neighborhood: "East Side",
    description: "A classic neighborhood park with a restored historic fountain, open green space, and community programming throughout the year.",
    amenities: ["Historic Fountain", "Open Lawn", "Walking Paths"],
    slug: "lippitt-park"
  },
  {
    name: "Neutaconkanut Hill Park",
    lat: 41.8047, lng: -71.4506,
    neighborhood: "Hartford / Olneyville",
    description: "Providence's largest natural area, recently featuring a brand-new fully accessible playground for mobility device users of all ages.",
    amenities: ["Accessible Playground", "Hiking Trails", "Natural Area", "Conservation Land"],
    slug: "neutaconkanut-park"
  },
  {
    name: "Richardson Playground",
    lat: 41.8356, lng: -71.4231,
    neighborhood: "Charles",
    description: "Newly renovated playground and splashpad serving the Charles neighborhood, completed in 2025 with a $1.6M investment.",
    amenities: ["Playground", "Splashpad", "Basketball"],
    slug: "richardson-playground"
  },
  {
    name: "James Ahern Park",
    lat: 41.8215, lng: -71.4389,
    neighborhood: "Olneyville",
    description: "Renovated park featuring a My HomeCourt basketball art installation, playground improvements, and a new splashpad.",
    amenities: ["Basketball Court", "Playground", "Splashpad", "My HomeCourt Art"],
    slug: "james-ahern-park"
  },
  {
    name: "General Street Park",
    lat: 41.8319, lng: -71.4489,
    neighborhood: "Elmhurst",
    description: "Fully renovated park with new playground and splashpad improvements, completed in 2025.",
    amenities: ["Playground", "Splashpad", "Open Space"],
    slug: "general-street-park"
  },
  {
    name: "Davis Park",
    lat: 41.8085, lng: -71.4412,
    neighborhood: "West End",
    description: "Community park with expanded playground completed in 2025, providing safe, inclusive play for children of all ages.",
    amenities: ["Playground", "Open Space", "Community Gathering"],
    slug: "davis-park"
  },
  {
    name: "Merino Park",
    lat: 41.8158, lng: -71.4298,
    neighborhood: "Elmwood",
    description: "Neighborhood park featuring new playground additions, circular waste bathroom units, and guardrail improvements in 2025.",
    amenities: ["Playground", "Athletic Fields", "Restrooms"],
    slug: "merino-park"
  },
  {
    name: "Pastore Park",
    lat: 41.8241, lng: -71.4561,
    neighborhood: "Olneyville",
    description: "Community park with playground additions completed in 2025, beloved by neighborhood families.",
    amenities: ["Playground", "Open Green Space"],
    slug: "pastore-park"
  },
  {
    name: "Obadiah Brown Park",
    lat: 41.8179, lng: -71.4502,
    neighborhood: "West End",
    description: "Site of the innovative Obadiah Low-Flow Misting Park, a creative solution to urban heat with a new mist/splashpad and field irrigation.",
    amenities: ["Mist / Splashpad", "Field Irrigation", "Open Space"],
    slug: "obadiah-brown-park"
  },
  {
    name: "Conlan Jr. Park",
    lat: 41.8095, lng: -71.4389,
    neighborhood: "South Providence",
    description: "Home to Providence's first dedicated pickleball court, opened in 2025, alongside traditional park amenities.",
    amenities: ["Pickleball Courts", "Playground", "Recreation"],
    slug: "conlan-jr-park"
  },
  {
    name: "Donigian Park",
    lat: 41.7889, lng: -71.4061,
    neighborhood: "Elmwood",
    description: "Park with new artificial turf and futsal field replacements completed in 2025.",
    amenities: ["Artificial Turf", "Futsal Field", "Athletic Fields"],
    slug: "donigian-park"
  },
  {
    name: "Joslin Park",
    lat: 41.8009, lng: -71.4231,
    neighborhood: "West End",
    description: "Neighborhood park with a splashpad and playground under construction in 2025, plus new turf and futsal fields.",
    amenities: ["Splashpad", "Playground", "Turf Field", "Futsal"],
    slug: "joslin-park"
  },
  {
    name: "Bucklin Park",
    lat: 41.8261, lng: -71.4179,
    neighborhood: "Downtown / Federal Hill",
    description: "Downtown park featuring new bocce courts designed and installed by the Parks Maintenance team in 2025.",
    amenities: ["Bocce Courts", "Open Lawn", "Seating"],
    slug: "bucklin-park"
  },
  {
    name: "Gano Street Park",
    lat: 41.8219, lng: -71.3939,
    neighborhood: "Fox Point",
    description: "Waterfront neighborhood park with ballfield lighting and basketball court improvements underway.",
    amenities: ["Ballfield", "Basketball Court", "Waterfront Access"],
    slug: "gano-street-park"
  },
  {
    name: "Cabral Park",
    lat: 41.8062, lng: -71.4178,
    neighborhood: "South Providence",
    description: "A community park with a splashpad and playground currently under construction, representing a $1.25M investment.",
    amenities: ["Splashpad", "Playground", "Community Space"],
    slug: "cabral-park"
  },
  {
    name: "George West Park",
    lat: 41.8412, lng: -71.4312,
    neighborhood: "Charles / Wanskuck",
    description: "Neighborhood park and playground currently under renovation, representing a $580K capital investment.",
    amenities: ["Playground", "Open Space"],
    slug: "george-west-park"
  },
  {
    name: "North Burial Ground",
    lat: 41.8421, lng: -71.4156,
    neighborhood: "Charles",
    description: "Providence's historic 113-acre cemetery, offering cultural programming, tours, and serving as a cherished community space.",
    amenities: ["Historic Cemetery", "Walking Paths", "Public Programs", "Tours"],
    slug: "north-burial-ground"
  },
  {
    name: "Amtrak Station Park",
    lat: 41.8262, lng: -71.4131,
    neighborhood: "Downtown",
    description: "Urban park adjacent to Providence Station with a native plant garden maintained in partnership with U.S. Fish & Wildlife Service.",
    amenities: ["Native Plant Garden", "Urban Wildlife", "Seating"],
    slug: "amtrak-station-park"
  },
  {
    name: "Billy Taylor Park",
    lat: 41.8399, lng: -71.4071,
    neighborhood: "Mount Hope",
    description: "Mt. Hope neighborhood park featuring the newly installed Billy Taylor Park Bridge public art installation, celebrating local flora and community pride.",
    amenities: ["Public Art", "Bridge", "Open Green Space"],
    slug: "billy-taylor-park"
  },
  {
    name: "Miguel Luna Park",
    lat: 41.8289, lng: -71.4512,
    neighborhood: "Olneyville",
    description: "Neighborhood park undergoing a full $1.25M renovation and playground improvement, currently under construction.",
    amenities: ["Playground", "Open Space"],
    slug: "miguel-luna-park"
  },
  {
    name: "Peace and Plenty Park",
    lat: 41.7978, lng: -71.4289,
    neighborhood: "South Providence",
    description: "A cherished South Providence neighborhood park with an active Friends Group, slated for improvements in 2026.",
    amenities: ["Open Green Space", "Community Gathering"],
    slug: "peace-and-plenty-park"
  },
  {
    name: "Station Park",
    lat: 41.8301, lng: -71.4201,
    neighborhood: "Elmwood",
    description: "Neighborhood park with in-house renovations completed in 2025, driven by the Station Meadow Friends Group.",
    amenities: ["Open Space", "Community Stewardship"],
    slug: "station-park"
  },
  {
    name: "Bell Street Park",
    lat: 41.8190, lng: -71.4219,
    neighborhood: "West End",
    description: "West End community park with an active Friends Group dedicated to stewardship and programming.",
    amenities: ["Open Space", "Community Programs"],
    slug: "bell-street-park"
  },
  {
    name: "Triggs Memorial Golf Course",
    lat: 41.8459, lng: -71.4439,
    neighborhood: "Elmhurst",
    description: "Providence's public golf course operated in partnership with FCG Associates, offering free youth instruction and community programming.",
    amenities: ["Golf Course", "Youth Programs", "Pro Shop"],
    slug: "triggs-memorial-golf"
  },
  {
    name: "Providence City Center Rink",
    lat: 41.8227, lng: -71.4148,
    neighborhood: "Downtown",
    description: "Downtown Providence's outdoor ice skating rink, featuring a new shade sail, programmable lighting, and year-round programming.",
    amenities: ["Ice Skating", "Roller Skating", "Concerts", "Birthday Parties"],
    slug: "providence-rink"
  }
];

function initMap(mapElementId, filterFn) {
  const mapEl = document.getElementById(mapElementId);
  if (!mapEl) return;

  const map = L.map(mapElementId, {
    center: [41.818, -71.423],
    zoom: 13,
    scrollWheelZoom: false
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);

  // Custom marker icon
  const parkIcon = L.divIcon({
    className: '',
    html: `<div style="
      width: 32px; height: 32px;
      background: #55632c;
      border: 3px solid #ffffff;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -34]
  });

  const parks = filterFn ? PARKS_DATA.filter(filterFn) : PARKS_DATA;

  parks.forEach(park => {
    const depth = window.location.pathname.includes('/parks/') ? '../' : '';
    const marker = L.marker([park.lat, park.lng], { icon: parkIcon }).addTo(map);
    marker.bindPopup(`
      <div style="font-family: 'Nunito Sans', sans-serif; min-width: 200px;">
        <div style="font-weight: 800; font-size: 1rem; color: #55632c; margin-bottom: 0.3rem;">${park.name}</div>
        <div style="font-size: 0.8rem; color: #6b7a50; margin-bottom: 0.5rem;">📍 ${park.neighborhood}</div>
        <div style="font-size: 0.85rem; color: #3d4a28; line-height: 1.5; margin-bottom: 0.75rem;">${park.description.substring(0, 120)}...</div>
        <a href="${depth}parks/${park.slug}.html" style="
          display: inline-block;
          background: #55632c;
          color: white;
          font-weight: 700;
          font-size: 0.78rem;
          padding: 0.35rem 0.85rem;
          border-radius: 100px;
          text-decoration: none;
        ">Learn More →</a>
      </div>
    `, { maxWidth: 280 });
  });

  return map;
}
