### Load Balancer with Consistent Hashing

##  Overview

This project implements a **custom load balancer** using **consistent hashing** instead of random routing.
It ensures that the same client IP is always routed to the same server node, even when nodes are added or removed.



##  Features

*  Consistent Hashing (no random routing)
*  Same IP -> Same Node mapping
*  Balanced distribution using **Virtual Nodes**
*  Dynamic node addition/removal
*  Rate limiting (basic)
*  Request logging
*  Metrics dashboard (`/stats` endpoint)

----------

##  Algorithm Used

### Consistent Hashing

Instead of randomly selecting a node, the system:

1. Hashes the incoming IP address
2. Hashes all server nodes
3. Places both on a logical **hash ring**
4. Routes the request to the nearest node on the ring

### Why this approach?

*  Ensures **session consistency**
*  Minimizes redistribution when nodes change
*  Scales efficiently

---

##  Improvement: Virtual Nodes

Initially, using a single hash per node caused uneven distribution.
To fix this, **virtual nodes** were introduced:

* Each physical node is represented multiple times on the hash ring
* This ensures **uniform load distribution** across all nodes

---

##  API Endpoints

###  1. Route Request

```bash
GET /route?ip=1.2.3.4
```

Returns the node handling the request.

---

###  2. Simulate Traffic

```bash
GET /simulate
```

Simulates multiple requests with random IPs.

---

###  3. View Metrics

```bash
GET /stats
```

Returns request count per node.

---

##  Setup Instructions

```bash
npm install
node src/app.js
```

Server runs at:

```
http://localhost:3000
```

---

##  Example

### Request:

```
/route?ip=192.168.1.1
```

### Response:

```json
{
  "ip": "192.168.1.1",
  "node": "Node-A"
}
```

---

##  Metrics Example

```
/stats
```

```json
{
  "Node-A": 3,
  "Node-C": 4,
  "Node-B": 3
}
```

---

##  Why Not Random Routing?

Random routing:

*  No consistency
*  Breaks sessions
*  Poor caching

Consistent hashing:

*  Stable routing
*  Scalable
*  Production-friendly

---

##  Future Improvements

* Redis-based rate limiting
* Health check system for nodes
* Binary search optimization (O(log N))
* Real-time dashboard (UI)

---

##  Author

Amit Mishra NIT DELHI
