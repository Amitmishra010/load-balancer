const LoadBalancer = require("../src/services/loadbalancer");

test("Same IP should map to same node", () => {
    const lb = new LoadBalancer([
        { name: "A" },
        { name: "B" }
    ]);

    const node1 = lb.route("1.1.1.1").node;
    const node2 = lb.route("1.1.1.1").node;

    expect(node1).toBe(node2);
});