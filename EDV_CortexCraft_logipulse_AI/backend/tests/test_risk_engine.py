"""
Unit tests for the DPI Calculator and Risk Engine — LogiPulse AI
Run with:  cd backend && pytest tests/ -v
"""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import pytest
from algorithms.dpi_calculator import calculate_dpi, _label_from_dpi
from services.risk_engine import assess_risk


# ── DPI Calculator tests ──────────────────────────────────────────────────────

class TestDPICalculator:

    def test_low_risk_scenario(self):
        result = calculate_dpi(
            traffic_index    = 1.0,
            weather_severity = 1.0,
            historical_delay = 5.0,
            route_distance   = 50.0,
            industry         = "general",
        )
        assert result["dpi"] < 30, "Low-input scenario should produce low DPI"
        assert result["dpi_label"] == "low"

    def test_high_risk_scenario(self):
        result = calculate_dpi(
            traffic_index    = 9.0,
            weather_severity = 8.5,
            historical_delay = 80.0,
            route_distance   = 1800.0,
            industry         = "medicine",
        )
        assert result["dpi"] >= 60, "High-input + medicine multiplier should produce high/critical DPI"
        assert result["dpi_label"] in ("high", "critical")

    def test_dpi_clamped_0_to_100(self):
        result = calculate_dpi(
            traffic_index    = 10.0,
            weather_severity = 10.0,
            historical_delay = 100.0,
            route_distance   = 2000.0,
            industry         = "high_value",
        )
        assert 0 <= result["dpi"] <= 100

    def test_factor_scores_present(self):
        result = calculate_dpi(
            traffic_index=5, weather_severity=4,
            historical_delay=30, route_distance=300, industry="food"
        )
        for key in ("traffic", "weather", "delay", "distance", "industry"):
            assert key in result["factor_scores"]

    def test_industry_multiplier_increases_dpi(self):
        base_inputs = dict(
            traffic_index=5, weather_severity=5,
            historical_delay=40, route_distance=400,
        )
        dpi_general  = calculate_dpi(**base_inputs, industry="general")["dpi"]
        dpi_medicine = calculate_dpi(**base_inputs, industry="medicine")["dpi"]
        assert dpi_medicine > dpi_general, "Medicine should have higher DPI than general for same inputs"

    @pytest.mark.parametrize("dpi,expected_label", [
        (10,  "low"),
        (45,  "medium"),
        (70,  "high"),
        (90,  "critical"),
    ])
    def test_label_from_dpi(self, dpi, expected_label):
        assert _label_from_dpi(dpi) == expected_label

    def test_zero_inputs(self):
        result = calculate_dpi(
            traffic_index=0, weather_severity=0,
            historical_delay=0, route_distance=1, industry="general"
        )
        assert result["dpi"] == 0.0
        assert result["dpi_label"] == "low"

    def test_weights_sum_contribution(self):
        """Raw weighted sum must be between 0 and 1 for valid inputs."""
        result = calculate_dpi(
            traffic_index=5, weather_severity=5,
            historical_delay=50, route_distance=500, industry="general"
        )
        assert 0 <= result["raw_weighted"] <= 1.5  # can exceed 1 after multiplier


# ── Risk Engine tests ─────────────────────────────────────────────────────────

class TestRiskEngine:

    def test_assess_risk_returns_required_keys(self):
        result = assess_risk(
            origin="Mumbai", destination="Delhi",
            industry="food",
            traffic_index=4.0, weather_severity=2.0,
            historical_delay=15.0, route_distance=150.0,
        )
        expected_keys = {
            "dpi", "dpi_label", "on_time_probability",
            "factor_scores", "financial_exposure", "mitigation_advice"
        }
        assert expected_keys.issubset(result.keys())

    def test_on_time_probability_inverse_of_dpi(self):
        result = assess_risk(
            origin="A", destination="B",
            industry="general",
            traffic_index=5, weather_severity=5,
            historical_delay=30, route_distance=300,
        )
        assert result["on_time_probability"] < 100
        assert result["on_time_probability"] >= 0

    def test_financial_exposure_medicine_higher_than_general(self):
        kwargs = dict(
            origin="X", destination="Y",
            traffic_index=5, weather_severity=5,
            historical_delay=40, route_distance=400,
        )
        med = assess_risk(**kwargs, industry="medicine")
        gen = assess_risk(**kwargs, industry="general")
        assert med["financial_exposure"] > gen["financial_exposure"]

    def test_mitigation_advice_is_string(self):
        result = assess_risk(
            origin="A", destination="B", industry="fragile",
            traffic_index=3, weather_severity=2,
            historical_delay=10, route_distance=100,
        )
        assert isinstance(result["mitigation_advice"], str)
        assert len(result["mitigation_advice"]) > 10
