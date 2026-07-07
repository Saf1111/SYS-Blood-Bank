async function loadDonors() {

try {

// Get elements safely
const donorList =
document.getElementById("donorList");

const bloodFilter =
document.getElementById("filterBlood");

const typeFilter =
document.getElementById("filterType");

const totalDonors =
document.getElementById("totalDonors");

// Stop if element missing
if (!donorList) return;

// Fetch donors
const res =
await fetch("/api/donors");

const donors =
await res.json();

let filteredDonors = donors;


// Apply Blood Filter

if (bloodFilter &&
bloodFilter.value !== "") {

filteredDonors =
filteredDonors.filter(donor =>

donor.bloodGroup ===
bloodFilter.value

);

}


// Apply Donation Type Filter

if (typeFilter &&
typeFilter.value !== "") {

filteredDonors =
filteredDonors.filter(donor =>

donor.donationType ===
typeFilter.value

);

}


// Update count

if (totalDonors) {

totalDonors.innerText =
filteredDonors.length;

}


// Clear list

donorList.innerHTML = "";


// Show donors

filteredDonors.forEach(donor => {

// ⭐ ADD STATUS LOGIC HERE

let statusText = "";

// Read availability correctly

const availability =
(donor.availability || "Available").trim();

const country =
(donor.country || "").trim().toLowerCase();

// Case 1 — Not Available

if (availability === "Unavailable") {

statusText = "🔴 Not Available";

}

// Case 2 — Abroad

else if (country !== "india") {

statusText =
"🟡 Abroad (" +
donor.country +
")";

}

// Case 3 — Available

else {

statusText = "🟢 Available";

}


// Create Card

const card =
document.createElement("div");

card.className = "card";

card.innerHTML = `

<div class="blood-badge">
${donor.bloodGroup}
</div>

<h3>${donor.name}</h3>

<p>
<strong>Location:</strong>
${donor.location}
</p>

<p>
<strong>Country:</strong>
${donor.country}
</p>

<p>
<strong>Type:</strong>
${donor.donationType || "Blood"}
</p>

<p>
<strong>Status:</strong>
${statusText}
</p>

<div class="contact-buttons">

<a href="tel:${donor.phone}"
class="call-btn">
📞 Call
</a>

<a href="https://wa.me/${donor.phone}"
target="_blank"
class="whatsapp-btn">
💬 WhatsApp
</a>

</div>

`;

donorList.appendChild(card);

});

}

catch (error) {

console.error("Error loading donors:", error);

}

}



// Load automatically on page open

window.onload = loadDonors;

function setView(type) {

const list =
document.getElementById("donorList");

const buttons =
document.querySelectorAll(".view-btn");

buttons.forEach(btn =>
btn.classList.remove("active-view")
);

if (type === "list") {

list.classList.add("list-view");

buttons[1].classList.add("active-view");

} else {

list.classList.remove("list-view");

buttons[0].classList.add("active-view");

}

}