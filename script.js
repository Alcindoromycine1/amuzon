// Global array to store all booking objects
let bookingsArray = [];

// Function to handle making a booking
function bookTable(event) {
  event.preventDefault(); 

  const name = document.getElementById("customerName").value;
  const email = document.getElementById("customerEmail").value;
  const guests = document.getElementById("guestCount").value;
  const time = document.getElementById("bookingTime").value;

  const bookingDetails = {
    customerName: name,
    customerEmail: email,
    numberOfGuests: guests,
    bookingTime: time
  };

  bookingsArray.push(bookingDetails);

  const notification = document.getElementById("bookingNotification");
  notification.textContent = `Success! Thank you ${name}, your booking for ${guests} guests at ${time} has been saved.`;
  notification.style.color = "green";

  document.getElementById("bookingForm").reset();
}

// Function to search for a booking by email
function searchBooking(event) {
  event.preventDefault();
  
  const searchEmail = document.getElementById("searchEmail").value;
  const resultDiv = document.getElementById("searchResult");
  
  const foundBooking = bookingsArray.find(booking => booking.customerEmail === searchEmail);

  if (foundBooking) {
    resultDiv.textContent = `Booking Found! Name: ${foundBooking.customerName} | Guests: ${foundBooking.numberOfGuests} | Time: ${foundBooking.bookingTime}`;
    resultDiv.style.color = "green";
  } else {
    resultDiv.textContent = "No booking found with that email address.";
    resultDiv.style.color = "red";
  }
}