import express from "express";

const app = express();
const PORT = 5001;


app.use(express.json());


let bookings = [
  {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    event: "AI Workshop",
  },
  {
    id: 2,
    name: "Bob",
    email: "bob@example.com",
    event: "Web Development Bootcamp",
  },
];


app.get("/api/bookings", (req, res) => {
  res.status(200).json(bookings);
});


app.post("/api/bookings", (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ message: "All fields are required (name, email, event)" });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    event,
  };

  bookings.push(newBooking);

  res.status(201).json({
    message: "Booking created successfully!",
    booking: newBooking,
  });
});


app.get("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find(b => b.id === id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.status(200).json(booking);
});


app.put("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const { name, email, event } = req.body;

  bookings[index] = {
    ...bookings[index],
    name: name || bookings[index].name,
    email: email || bookings[index].email,
    event: event || bookings[index].event,
  };

  res.status(200).json({
    message: "Booking updated successfully",
    booking: bookings[index],
  });
});


app.delete("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  bookings.splice(index, 1);
  res.status(200).json({ message: "Booking cancelled successfully" });
});


app.listen(PORT, () => {
  console.log(`🚀 Synergia Event Booking API running on port ${PORT}`);
});
