"""
Conversational AI Layer
Generates smart delay messages, suggests alternate time slots,
and provides explanations for low confidence scores.
Falls back to templates when no LLM API key is configured.
"""
import os
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")


class ConversationalInput(BaseModel):
    confidence_score: float
    final_decision: str
    customer_name: Optional[str] = "Customer"
    reasoning: Optional[str] = ""


class ConversationalOutput(BaseModel):
    message: str
    suggested_actions: list
    alternate_time_slots: list


# Template-based responses for when no LLM API is available
TEMPLATES = {
    "Dispatch Immediately": {
        "message": "Great news, {name}! Your delivery is confirmed and on its way. "
                   "Everything looks perfect for a smooth delivery.",
        "actions": ["Track your delivery in real-time", "Contact driver if needed"],
        "time_slots": []
    },
    "Delay Pickup": {
        "message": "Hi {name}, we're preparing your order with extra care. "
                   "There might be a slight delay of about 15-20 minutes. "
                   "We'll notify you as soon as the driver picks up your order.",
        "actions": [
            "Wait for updated ETA",
            "Modify delivery instructions",
            "Contact support for alternatives"
        ],
        "time_slots": ["+30 minutes", "+1 hour", "Next available window"]
    },
    "Reassign Driver": {
        "message": "Hi {name}, we're optimizing your delivery by assigning "
                   "a better-suited driver for your area. This will take a few moments. "
                   "Thank you for your patience!",
        "actions": [
            "Wait for driver reassignment",
            "Choose preferred delivery window",
            "Contact support"
        ],
        "time_slots": ["+45 minutes", "+1 hour", "+2 hours"]
    },
    "Reschedule Delivery": {
        "message": "Hi {name}, we're sorry but current conditions aren't ideal "
                   "for your delivery. To ensure you get the best experience, "
                   "we'd like to reschedule. Please select a preferred time below.",
        "actions": [
            "Select new delivery time",
            "Cancel order for full refund",
            "Contact support for special arrangements"
        ],
        "time_slots": [
            "Tomorrow 09:00-12:00",
            "Tomorrow 14:00-18:00",
            "Day after tomorrow 09:00-12:00",
            "Day after tomorrow 14:00-18:00"
        ]
    }
}


@router.post("/generate", response_model=ConversationalOutput)
async def generate_message(data: ConversationalInput):
    template = TEMPLATES.get(data.final_decision, TEMPLATES["Delay Pickup"])

    message = template["message"].format(name=data.customer_name)

    # Add confidence context
    if data.confidence_score < 0.4:
        message += (
            f"\n\nConfidence Analysis: Our system detected conditions that "
            f"may affect delivery quality (score: {data.confidence_score:.0%}). "
            f"We prioritize your satisfaction over speed."
        )

    return ConversationalOutput(
        message=message,
        suggested_actions=template["actions"],
        alternate_time_slots=template["time_slots"]
    )
