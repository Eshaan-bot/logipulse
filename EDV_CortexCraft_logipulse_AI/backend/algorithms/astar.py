"""
A* (A-Star) Shortest Path Algorithm
Uses a heuristic to guide search toward the goal, more efficient than Dijkstra
when a good heuristic is available (e.g. Euclidean/Manhattan distance).

Nodes can optionally carry (x, y) coordinates for the heuristic.
Falls back to Dijkstra-style (h=0) when no coordinates provided.
"""

import heapq
import math
from typing import Callable, Dict, List, Optional, Tuple


NodeCoords = Dict[str, Tuple[float, float]]  # {node: (lat, lon)}


def astar(
    graph:  Dict[str, List[Tuple[str, float]]],
    source: str,
    target: str,
    coords: Optional[NodeCoords] = None,
    heuristic: Optional[Callable[[str, str, Optional[NodeCoords]], float]] = None,
) -> Tuple[Optional[float], List[str]]:
    """
    A* algorithm returning minimum-cost path.

    Parameters
    ----------
    graph     : adjacency dict {node: [(neighbour, cost), ...]}
    source    : start node
    target    : end node
    coords    : optional {node: (lat, lon)} for geo heuristic
    heuristic : optional fn(u, goal, coords) → float estimate

    Returns
    -------
    (total_cost, path_list)  — (None, []) if no path found.
    """
    h = heuristic or _haversine_heuristic

    g_score: Dict[str, float] = {source: 0.0}
    f_score: Dict[str, float] = {source: h(source, target, coords)}
    prev:    Dict[str, Optional[str]] = {source: None}

    # heap: (f_score, g_score_tiebreak, node)
    heap: List[Tuple[float, float, str]] = [(f_score[source], 0.0, source)]

    while heap:
        _, g, u = heapq.heappop(heap)

        if u == target:
            return g_score[u], _reconstruct(prev, source, target)

        if g > g_score.get(u, float("inf")):
            continue  # stale entry

        for v, edge_cost in graph.get(u, []):
            tentative_g = g_score[u] + edge_cost
            if tentative_g < g_score.get(v, float("inf")):
                g_score[v] = tentative_g
                prev[v] = u
                f = tentative_g + h(v, target, coords)
                f_score[v] = f
                heapq.heappush(heap, (f, tentative_g, v))

    return None, []


# ── Heuristics ───────────────────────────────────────────────────────────────

def _haversine_heuristic(
    u: str,
    goal: str,
    coords: Optional[NodeCoords],
) -> float:
    """Haversine straight-line distance as admissible lower-bound heuristic."""
    if not coords or u not in coords or goal not in coords:
        return 0.0
    lat1, lon1 = math.radians(coords[u][0]),    math.radians(coords[u][1])
    lat2, lon2 = math.radians(coords[goal][0]), math.radians(coords[goal][1])
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(a))   # km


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
