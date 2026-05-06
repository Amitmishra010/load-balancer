const { hash } = require("../utils/hash");
const { RATE_LIMIT } = require("../config/config");
const metrics = require("../utils/metrics");

class LoadBalancer {
    constructor(nodes) {
        this.originalNodes = nodes;
        this.requestCount = {};
        this.buildRing();
    }

    buildRing() {
        this.nodeRing = [];

        // Weighted nodes
        this.originalNodes.forEach(n => {
            const weight = n.weight || 1;
            const virtualnodes=weight*50;
            for (let i = 0; i < virtualnodes; i++) {
                this.nodeRing.push({
                    node: n.name,
                    hash: hash(n.name +"-"+ i)
                });
            }
        });

        this.nodeRing.sort((a, b) => a.hash - b.hash);
    }

    getNode(ip) {
        const ipHash = hash(ip);

        for (let n of this.nodeRing) {
            if (ipHash <= n.hash) return n.node;
        }

        return this.nodeRing[0].node;
    }

    route(ip) {
        // Rate limiting
        this.requestCount[ip] = (this.requestCount[ip] || 0) + 1;
        if (this.requestCount[ip] > RATE_LIMIT) {
            return { error: "Rate limit exceeded" };
        }

        const node = this.getNode(ip);

        metrics.increment(node);

        return { ip, node };
    }

    addNode(node) {
        this.originalNodes.push(node);
        this.buildRing();
    }

    removeNode(nodeName) {
        this.originalNodes = this.originalNodes.filter(n => n.name !== nodeName);
        this.buildRing();
    }
}

module.exports = LoadBalancer;