
/* =====================================
   BOOKIE WEBSITE SETTINGS
===================================== */

// Replace this with your real WhatsApp Business number.
// Use country code, without + or spaces.
const BOOKIE_WHATSAPP = "2349018488303";

// Fixed charge for each reservation, not each night.
const BOOKIE_SERVICE_CHARGE = 3000;


/* =====================================
   HOTEL DATABASE
===================================== */

const hotels = [
  {
    id: 1,
    name: "Grand Meridian Hotel",
    city: "Lagos",
    image: "photo-1566073771259-6a8506099945",
    rooms: { Standard: 15000, Classic: 35000, Deluxe: 60000, Executive: 100000 }
  },
  {
    id: 2,
    name: "Royal Crest Suites",
    city: "Abuja",
    image: "photo-1542314831-068cd1dbfeeb",
    rooms: { Standard: 18000, Classic: 40000, Deluxe: 65000, Executive: 95000 }
  },
  {
    id: 3,
    name: "Golden Palace Hotel",
    city: "Port Harcourt",
    image: "photo-1564501049412-61c2a3083791",
    rooms: { Standard: 20000, Classic: 38000, Deluxe: 70000, Executive: 100000 }
  },
  {
    id: 4,
    name: "Blue Horizon Hotel",
    city: "Yenagoa",
    image: "photo-1571896349842-33c89424de2d",
    rooms: { Standard: 15000, Classic: 30000, Deluxe: 55000, Executive: 85000 }
  },
  {
    id: 5,
    name: "Crystal Bay Suites",
    city: "Lagos",
    image: "photo-1582719508461-905c673771fd",
    rooms: { Standard: 22000, Classic: 45000, Deluxe: 68000, Executive: 100000 }
  },
  {
    id: 6,
    name: "The Imperial Lodge",
    city: "Abuja",
    image: "photo-1590490360182-c33d57733427",
    rooms: { Standard: 25000, Classic: 42000, Deluxe: 75000, Executive: 100000 }
  },
  {
    id: 7,
    name: "Emerald Garden Hotel",
    city: "Warri",
    image: "photo-1568084680786-a84f91d1153c",
    rooms: { Standard: 17000, Classic: 33000, Deluxe: 58000, Executive: 90000 }
  },
  {
    id: 8,
    name: "Skyline Luxury Suites",
    city: "Lagos",
    image: "photo-1600210492486-724fe5c67fb0",
    rooms: { Standard: 20000, Classic: 48000, Deluxe: 72000, Executive: 100000 }
  },
  {
    id: 9,
    name: "Ocean Pearl Hotel",
    city: "Port Harcourt",
    image: "photo-1578683010236-d716f9a3f461",
    rooms: { Standard: 15000, Classic: 32000, Deluxe: 60000, Executive: 88000 }
  },
  {
    id: 10,
    name: "Diamond Crown Hotel",
    city: "Abuja",
    image: "photo-1596436889106-be35e843f974",
    rooms: { Standard: 23000, Classic: 45000, Deluxe: 70000, Executive: 100000 }
  },
  {
    id: 11,
    name: "Sunrise Residency",
    city: "Yenagoa",
    image: "photo-1563911302283-d2bc129e7570",
    rooms: { Standard: 18000, Classic: 36000, Deluxe: 55000, Executive: 80000 }
  },
  {
    id: 12,
    name: "Platinum Suites",
    city: "Lagos",
    image: "photo-1611892440504-42a792e24d32",
    rooms: { Standard: 25000, Classic: 50000, Deluxe: 75000, Executive: 100000 }
  },
  {
    id: 13,
    name: "Paradise View Hotel",
    city: "Warri",
    image: "photo-1602002418082-a4443e081dd1",
    rooms: { Standard: 15000, Classic: 35000, Deluxe: 62000, Executive: 90000 }
  },
  {
    id: 14,
    name: "Crown Heights Hotel",
    city: "Abuja",
    image: "photo-1613977257363-707ba9348227",
    rooms: { Standard: 20000, Classic: 40000, Deluxe: 65000, Executive: 95000 }
  },
  {
    id: 15,
    name: "Velvet Rose Suites",
    city: "Lagos",
    image: "photo-1595576508898-0ad5c879a061",
    rooms: { Standard: 22000, Classic: 38000, Deluxe: 70000, Executive: 100000 }
  },
  {
    id: 16,
    name: "Elite Grand Hotel",
    city: "Port Harcourt",
    image: "photo-1600607687939-ce8a6c25118c",
    rooms: { Standard: 25000, Classic: 48000, Deluxe: 75000, Executive: 100000 }
  },
  {
    id: 17,
    name: "Palm Residence",
    city: "Yenagoa",
    image: "photo-1601918774946-25832a4be0d6",
    rooms: { Standard: 15000, Classic: 30000, Deluxe: 52000, Executive: 85000 }
  },
  {
    id: 18,
    name: "Royal Orchid Hotel",
    city: "Abuja",
    image: "photo-1584132967334-10e028bd69f7",
    rooms: { Standard: 19000, Classic: 42000, Deluxe: 68000, Executive: 98000 }
  },
  {
    id: 19,
    name: "Heritage Luxury Inn",
    city: "Lagos",
    image: "photo-1601918774946-25832a4be0d6",
    rooms: { Standard: 20000, Classic: 45000, Deluxe: 72000, Executive: 100000 }
  },
  {
    id: 20,
    name: "The Monarch Suites",
    city: "Port Harcourt",
    image: "photo-1616486338812-3dadae4b4ace",
    rooms: { Standard: 25000, Classic: 50000, Deluxe: 80000, Executive: 100000 }
  }
];


