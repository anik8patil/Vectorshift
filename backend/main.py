from typing import Any, Dict, List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    type: Optional[str] = None
    data: Dict[str, Any] = {}


class Edge(BaseModel):
    id: Optional[str] = None
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Return True if the directed graph (nodes, edges) is acyclic.
    Uses DFS with a recursion stack (white/gray/black set algorithm).
    """
    adjacency: Dict[str, List[str]] = {}
    for node in nodes:
        adjacency[node.id] = []
    for edge in edges:
        if edge.source in adjacency:
            adjacency[edge.source].append(edge.target)
        else:
            adjacency[edge.source] = [edge.target]

    visited: Dict[str, int] = {}  # 0 = unvisited, 1 = visiting, 2 = done

    def dfs(node_id: str) -> bool:
        state = visited.get(node_id, 0)
        if state == 1:
            # Found a back-edge -> cycle
            return False
        if state == 2:
            return True

        visited[node_id] = 1
        for neighbor in adjacency.get(node_id, []):
            if not dfs(neighbor):
                return False
        visited[node_id] = 2
        return True

    for n in adjacency.keys():
        if visited.get(n, 0) == 0:
            if not dfs(n):
                return False
    return True


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag_flag = is_dag(pipeline.nodes, pipeline.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag_flag,
    }

