const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const recommendationRoute = require("./routes/recommendation");

app.use("/api/recommend", recommendationRoute);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});