/* =====================================
   HELPER FUNCTIONS
===================================== */

const money = amount =>
  "₦" + Number(amount).toLocaleString("en-NG");

const getHotel = id =>
  hotels.find(hotel => hotel.id === Number(id));

const today = new Date().toISOString().split("T")[0];

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =====================================
   DISPLAY HOTEL COLLECTION
===================================== */

const hotelGrid = document.getElementById("hotelGrid");

function displayHotels(list) {
  hotelGrid.innerHTML = "";

  document.getElementById("hotelCount").textContent =
    `${list.length} HOTELS`;

  if (!list.length) {
    hotelGrid.innerHTML =
      '<div class="no-results">No hotels found. Try another search.</div>';
    return;
  }

  list.forEach(hotel => {
    const roomHTML = Object.entries(hotel.rooms)
      .map(([room, price]) => `
        <div class="room-option">
          <span>${room}</span>
          <strong>${money(price)}</strong>
          <button type="button"
            onclick="selectRoom(${hotel.id}, '${room}')">
            Select
          </button>
        </div>
      `).join("");

    const imageURL =
      `https://images.unsplash.com/${hotel.image}?auto=format&fit=crop&w=900&q=80`;

    const card = document.createElement("article");
    card.className = "hotel-card";

    card.innerHTML = `
      <div class="hotel-image"
        style="background-image:url('${imageURL}')">
        <span class="hotel-location">⌖ ${hotel.city}, Nigeria</span>
      </div>

      <div class="hotel-body">
        <h3>${hotel.name}</h3>
        <p class="hotel-subtitle">Accommodation • ${hotel.city}</p>
        <div class="room-list">${roomHTML}</div>
      </div>
    `;

    hotelGrid.appendChild(card);
  });
}

displayHotels(hotels);


/* =====================================
   HOTEL SEARCH AND PRICE FILTER
===================================== */

const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");

function filterHotels() {
  const query = searchInput.value.toLowerCase().trim();
  const range = priceFilter.value;

  const filtered = hotels.filter(hotel => {
    const matchesSearch =
      hotel.name.toLowerCase().includes(query) ||
      hotel.city.toLowerCase().includes(query);

    const prices = Object.values(hotel.rooms);
    const lowestPrice = Math.min(...prices);

    let matchesPrice = true;

    if (range === "budget") {
      matchesPrice = lowestPrice < 30000;
    } else if (range === "standard") {
      matchesPrice = prices.some(p => p >= 30000 && p < 50000);
    } else if (range === "premium") {
      matchesPrice = prices.some(p => p >= 50000 && p < 75000);
    } else if (range === "luxury") {
      matchesPrice = prices.some(p => p >= 75000);
    }

    return matchesSearch && matchesPrice;
  });

  displayHotels(filtered);
}

searchInput.addEventListener("input", filterHotels);
priceFilter.addEventListener("change", filterHotels);


/* =====================================
   BOOKING FORM HOTEL AND ROOM SELECTION
===================================== */

const hotelSelect = document.getElementById("hotelSelect");
const roomSelect = document.getElementById("roomSelect");

hotels.forEach(hotel => {
  const option = document.createElement("option");
  option.value = hotel.id;
  option.textContent = `${hotel.name} - ${hotel.city}`;
  hotelSelect.appendChild(option);
});

