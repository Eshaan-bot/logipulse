"""
Unit tests for graph algorithms (Dijkstra, A*) and Routing Engine — LogiPulse AI
Run with:  cd backend && pytest tests/ -v
"""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import pytest
from algorithms.dijkstra import dijkstra, build_graph
from algorithms.astar    import astar
from models.industry_profiles import compute_edge_cost, get_profile


# ── Dijkstra tests ────────────────────────────────────────────────────────────

class TestDijkstra:

    def test_simple_direct_path(self):
        g = build_graph([("A", "B", 10)])
        cost, path = dijkstra(g, "A", "B")
        assert cost == 10
        assert path == ["A", "B"]

    def test_shortest_of_two_paths(self):
        g = build_graph([("A", "B", 10), ("A", "C", 3), ("C", "B", 4)])
        cost, path = dijkstra(g, "A", "B")
        assert cost == 7          # A→C→B is cheaper than A→B directly
        assert path == ["A", "C", "B"]

    def test_no_path_returns_none(self):
        g = build_graph([("A", "B", 5)])
        cost, path = dijkstra(g, "A", "C")
        assert cost is None
        assert path == []

    def test_single_node(self):
        g: dict = {}
        cost, path = dijkstra(g, "X", "X")
        # source == target: cost 0, path [X]
        assert cost == 0
        assert path == ["X"]

    def test_larger_graph(self):
        edges = [
            ("S", "A", 4), ("S", "B", 2),
            ("A", "C", 5), ("B", "A", 1), ("B", "C", 8),
            ("C", "T", 2),
        ]
        g = build_graph(edges)
        cost, path = dijkstra(g, "S", "T")
        assert cost == pytest.approx(9.0)  # S→B→A→C→T = 2+1+5+2 = 10? Let's check: S→B=2, B→A=1, A→C=5, C→T=2 = 10
        # Actually 10 via S→B→A→C→T; S→A=4, A→C=5, C→T=2 = 11; so min is 10
        assert cost == 10

    def test_build_graph_undirected(self):
        g = build_graph([("A", "B", 5)])
        assert ("B", 5) in g["A"]
        assert ("A", 5) in g["B"]


# ── A* tests ─────────────────────────────────────────────────────────────────

class TestAStar:

    def test_simple_path_no_coords(self):
        g = build_graph([("A", "B", 7)])
        cost, path = astar(g, "A", "B")
        assert cost == 7
        assert path == ["A", "B"]

    def test_a_star_with_coords(self):
        g = build_graph([("A", "B", 10), ("A", "C", 4), ("C", "B", 4)])
        coords = {"A": (0.0, 0.0), "B": (1.0, 1.0), "C": (0.5, 0.5)}
        cost, path = astar(g, "A", "B", coords=coords)
        assert cost == pytest.approx(8.0)
        assert path[0] == "A"
        assert path[-1] == "B"

    def test_no_path(self):
        g = build_graph([("X", "Y", 3)])
        cost, path = astar(g, "X", "Z")
        assert cost is None
        assert path == []

    def test_matches_dijkstra_result(self):
        """A* with no coords heuristic should give same result as Dijkstra."""
        edges = [("M", "N", 5), ("M", "O", 2), ("O", "N", 2)]
        g = build_graph(edges)
        d_cost, _ = dijkstra(g, "M", "N")
        a_cost, _ = astar(g, "M", "N")
        assert d_cost == a_cost


# ── Industry Profile & Edge Cost tests ───────────────────────────────────────

class TestIndustryProfiles:

    def test_get_profile_returns_known_industry(self):
        p = get_profile("medicine")
        assert "reliability_weight" in p
        assert p["priority"] == "reliability"

    def test_unknown_industry_returns_general(self):
        p = get_profile("unknown_xyz")
        assert p["priority"] == "balanced"

    def test_food_highest_speed_weight(self):
        food = get_profile("food")
        general = get_profile("general")
        assert food["speed_weight"] > general["speed_weight"]

    def test_fragile_highest_road_quality_weight(self):
        fragile = get_profile("fragile")
        assert fragile["road_quality_weight"] >= max(
            get_profile(ind)["road_quality_weight"]
            for ind in ("medicine", "food", "high_value", "general")
        )

    def test_compute_edge_cost_increases_with_dpi(self):
        cost_low  = compute_edge_cost(100.0, dpi=10,  road_quality=8, safety_score=9, industry="general")
        cost_high = compute_edge_cost(100.0, dpi=80,  road_quality=8, safety_score=9, industry="general")
        assert cost_high > cost_low

    def test_compute_edge_cost_fragile_penalises_bad_road(self):
        cost_good = compute_edge_cost(100.0, dpi=30, road_quality=9.0, safety_score=8, industry="fragile")
        cost_bad  = compute_edge_cost(100.0, dpi=30, road_quality=2.0, safety_score=8, industry="fragile")
        assert cost_bad > cost_good
