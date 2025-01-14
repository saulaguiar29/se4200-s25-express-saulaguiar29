const express = require("express");
//const cors = require("cors");
//npm install cors
// cors is not needed for this assignment

const Cars = [
  {
    make: "Subaru",
    model: "Forester",
    price: 26000,
  },
  {
    make: "Kia",
    model: "Ev6",
    price: 50000,
  },
  {
    make: "Volkswagen",
    model: "Golf R",
    price: 45000,
  },
];

const app = express();
//app.use(whateverMiddleWareHere);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//app.use(cors()); this is not needed for this assignment

// app.get("/whateveryouwant", function (req, res) {
//   res.send("hello world"); // already includes 200 status code
// });

app.get("/cars", function (req, res) {
  res.json(Cars);
});

app.post("/cars", function (req, res) {
  console.log("Parsed request body:", req.body);
  let newCar = {
    make: req.body.make,
    model: req.body.model,
    price: req.body.price,
  };
  Cars.push(newCar);

  res.status(201).send("Created");
});
app.listen(8080, function () {
  console.log("Server ready. Listening on port 8080");
});
