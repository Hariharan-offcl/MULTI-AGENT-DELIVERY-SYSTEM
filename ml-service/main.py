"""
Multi-Agent Delivery Intelligence Platform — FastAPI ML Service
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from agents.customer_agent import router as customer_router
from agents.seller_agent import router as seller_router
from agents.driver_agent import router as driver_router
from agents.route_agent import router as route_router
from agents.orchestrator import router as orchestrator_router
from agents.conversational import router as conversational_router

app = FastAPI(
    title="Delivery Intelligence ML Service",
    description="Multi-agent ML service for delivery confidence scoring",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register agent routers
app.include_router(customer_router, prefix="/agents/customer", tags=["Customer Agent"])
app.include_router(seller_router, prefix="/agents/seller", tags=["Seller Agent"])
app.include_router(driver_router, prefix="/agents/driver", tags=["Driver Agent"])
app.include_router(route_router, prefix="/agents/route", tags=["Route Agent"])
app.include_router(orchestrator_router, prefix="/agents/orchestrator", tags=["Orchestrator"])
app.include_router(conversational_router, prefix="/agents/conversational", tags=["Conversational AI"])


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ml-service",
        "agents": [
            "customer_intelligence",
            "seller_readiness",
            "driver_reliability",
            "route_intelligence",
            "orchestrator",
            "conversational_ai"
        ]
    }
