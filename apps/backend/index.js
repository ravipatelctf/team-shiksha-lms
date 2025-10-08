const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send({"message": "Hello from Express backend!"});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
