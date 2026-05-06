const { generateRandomIP } = require("../utils/ip");
const metrics = require("../utils/metrics");

let lb;

function init(loadBalancerInstance) {
    lb = loadBalancerInstance;
}

function route(req, res) {
    const ip = req.query.ip || generateRandomIP();
    const result = lb.route(ip);
    res.json(result);
}

function simulate(req, res) {
    let results = [];

    for (let i = 0; i < 10; i++) {
        const ip = generateRandomIP();
        results.push(lb.route(ip));
    }

    res.json(results);
}

function stats(req, res) {
    res.json(metrics.getStats());
}

module.exports = { init, route, simulate, stats };