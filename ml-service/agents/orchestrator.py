"""
Orchestrator Agent
Collects all agent outputs, computes Delivery Confidence Score,
and makes the dispatch decision.
"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

router = APIRouter()


class AgentScores(BaseModel):
    customer_score: float
    seller_score: float
    driver_score: float
    route_score: float


class OrchestratorInput(BaseModel):
    customer_score: float
    seller_score: float
    driver_score: float
    route_score: float
    customer_reasoning: Optional[str] = ""
    seller_reasoning: Optional[str] = ""
    driver_reasoning: Optional[str] = ""
    route_reasoning: Optional[str] = ""


class OrchestratorOutput(BaseModel):
    confidence_score: float
    final_decision: str
    decision_color: str
    reasoning: str
    agent_scores: AgentScores
    recommendations: list


def _make_decision(confidence: float) -> tuple:
    """Apply decision rules to confidence score."""
    if confidence > 0.75:
        return "Dispatch Immediately", "green"
    elif confidence >= 0.55:
        return "Delay Pickup", "yellow"
    elif confidence >= 0.40:
        return "Reassign Driver", "orange"
    else:
        return "Reschedule Delivery", "red"


def _generate_recommendations(scores: AgentScores, decision: str) -> list:
    """Generate actionable recommendations based on scores."""
    recommendations = []

    if scores.customer_score < 0.6:
        recommendations.append("Consider contacting customer to confirm availability before dispatch.")
    if scores.seller_score < 0.6:
        recommendations.append("Seller may not be ready — consider delaying pickup or selecting another seller.")
    if scores.driver_score < 0.6:
        recommendations.append("Driver reliability is low — consider reassigning to a higher-rated driver.")
    if scores.route_score < 0.6:
        recommendations.append("Route conditions are unfavorable — check for alternative routes or delay.")

    if not recommendations:
        recommendations.append("All conditions are favorable for immediate dispatch.")

    return recommendations


@router.post("/evaluate", response_model=OrchestratorOutput)
async def evaluate_delivery(data: OrchestratorInput):
    scores = AgentScores(
        customer_score=data.customer_score,
        seller_score=data.seller_score,
        driver_score=data.driver_score,
        route_score=data.route_score
    )

    # Compute confidence score (weighted average)
    confidence = round(
        (data.customer_score + data.seller_score + data.driver_score + data.route_score) / 4.0,
        4
    )

    decision, color = _make_decision(confidence)
    recommendations = _generate_recommendations(scores, decision)

    # Build comprehensive reasoning
    reasoning_parts = [
        f"Delivery Confidence Score: {confidence:.1%}.",
        f"Decision: {decision}.",
        "",
        "Agent Analysis:",
    ]
    if data.customer_reasoning:
        reasoning_parts.append(f"  • Customer: {data.customer_reasoning}")
    if data.seller_reasoning:
        reasoning_parts.append(f"  • Seller: {data.seller_reasoning}")
    if data.driver_reasoning:
        reasoning_parts.append(f"  • Driver: {data.driver_reasoning}")
    if data.route_reasoning:
        reasoning_parts.append(f"  • Route: {data.route_reasoning}")

    return OrchestratorOutput(
        confidence_score=confidence,
        final_decision=decision,
        decision_color=color,
        reasoning="\n".join(reasoning_parts),
        agent_scores=scores,
        recommendations=recommendations
    )
