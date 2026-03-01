"""
Route Intelligence Agent
Computes route risk score using Dijkstra-inspired shortest path analysis
and composite scoring from traffic, weather, and delay factors.
"""
import heapq
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class RouteInput(BaseModel):
    distance: float               # km
    traffic_index: float          # 0-1 (0=no traffic, 1=gridlock)
    weather_risk: float           # 0-1 (0=clear, 1=severe)
    route_delay_probability: float  # 0-1


class RouteOutput(BaseModel):
    route_score: float
    estimated_eta: float  # minutes
    reasoning: str


def _dijkstra_path_score(distance: float, traffic_index: float) -> float:
    """
    Simulate Dijkstra shortest path analysis.
    Models a simplified road network where distance and traffic
    create weighted edges. Returns an efficiency score (0-1).
    """
    # Simulate a grid network with traffic-weighted edges
    num_nodes = max(3, int(distance / 2))
    graph = {}

    for i in range(num_nodes):
        graph[i] = []
        for j in range(i + 1, min(i + 3, num_nodes)):
            # Edge weight = base distance + traffic penalty
            base_weight = (distance / num_nodes)
            traffic_penalty = base_weight * traffic_index * 0.8
            weight = base_weight + traffic_penalty
            graph[i].append((j, weight))
            if j not in graph:
                graph[j] = []
            graph[j].append((i, weight))

    # Run Dijkstra from node 0 to last node
    start, end = 0, num_nodes - 1
    dist = {i: float('inf') for i in range(num_nodes)}
    dist[start] = 0
    pq = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph.get(u, []):
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))

    shortest = dist[end]
    ideal = distance  # Without traffic
    efficiency = max(0, min(1, ideal / max(shortest, 0.01)))

    return round(efficiency, 4)


def _compute_route_score(data: RouteInput) -> tuple:
    """Compute composite route score and ETA."""
    # Dijkstra path efficiency
    path_efficiency = _dijkstra_path_score(data.distance, data.traffic_index)

    # Composite scoring
    traffic_score = 1.0 - data.traffic_index
    weather_score = 1.0 - data.weather_risk
    delay_score = 1.0 - data.route_delay_probability

    route_score = (
        path_efficiency * 0.3 +
        traffic_score * 0.25 +
        weather_score * 0.2 +
        delay_score * 0.25
    )
    route_score = round(max(0, min(1, route_score)), 4)

    # ETA calculation: base speed 40km/h, adjusted by factors
    base_speed = 40.0  # km/h
    effective_speed = base_speed * (1 - data.traffic_index * 0.6) * (1 - data.weather_risk * 0.3)
    effective_speed = max(5, effective_speed)  # minimum 5 km/h
    eta_hours = data.distance / effective_speed
    eta_minutes = round(eta_hours * 60, 1)

    return route_score, eta_minutes, path_efficiency


@router.post("/predict", response_model=RouteOutput)
async def predict_route_risk(data: RouteInput):
    route_score, eta_minutes, path_efficiency = _compute_route_score(data)

    # Risk classification
    if route_score >= 0.75:
        risk_level = "low risk"
    elif route_score >= 0.50:
        risk_level = "moderate risk"
    else:
        risk_level = "high risk"

    reasoning = (
        f"Route scored at {route_score:.1%} ({risk_level}). "
        f"Path efficiency (Dijkstra): {path_efficiency:.1%}, "
        f"Traffic index: {data.traffic_index:.1%}, "
        f"Weather risk: {data.weather_risk:.1%}, "
        f"Delay probability: {data.route_delay_probability:.1%}. "
        f"Estimated ETA: {eta_minutes:.0f} minutes."
    )

    return RouteOutput(
        route_score=route_score,
        estimated_eta=eta_minutes,
        reasoning=reasoning
    )