hotelSelect.addEventListener("change", () => {
  const hotel = getHotel(hotelSelect.value);

  roomSelect.innerHTML = '<option value="">Choose a room</option>';
  roomSelect.disabled = !hotel;

  if (hotel) {
    Object.entries(hotel.rooms).forEach(([room, price]) => {
      const option = document.createElement("option");
      option.value = room;
      option.textContent = `${room} - ${money(price)} per night`;
      roomSelect.appendChild(option);
    });
  }

  calculatePrice();
});

roomSelect.addEventListener("change", calculatePrice);


/* =====================================
   SELECT ROOM FROM HOTEL CARD
===================================== */

function selectRoom(hotelId, roomName) {
  hotelSelect.value = hotelId;
  hotelSelect.dispatchEvent(new Event("change"));

  roomSelect.value = roomName;
  calculatePrice();

  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}


/* =====================================
   DATE AND PRICE CALCULATION
===================================== */

const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

checkIn.min = today;
checkOut.min = today;

checkIn.addEventListener("change", () => {
  checkOut.min = checkIn.value || today;

  if (checkOut.value && checkOut.value <= checkIn.value) {
    checkOut.value = "";
  }

  calculatePrice();
});

checkOut.addEventListener("change", calculatePrice);

document.getElementById("guests")
  .addEventListener("change", calculatePrice);

function getNights() {
  if (!checkIn.value || !checkOut.value) return 0;

  const start = new Date(checkIn.value + "T00:00:00");
  const end = new Date(checkOut.value + "T00:00:00");

  const difference = end - start;

  if (difference <= 0) return 0;

  return Math.round(difference / (1000 * 60 * 60 * 24));
}

function calculatePrice() {
  const hotel = getHotel(hotelSelect.value);
  const room = roomSelect.value;
  const nights = getNights();

  let roomPrice = 0;
  let accommodationTotal = 0;
  let grandTotal = 0;

  if (hotel && room && nights > 0) {
    roomPrice = hotel.rooms[room];
    accommodationTotal = roomPrice * nights;

    // Booking charge is added ONCE per reservation.
    grandTotal = accommodationTotal + BOOKIE_SERVICE_CHARGE;
  }

  document.getElementById("roomCost").textContent =
    money(accommodationTotal);

  document.getElementById("nightCount").textContent =
    `${nights} ${nights === 1 ? "night" : "nights"}`;

  document.getElementById("totalCost").textContent =
    money(grandTotal);
}


/* =====================================
   SUBMIT BOOKING REQUEST TO WHATSAPP
===================================== */

document.getElementById("bookingForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    if (BOOKIE_WHATSAPP === "2348000000000") {
      alert("Please add your real BOOKIE WhatsApp number in script.js first.");
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const hotel = getHotel(hotelSelect.value);
    const room = roomSelect.value;
    const guests = document.getElementById("guests").value;
    const notes = document.getElementById("notes").value.trim();
    const nights = getNights();

    if (!hotel || !room) {
      alert("Please select a hotel and room category.");
      return;
    }

    if (nights < 1) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }

    const accommodationTotal = hotel.rooms[room] * nights;
    const total = accommodationTotal + BOOKIE_SERVICE_CHARGE;

    const message = `
*NEW BOOKIE ACCOMMODATION REQUEST*

*Customer Details*
Name: ${name}
Phone: ${phone}

*Hotel Details*
Hotel: ${hotel.name}
Location: ${hotel.city}, Nigeria
Room: ${room}
Price per night: ${money(hotel.rooms[room])}

*Reservation Details*
Check-in: ${checkIn.value}
Check-out: ${checkOut.value}
Number of nights: ${nights}
Guests: ${guests}

*PRICE BREAKDOWN*
Accommodation: ${money(accommodationTotal)}
BOOKIE service charge: ${money(BOOKIE_SERVICE_CHARGE)}
*Estimated total: ${money(total)}*

Additional requests:
${notes || "None"}

Please check hotel availability and confirm the reservation.

_Note: This is a booking request, not a confirmed reservation._
    `.trim();

    const whatsappURL =
      `https://wa.me/${BOOKIE_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });


/* =====================================
   FLOATING WHATSAPP BUTTON
===================================== */

document.getElementById("floatingWhatsApp")
  .addEventListener("click", function(event) {
    event.preventDefault();

    if (BOOKIE_WHATSAPP === "2348000000000") {
      alert("Please add your real BOOKIE WhatsApp number in script.js first.");
      return;
    }

    const message = encodeURIComponent(
      "Hello BOOKIE, I would like to make an accommodation enquiry."
    );

    window.open(
      `https://wa.me/${BOOKIE_WHATSAPP}?text=${message}`,
      "_blank"
    );
  });


/* =====================================
   MOBILE NAVIGATION
===================================== */

document.getElementById("menuToggle")
  .addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});
            
