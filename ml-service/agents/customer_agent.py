"""
Customer Intelligence Agent
Predicts probability that customer is available at given time.
Uses Logistic Regression trained on synthetic customer data.
"""
import os
import numpy as np
import joblib
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "customer_model.joblib")


class CustomerInput(BaseModel):
    past_missed_deliveries: int
    preferred_time_window: str  # e.g. "09:00-12:00"
    current_time: str           # e.g. "10:30"
    historical_success_rate: float


class CustomerOutput(BaseModel):
    availability_probability: float
    reasoning: str


def _time_overlap_score(preferred_window: str, current_time: str) -> float:
    """Calculate how well current_time falls within the preferred window (0-1)."""
    try:
        start_str, end_str = preferred_window.split("-")
        start_h, start_m = map(int, start_str.split(":"))
        end_h, end_m = map(int, end_str.split(":"))
        cur_h, cur_m = map(int, current_time.split(":"))

        start_minutes = start_h * 60 + start_m
        end_minutes = end_h * 60 + end_m
        cur_minutes = cur_h * 60 + cur_m

        if start_minutes <= cur_minutes <= end_minutes:
            window_size = end_minutes - start_minutes
            if window_size == 0:
                return 1.0
            center = (start_minutes + end_minutes) / 2
            distance_from_center = abs(cur_minutes - center)
            return max(0, 1.0 - (distance_from_center / (window_size / 2)) * 0.3)
        else:
            distance = min(abs(cur_minutes - start_minutes), abs(cur_minutes - end_minutes))
            return max(0, 1.0 - distance / 360)
    except Exception:
        return 0.5


def _predict_with_model(features: np.ndarray) -> float:
    """Try to use trained model, fall back to heuristic."""
    try:
        if os.path.exists(MODEL_PATH):
            model = joblib.load(MODEL_PATH)
            prob = model.predict_proba(features)[0][1]
            return float(prob)
    except Exception:
        pass
    return None


def _heuristic_score(data: CustomerInput) -> float:
    """Heuristic fallback when no ML model is available."""
    time_score = _time_overlap_score(data.preferred_time_window, data.current_time)
    miss_penalty = min(data.past_missed_deliveries * 0.08, 0.4)
    score = (data.historical_success_rate * 0.5 + time_score * 0.3 + (1 - miss_penalty) * 0.2)
    return round(max(0, min(1, score)), 4)


@router.post("/predict", response_model=CustomerOutput)
async def predict_customer_availability(data: CustomerInput):
    time_score = _time_overlap_score(data.preferred_time_window, data.current_time)
    features = np.array([[
        data.past_missed_deliveries,
        time_score,
        data.historical_success_rate
    ]])

    ml_result = _predict_with_model(features)
    if ml_result is not None:
        probability = round(ml_result, 4)
        method = "ML model (Logistic Regression)"
    else:
        probability = _heuristic_score(data)
        method = "Heuristic scoring"

    reasoning = (
        f"Customer availability scored at {probability:.1%} using {method}. "
        f"Missed deliveries: {data.past_missed_deliveries}, "
        f"Time window fit: {time_score:.1%}, "
        f"Historical success: {data.historical_success_rate:.1%}."
    )

    return CustomerOutput(
        availability_probability=probability,
        reasoning=reasoning
    )
