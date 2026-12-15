const BOOKIESAFE_WHATSAPP = "2349018488303"; // Replace with your WhatsApp number
const SERVICE_CHARGE = 3000;

const hotels = [
  {name:"Grand Meridian Hotel",city:"Lagos",image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",rooms:{Standard:15000,Executive:35000,Deluxe:60000,Executive:100000}},
  {name:"Royal Crest Suites",city:"Abuja",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",rooms:{Standard:18000,Executive:40000,Deluxe:65000,Executive:95000}},
  {name:"Golden Palace Hotel",city:"Port Harcourt",image:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",rooms:{Standard:20000,Classic:38000,Deluxe:70000,Executive:100000}},
  {name:"Blue Horizon Hotel",city:"Yenagoa",image:"https://images.unsplash.com/photo-1578774204375-826dc5d996ed?auto=format&fit=crop&w=900&q=80",rooms:{Standard:15000,Classic:30000,Deluxe:55000,Executive:85000}},
  {name:"Crystal Bay Suites",city:"Lagos",image:"https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80",rooms:{Standard:22000,Classic:45000,Deluxe:68000,Executive:100000}},
  {name:"The Imperial Lodge",city:"Abuja",image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",rooms:{Standard:25000,Classic:42000,Deluxe:75000,Executive:100000}},
  {name:"Emerald Garden Hotel",city:"Warri",image:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",rooms:{Standard:17000,Classic:33000,Deluxe:58000,Executive:90000}},
  {name:"Skyline Luxury Suites",city:"Lagos",image:"https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=900&q=80",rooms:{Standard:20000,Classic:48000,Deluxe:72000,Executive:100000}},
  {name:"Ocean Pearl Hotel",city:"Port Harcourt",image:"https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80",rooms:{Standard:15000,Classic:32000,Deluxe:60000,Executive:88000}},
  {name:"Diamond Crown Hotel",city:"Abuja",image:"https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",rooms:{Standard:23000,Classic:45000,Deluxe:70000,Executive:100000}},
  {name:"Sunrise Residency",city:"Yenagoa",image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",rooms:{Standard:18000,Classic:36000,Deluxe:55000,Executive:80000}},
  {name:"Platinum Suites",city:"Lagos",image:"https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80",rooms:{Standard:25000,Classic:50000,Deluxe:75000,Executive:100000}},
  {name:"Paradise View Hotel",city:"Warri",image:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",rooms:{Standard:15000,Classic:35000,Deluxe:62000,Executive:90000}},
  {name:"Crown Heights Hotel",city:"Abuja",image:"https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",rooms:{Standard:20000,Classic:40000,Deluxe:65000,Executive:95000}},
  {name:"Velvet Rose Suites",city:"Port Harcourt",image:"https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",rooms:{Standard:22000,Classic:38000,Deluxe:70000,Executive:100000}},
  {name:"Elite Grand Hotel",city:"Lagos",image:"https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=900&q=80",rooms:{Standard:25000,Classic:48000,Deluxe:75000,Executive:100000}},
  {name:"Palm Residence",city:"Yenagoa",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",rooms:{Standard:15000,Classic:30000,Deluxe:52000,Executive:85000}},
  {name:"Royal Orchid Hotel",city:"Warri",image:"https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",rooms:{Standard:19000,Classic:42000,Deluxe:68000,Executive:98000}},
  {name:"Heritage Luxury Inn",city:"Abuja",image:"https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=900&q=80",rooms:{Standard:20000,Classic:45000,Deluxe:72000,Executive:100000}},
  {name:"The Monarch Suites",city:"Lagos",image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",rooms:{Standard:25000,Classic:50000,Deluxe:80000,Executive:100000}}
];

const hotelGrid = document.getElementById("hotelGrid");
const hotelSelect = document.getElementById("hotelSelect");
const roomSelect = document.getElementById("roomSelect");

function money(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

function renderHotels() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const maxPrice = document.getElementById("priceFilter").value;

  const filtered = hotels.filter(hotel => {
    const matchesSearch =
      hotel.name.toLowerCase().includes(search) ||
      hotel.city.toLowerCase().includes(search);

    const matchesPrice =
      maxPrice === "all" ||
      Object.values(hotel.rooms).some(price => price <= Number(maxPrice));

    return matchesSearch && matchesPrice;
  });

  hotelGrid.innerHTML = "";

  if (!filtered.length) {
    hotelGrid.innerHTML =
      '<div class="no-results">No matching hotels found. Try another search.</div>';
    return;
  }

  filtered.forEach(hotel => {
    const roomOptions = Object.entries(hotel.rooms).map(([room, price]) =>
      `<option value="${room}">${room} — ${money(price)} / night</option>`
    ).join("");

    const card = document.createElement("article");
    card.className = "hotel-card";

    card.innerHTML = `
      <img class="hotel-image" src="${hotel.image}"
        alt="${hotel.name}" loading="lazy">

      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p class="hotel-city">📍 ${hotel.city}</p>

        <label class="room-selector-label">
          Choose your room category
          <select class="card-room-select">
            ${roomOptions}
          </select>
        </label>

        <button class="btn btn-gold choose-hotel" type="button">
          Select This Room
        </button>
      </div>
    `;

    card.querySelector(".choose-hotel").addEventListener("click", () => {
      hotelSelect.value = hotel.name;
      updateRooms();

      const selectedRoom = card.querySelector(".card-room-select").value;
      roomSelect.value = selectedRoom;

      updateEstimate();

      document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
      });
    });

    hotelGrid.appendChild(card);
  });
}

function populateHotels() {
  hotels.forEach(hotel => {
    const option = document.createElement("option");
    option.value = hotel.name;
    option.textContent = `${hotel.name} — ${hotel.city}`;
    hotelSelect.appendChild(option);
  });
}

function updateRooms() {
  roomSelect.innerHTML = '<option value="">Select a room</option>';

  const hotel = hotels.find(item => item.name === hotelSelect.value);

  if (hotel) {
    Object.entries(hotel.rooms).forEach(([room, price]) => {
      const option = document.createElement("option");
      option.value = room;
      option.textContent = `${room} — ${money(price)} per night`;
      roomSelect.appendChild(option);
    });
  }

  updateEstimate();
}

function getNights() {
  const checkIn = document.getElementById("checkIn").value;
  const checkOut = document.getElementById("checkOut").value;

  if (!checkIn || !checkOut) return 0;

  const start = new Date(checkIn + "T00:00:00");
  const end = new Date(checkOut + "T00:00:00");
  const nights = Math.round((end - start) / 86400000);

  return nights > 0 ? nights : 0;
}

function updateEstimate() {
  const hotel = hotels.find(item => item.name === hotelSelect.value);
  const room = roomSelect.value;
  const nights = getNights();

  const nightlyPrice = hotel && room ? hotel.rooms[room] : 0;
  const subtotal = nightlyPrice * nights;
  const total = subtotal + (subtotal > 0 ? SERVICE_CHARGE : 0);

  document.getElementById("nightlyPrice").textContent =
    nightlyPrice ? money(nightlyPrice) : "—";

  document.getElementById("nightCount").textContent =
    nights || "—";

  document.getElementById("roomSubtotal").textContent =
    subtotal ? money(subtotal) : "—";

  document.getElementById("estimatedTotal").textContent =
    total ? money(total) : "—";
}

function setDateMinimums() {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];

  const checkIn = document.getElementById("checkIn");
  const checkOut = document.getElementById("checkOut");

  checkIn.min = localToday;
  checkOut.min = localToday;

  checkIn.addEventListener("change", () => {
    checkOut.min = checkIn.value || localToday;

    if (checkOut.value && checkOut.value <= checkIn.value) {
      checkOut.value = "";
    }

    updateEstimate();
  });
}

document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const hotel = hotels.find(item => item.name === hotelSelect.value);
  const room = roomSelect.value;
  const guests = document.getElementById("guestCount").value;
  const checkIn = document.getElementById("checkIn").value;
  const checkOut = document.getElementById("checkOut").value;
  const notes = document.getElementById("bookingNotes").value.trim();
  const nights = getNights();

  if (!hotel || !room) {
    alert("Please select a hotel and room category.");
    return;
  }

  if (!nights) {
    alert("Please select valid check-in and check-out dates.");
    return;
  }

  if (Number(guests) < 1) {
    alert("Please enter at least one guest.");
    return;
  }

  const nightlyPrice = hotel.rooms[room];
  const subtotal = nightlyPrice * nights;
  const total = subtotal + SERVICE_CHARGE;

  const message = [
    "Hello BOOKIESAFE, I would like to make a booking request.",
    "",
    "CUSTOMER DETAILS",
    "Name: " + name,
    "Phone: " + phone,
    "",
    "BOOKING DETAILS",
    "Hotel: " + hotel.name,
    "Location: " + hotel.city,
    "Room category: " + room,
    "Guests: " + guests,
    "Check-in: " + checkIn,
    "Check-out: " + checkOut,
    "Number of nights: " + nights,
    "",
    "PRICE BREAKDOWN",
    "Price per night: " + money(nightlyPrice),
    "Accommodation subtotal: " + money(subtotal),
    "BOOKIESAFE service charge: " + money(SERVICE_CHARGE),
    "Estimated total: " + money(total),
    "",
    "Additional requests: " + (notes || "None"),
    "",
    "Please verify availability and final price with the hotel.",
    "I understand this is a booking request, not a confirmed reservation."
  ].join("\n");

  window.open(
    "https://wa.me/" + BOOKIESAFE_WHATSAPP + "?text=" + encodeURIComponent(message),
    "_blank"
  );
});

document.getElementById("searchInput").addEventListener("input", renderHotels);
document.getElementById("priceFilter").addEventListener("change", renderHotels);

hotelSelect.addEventListener("change", updateRooms);
roomSelect.addEventListener("change", updateEstimate);
document.getElementById("checkIn").addEventListener("change", updateEstimate);
document.getElementById("checkOut").addEventListener("change", updateEstimate);

document.getElementById("contactWhatsApp").href =
  "https://wa.me/" + BOOKIESAFE_WHATSAPP +
  "?text=" + encodeURIComponent("Hello BOOKIESAFE, I need assistance.");

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

populateHotels();
renderHotels();
setDateMinimums();
updateEstimate();
   
