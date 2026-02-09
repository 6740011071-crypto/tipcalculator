const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/calculate", (req, res) => {
  const { bill, percent } = req.body;

  const tip = bill * (percent / 100);
  const total = Number(bill) + tip;

  res.json({ tip, total });
});

app.listen(port, () => {
  console.log("Server running at http://localhost:" + port);
});
