const express = require("express");
const cors = require("cors");

const authRoutes = require(
  "./modules/auth/auth.routes"
);

const taskRoutes =
require('./modules/task/task.routes');



const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  '/api/task',
  taskRoutes,
);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(3000, () => {
  console.log(
    "Server running on port 3000"
  );
});