from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uvicorn
import random

app = FastAPI(title="ZenNode API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: int
    name: str
    location: str
    region: str
    total_storage: float
    used_storage: float
    status: str
    uptime: float
    last_heartbeat: str

class NetworkStats(BaseModel):
    total_storage: float
    used_storage: float
    active_nodes: int
    network_uptime: float

# Sample node data
nodes_db = [
    Node(
        id=1,
        name="Node Alpha",
        location="New York, USA",
        region="North America",
        total_storage=500000,
        used_storage=325000,
        status="active",
        uptime=99.8,
        last_heartbeat=datetime.now().isoformat()
    ),
    Node(
        id=2,
        name="Node Beta",
        location="London, UK",
        region="Europe",
        total_storage=450000,
        used_storage=280000,
        status="active",
        uptime=99.9,
        last_heartbeat=datetime.now().isoformat()
    ),
    Node(
        id=3,
        name="Node Gamma",
        location="Tokyo, Japan",
        region="Asia Pacific",
        total_storage=600000,
        used_storage=410000,
        status="active",
        uptime=99.7,
        last_heartbeat=datetime.now().isoformat()
    ),
    Node(
        id=4,
        name="Node Delta",
        location="Singapore",
        region="Asia Pacific",
        total_storage=400000,
        used_storage=195000,
        status="active",
        uptime=99.9,
        last_heartbeat=datetime.now().isoformat()
    ),
    Node(
        id=5,
        name="Node Epsilon",
        location="Frankfurt, Germany",
        region="Europe",
        total_storage=550000,
        used_storage=385000,
        status="warning",
        uptime=99.5,
        last_heartbeat=datetime.now().isoformat()
    ),
    Node(
        id=6,
        name="Node Zeta",
        location="Sydney, Australia",
        region="Oceania",
        total_storage=350000,
        used_storage=175000,
        status="active",
        uptime=99.8,
        last_heartbeat=datetime.now().isoformat()
    ),
]

@app.get("/")
async def root():
    return {"message": "ZenNode API - Decentralized Storage Monitoring"}

@app.get("/api/nodes", response_model=List[Node])
async def get_nodes():
    # Simulate real-time updates
    for node in nodes_db:
        node.used_storage = max(0, min(node.total_storage, node.used_storage + random.randint(-1000, 1000)))
        node.last_heartbeat = datetime.now().isoformat()
    return nodes_db

@app.get("/api/nodes/{node_id}", response_model=Node)
async def get_node(node_id: int):
    node = next((n for n in nodes_db if n.id == node_id), None)
    if not node:
        raise HTTPException(status_code=404, detail="Node not found")
    return node

@app.get("/api/nodes/region/{region}", response_model=List[Node])
async def get_nodes_by_region(region: str):
    return [n for n in nodes_db if n.region.lower() == region.lower()]

@app.get("/api/stats/network", response_model=NetworkStats)
async def get_network_stats():
    total_storage = sum(n.total_storage for n in nodes_db)
    used_storage = sum(n.used_storage for n in nodes_db)
    active_nodes = len([n for n in nodes_db if n.status == "active"])
    return NetworkStats(
        total_storage=total_storage,
        used_storage=used_storage,
        active_nodes=active_nodes,
        network_uptime=99.9
    )

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "nodes_count": len(nodes_db),
        "active_nodes": len([n for n in nodes_db if n.status == "active"]),
        "total_storage_tb": sum(n.total_storage for n in nodes_db) / 1024
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8002)
