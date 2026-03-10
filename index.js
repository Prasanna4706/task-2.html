document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let roomPrice = document.getElementById("room").value;
let nights = document.getElementById("nights").value;

let total = roomPrice * nights;

document.getElementById("result").innerHTML =
"Booking Confirmed for " + name +
"<br>Total Cost: ₹" + total;

});