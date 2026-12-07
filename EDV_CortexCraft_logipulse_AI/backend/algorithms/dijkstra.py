"""
Dijkstra's Shortest Path Algorithm
Used by the Route Optimization Engine to find minimum-cost paths.

Graph representation: adjacency dict  {node: [(neighbour, cost), ...]}
Cost function is risk-adjusted per industry profile.
"""

import heapq
from typing import Dict, List, Optional, Tuple


def dijkstra(
    graph: Dict[str, List[Tuple[str, float]]],
    source: str,
    target: str,
) -> Tuple[Optional[float], List[str]]:
    """
    Standard Dijkstra finding the minimum-cost path from *source* to *target*.

    Parameters
    ----------
    graph  : {node: [(neighbour, edge_cost), ...]}
    source : start node label
    target : end node label

    Returns
    -------
    (total_cost, path_list)  — (None, []) if no path found.
    """
    # dist[v] = best known cost from source
    dist: Dict[str, float] = {source: 0.0}
    prev: Dict[str, Optional[str]] = {source: None}
    # min-heap: (cost, node)
    heap: List[Tuple[float, str]] = [(0.0, source)]

    while heap:
        cost, u = heapq.heappop(heap)

        if u == target:
            return cost, _reconstruct(prev, source, target)

        if cost > dist.get(u, float("inf")):
            continue  # stale entry

        for v, edge_cost in graph.get(u, []):
            new_cost = cost + edge_cost
            if new_cost < dist.get(v, float("inf")):
                dist[v] = new_cost
                prev[v] = u
                heapq.heappush(heap, (new_cost, v))

    return None, []  # no path


def _reconstruct(prev: Dict[str, Optional[str]], source: str, target: str) -> List[str]:
    path: List[str] = []
    node: Optional[str] = target
    while node is not None:
        path.append(node)
        node = prev.get(node)
    path.reverse()
    if path and path[0] == source:
        return path
    return []


# ── Convenience: build a simple graph from a list of edges ──────────────────
def build_graph(edges: List[Tuple[str, str, float]]) -> Dict[str, List[Tuple[str, float]]]:
    """Build undirected graph from list of (u, v, cost) tuples."""
    graph: Dict[str, List[Tuple[str, float]]] = {}
    for u, v, cost in edges:
        graph.setdefault(u, []).append((v, cost))
        graph.setdefault(v, []).append((u, cost))
    return graph
