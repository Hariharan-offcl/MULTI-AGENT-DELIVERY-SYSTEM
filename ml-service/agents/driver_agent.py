"""
Driver Reliability Agent
Scores driver based on past performance using weighted scoring.
"""
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class DriverInput(BaseModel):
    on_time_rate: float
    cancellation_rate: float
    delivery_success_rate: float


class DriverOutput(BaseModel):
    driver_reliability_score: float
    reasoning: str


@router.post("/predict", response_model=DriverOutput)
async def predict_driver_reliability(data: DriverInput):
    # Weighted scoring formula
    score = (
        0.4 * data.on_time_rate +
        0.3 * (1.0 - data.cancellation_rate) +
        0.3 * data.delivery_success_rate
    )
    score = round(max(0, min(1, score)), 4)

    # Determine risk level
    if score >= 0.85:
        risk = "low risk"
    elif score >= 0.70:
        risk = "moderate risk"
    else:
        risk = "high risk"

    reasoning = (
        f"Driver reliability scored at {score:.1%} ({risk}) using weighted scoring. "
        f"On-time rate: {data.on_time_rate:.1%} (weight: 40%), "
        f"Non-cancellation: {1 - data.cancellation_rate:.1%} (weight: 30%), "
        f"Success rate: {data.delivery_success_rate:.1%} (weight: 30%)."
    )

    return DriverOutput(
        driver_reliability_score=score,
        reasoning=reasoning
    )
