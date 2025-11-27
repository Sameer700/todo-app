const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); 


const todoRoutes = require("./routes/todoRoutes");


app.use("/api/todos", todoRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running at http://localhost:${PORT}`);
});
