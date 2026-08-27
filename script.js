// Search bus button (index.html → buses.html)
function searchBus(){
    window.location.href = "buses.html";
}


// Bus data
const buses = [
{
name: "Express Travels",
departure: "08:00 AM",
arrival: "02:00 PM",
price: 500
},

{
name: "Super Fast Bus",
departure: "10:00 AM",
arrival: "04:00 PM",
price: 450
},

{
name: "Green Line Travels",
departure: "09:30 AM",
arrival: "03:30 PM",
price: 550
}
];


// Display buses on buses.html
if(document.getElementById("busList")){

let output = "";

buses.forEach((bus,index)=>{

output += `
<div class="bus-card">

<h3>${bus.name}</h3>
<p>Departure: ${bus.departure}</p>
<p>Arrival: ${bus.arrival}</p>
<p>Price: ₹${bus.price}</p>

<button onclick="bookBus(${index})">Book Now</button>

</div>
`;

});

document.getElementById("busList").innerHTML = output;

}


// When user clicks Book Now
function bookBus(index){

localStorage.setItem("selectedBus", JSON.stringify(buses[index]));

window.location.href = "seats.html";

}


// Seat selection system
if(document.getElementById("seatContainer")){

let seatContainer = document.getElementById("seatContainer");

let selectedSeats = [];

for(let i=1; i<=20; i++){

let seat = document.createElement("button");

seat.innerText = i;

seat.style.margin = "5px";

seat.onclick = function(){

if(!selectedSeats.includes(i)){
selectedSeats.push(i);
}

document.getElementById("selectedSeats").innerText = selectedSeats;

localStorage.setItem("seats", JSON.stringify(selectedSeats));

};

seatContainer.appendChild(seat);

}

}


// Move to passenger details page
function goPassenger(){
window.location.href = "passenger.html";
}


// Confirm booking (passenger.html → confirmation.html)
function confirmBooking(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;

let booking = {
name: name,
email: email,
phone: phone,
bus: JSON.parse(localStorage.getItem("selectedBus")),
seats: JSON.parse(localStorage.getItem("seats")),
id: Math.floor(Math.random()*100000)
};

localStorage.setItem("booking", JSON.stringify(booking));

window.location.href = "confirmation.html";

}