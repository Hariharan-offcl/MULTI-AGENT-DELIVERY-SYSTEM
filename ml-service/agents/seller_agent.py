"""
Seller Readiness Agent
Predicts seller preparation delay and readiness score.
Uses Linear Regression trained on synthetic seller data.
"""
import os
import numpy as np
import joblib
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "seller_model.joblib")


class SellerInput(BaseModel):
    avg_prep_time: float         # minutes
    current_order_load: int
    historical_delay_rate: float


class SellerOutput(BaseModel):
    readiness_score: float
    estimated_ready_time: float  # minutes
    reasoning: str


def _predict_with_model(features: np.ndarray):
    """Try to use trained model, fall back to None."""
    try:
        if os.path.exists(MODEL_PATH):
            model = joblib.load(MODEL_PATH)
            predicted_delay = model.predict(features)[0]
            return float(predicted_delay)
    except Exception:
        pass
    return None


def _heuristic_score(data: SellerInput) -> tuple:
    """Heuristic fallback when no ML model is available."""
    load_factor = min(data.current_order_load / 10.0, 1.0)
    delay_penalty = data.historical_delay_rate

    readiness = 1.0 - (load_factor * 0.4 + delay_penalty * 0.3 + min(data.avg_prep_time / 60.0, 1.0) * 0.3)
    readiness = max(0, min(1, readiness))

    estimated_time = data.avg_prep_time * (1 + load_factor * 0.5 + delay_penalty * 0.3)

    return round(readiness, 4), round(estimated_time, 1)


@router.post("/predict", response_model=SellerOutput)
async def predict_seller_readiness(data: SellerInput):
    features = np.array([[
        data.avg_prep_time,
        data.current_order_load,
        data.historical_delay_rate
    ]])

    ml_delay = _predict_with_model(features)

    if ml_delay is not None:
        estimated_time = round(max(0, ml_delay), 1)
        max_acceptable_delay = 60.0
        readiness = round(max(0, min(1, 1.0 - (estimated_time / max_acceptable_delay))), 4)
        method = "ML model (Linear Regression)"
    else:
        readiness, estimated_time = _heuristic_score(data)
        method = "Heuristic scoring"

    reasoning = (
        f"Seller readiness scored at {readiness:.1%} using {method}. "
        f"Avg prep time: {data.avg_prep_time:.0f}min, "
        f"Current load: {data.current_order_load} orders, "
        f"Historical delay rate: {data.historical_delay_rate:.1%}. "
        f"Estimated ready in {estimated_time:.0f} minutes."
    )

    return SellerOutput(
        readiness_score=readiness,
        estimated_ready_time=estimated_time,
        reasoning=reasoning
    )
