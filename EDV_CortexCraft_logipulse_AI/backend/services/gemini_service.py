"""
Gemini AI Service — LogiPulse AI
Uses Google Gemini API to generate natural-language route explanations
and risk insight summaries.  Falls back to deterministic template text
when GEMINI_API_KEY is not set.
"""

import json
import requests
from typing import Dict, Any, Optional
from config import GEMINI_API_KEY
from utils.logger import get_logger

logger = get_logger(__name__)

_GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/models/"
    "gemini-1.5-flash:generateContent"
)


def explain_route(
    origin:       str,
    destination:  str,
    industry:     str,
    dpi:          float,
    dpi_label:    str,
    chosen_route: str,
    eta_minutes:  int,
    key_factors:  Optional[Dict[str, Any]] = None,
) -> Dict[str, str]:
    """
    Generate a natural-language explanation of why a particular route was
    chosen and what the DPI score means for this shipment.

    Returns
    -------
    {
        "route_explanation": str,
        "risk_insight":      str,
        "recommendations":   str,
        "generated_by":      "gemini" | "template"
    }
    """
    factors_text = json.dumps(key_factors or {}, indent=2) if key_factors else "N/A"
    prompt = (
        f"You are a logistics AI assistant. Explain concisely (3-4 sentences each section) "
        f"for a logistics manager:\n\n"
        f"Shipment: {origin} → {destination} | Industry: {industry}\n"
        f"Chosen Route: {chosen_route} | ETA: {eta_minutes} minutes\n"
        f"Disruption Probability Index (DPI): {dpi:.1f}/100 ({dpi_label} risk)\n"
        f"Key Risk Factors:\n{factors_text}\n\n"
        f"Provide three JSON fields:\n"
        f"1. route_explanation: Why this route was recommended\n"
        f"2. risk_insight: What the DPI score means operationally\n"
        f"3. recommendations: Concrete action steps for the logistics team\n\n"
        f"Respond ONLY with valid JSON: "
        f"{{\"route_explanation\": \"...\", \"risk_insight\": \"...\", \"recommendations\": \"...\"}}"
    )

    if GEMINI_API_KEY:
        result = _call_gemini(prompt)
        if result:
            result["generated_by"] = "gemini"
            return result

    # ── Deterministic fallback ────────────────────────────────────────────────
    return _template_explanation(
        origin, destination, industry, dpi, dpi_label, chosen_route, eta_minutes
    )


def _call_gemini(prompt: str) -> Optional[Dict[str, str]]:
    try:
        resp = requests.post(
            _GEMINI_URL,
            params={"key": GEMINI_API_KEY},
            json={
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"temperature": 0.4, "maxOutputTokens": 512},
            },
            timeout=15,
        )
        resp.raise_for_status()
        raw_text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
        # Strip markdown fences if present
        raw_text = raw_text.strip().strip("```json").strip("```").strip()
        return json.loads(raw_text)
    except Exception as exc:
        logger.error("Gemini API error: %s", exc)
        return None


def _template_explanation(
    origin: str,
    destination: str,
    industry: str,
    dpi: float,
    dpi_label: str,
    chosen_route: str,
    eta_minutes: int,
) -> Dict[str, str]:
    eta_h = eta_minutes // 60
    eta_m = eta_minutes % 60
    return {
        "route_explanation": (
            f"The '{chosen_route}' was selected as the optimal path from {origin} to {destination} "
            f"based on the industry-specific risk profile for {industry} shipments. "
            f"This route minimises the Disruption Probability Index (DPI) while "
            f"maintaining a competitive ETA of {eta_h}h {eta_m}m."
        ),
        "risk_insight": (
            f"A DPI of {dpi:.1f}/100 ({dpi_label} risk) indicates that this shipment has "
            f"a {'moderate' if dpi < 60 else 'significant'} probability of disruption. "
            f"The primary contributing factors include traffic conditions, weather severity, "
            f"and historical delay patterns on this corridor."
        ),
        "recommendations": (
            f"{'Ensure cold-chain documentation is pre-positioned at destination.' if industry == 'medicine' else ''}"
            f"{'Verify refrigeration unit temperature every 30 minutes.' if industry == 'food' else ''}"
            f"{'Conduct visual inspection at each waypoint.' if industry == 'fragile' else ''}"
            f" Maintain GPS tracking active and alert the dispatcher if ETA shifts by more than 15 minutes."
        ).strip(),
        "generated_by": "template",
    }
