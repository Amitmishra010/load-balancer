let nodeStats = {};

function increment(node) {
    nodeStats[node] = (nodeStats[node] || 0) + 1;
}

function getStats() {
    return nodeStats;
}

module.exports = { increment, getStats };