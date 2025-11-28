document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent page reload

  const name = document.querySelector("input[placeholder='Enter name']").value;
  const train = document.querySelector("select").value;
  const from = document.querySelector("input[placeholder='Source station']").value;
  const to = document.querySelector("input[placeholder='Destination station']").value;
  const date = document.querySelector("input[type='date']").value;

  if (!name || !train || !from || !to || !date) {
    alert("⚠️ Please fill all the details!");
    return;
  }

  let message =
    "🎟️ Railway Ticket Booked Successfully!\n\n" +
    "Passenger Name: " + name + "\n" +
    "Train: " + train + "\n" +
    "From: " + from + "\n" +
    "To: " + to + "\n" +
    "Date of Journey: " + date + "\n\n" +
    "✔️ Thank you for booking!";

  alert(message);
});
