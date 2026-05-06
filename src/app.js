require("dotenv").config();

const express = require("express");
const LoadBalancer = require("./services/loadbalancer");
const controller = require("./controllers/lbcontroller");
const { PORT } = require("./config/config");

const app = express();
app.use(express.json());

// Initial nodes with weights
const lb = new LoadBalancer([
    { name: "Node-A", weight: 2 },
    { name: "Node-B", weight: 1 },
    { name: "Node-C", weight: 1 }
]);

controller.init(lb);

app.get("/route", controller.route);
app.get("/simulate", controller.simulate);
app.get("/stats", controller.stats);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});