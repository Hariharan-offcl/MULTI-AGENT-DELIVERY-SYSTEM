/**
 * Delivery Routes
 * POST /evaluate-delivery — evaluate delivery confidence
 * GET  /orders            — fetch all evaluated orders
 * GET  /agents/status     — health check of all agents
 */
const express = require('express');
const axios = require('axios');
const { saveOrder, getOrders } = require('../db');

const router = express.Router();

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

/**
 * POST /evaluate-delivery
 * Accepts order + real-time parameters, returns confidence score + decision
 */
router.post('/evaluate-delivery', async (req, res) => {
    try {
        const {
            // Customer params
            past_missed_deliveries = 1,
            preferred_time_window = '09:00-17:00',
            current_time = '12:00',
            historical_success_rate = 0.85,
            // Seller params
            avg_prep_time = 20,
            current_order_load = 3,
            historical_delay_rate = 0.10,
            // Driver params
            on_time_rate = 0.90,
            cancellation_rate = 0.05,
            delivery_success_rate = 0.92,
            // Route params
            distance = 10,
            traffic_index = 0.3,
            weather_risk = 0.1,
            route_delay_probability = 0.15,
            // Optional
            customer_name = 'Customer'
        } = req.body;

        // 1. Call Customer Agent
        const customerRes = await axios.post(`${ML_SERVICE_URL}/agents/customer/predict`, {
            past_missed_deliveries,
            preferred_time_window,
            current_time,
            historical_success_rate
        });

        // 2. Call Seller Agent
        const sellerRes = await axios.post(`${ML_SERVICE_URL}/agents/seller/predict`, {
            avg_prep_time,
            current_order_load,
            historical_delay_rate
        });

        // 3. Call Driver Agent
        const driverRes = await axios.post(`${ML_SERVICE_URL}/agents/driver/predict`, {
            on_time_rate,
            cancellation_rate,
            delivery_success_rate
        });

        // 4. Call Route Agent
        const routeRes = await axios.post(`${ML_SERVICE_URL}/agents/route/predict`, {
            distance,
            traffic_index,
            weather_risk,
            route_delay_probability
        });

        // 5. Call Orchestrator
        const orchestratorRes = await axios.post(`${ML_SERVICE_URL}/agents/orchestrator/evaluate`, {
            customer_score: customerRes.data.availability_probability,
            seller_score: sellerRes.data.readiness_score,
            driver_score: driverRes.data.driver_reliability_score,
            route_score: routeRes.data.route_score,
            customer_reasoning: customerRes.data.reasoning,
            seller_reasoning: sellerRes.data.reasoning,
            driver_reasoning: driverRes.data.reasoning,
            route_reasoning: routeRes.data.reasoning
        });

        // 6. Generate conversational message
        const conversationalRes = await axios.post(`${ML_SERVICE_URL}/agents/conversational/generate`, {
            confidence_score: orchestratorRes.data.confidence_score,
            final_decision: orchestratorRes.data.final_decision,
            customer_name,
            reasoning: orchestratorRes.data.reasoning
        });

        // 7. Compile full result
        const result = {
            confidence_score: orchestratorRes.data.confidence_score,
            final_decision: orchestratorRes.data.final_decision,
            decision_color: orchestratorRes.data.decision_color,
            agent_scores: {
                customer: {
                    score: customerRes.data.availability_probability,
                    reasoning: customerRes.data.reasoning
                },
                seller: {
                    score: sellerRes.data.readiness_score,
                    estimated_ready_time: sellerRes.data.estimated_ready_time,
                    reasoning: sellerRes.data.reasoning
                },
                driver: {
                    score: driverRes.data.driver_reliability_score,
                    reasoning: driverRes.data.reasoning
                },
                route: {
                    score: routeRes.data.route_score,
                    estimated_eta: routeRes.data.estimated_eta,
                    reasoning: routeRes.data.reasoning
                }
            },
            recommendations: orchestratorRes.data.recommendations,
            conversational: {
                message: conversationalRes.data.message,
                suggested_actions: conversationalRes.data.suggested_actions,
                alternate_time_slots: conversationalRes.data.alternate_time_slots
            },
            reasoning: orchestratorRes.data.reasoning
        };

        // 8. Save to database
        const savedOrder = await saveOrder({
            customer_score: customerRes.data.availability_probability,
            seller_score: sellerRes.data.readiness_score,
            driver_score: driverRes.data.driver_reliability_score,
            route_score: routeRes.data.route_score,
            confidence_score: orchestratorRes.data.confidence_score,
            final_decision: orchestratorRes.data.final_decision,
            reasoning: orchestratorRes.data.reasoning,
            input_data: req.body
        });

        result.order_id = savedOrder.id;

        res.json(result);
    } catch (error) {
        console.error('Evaluation error:', error.message);
        res.status(500).json({
            error: 'Failed to evaluate delivery',
            details: error.response?.data || error.message
        });
    }
});

/**
 * GET /orders
 * Fetch all evaluated orders
 */
router.get('/orders', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const orders = await getOrders(limit);
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error.message);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

/**
 * GET /agents/status
 * Health check of all agents
 */
router.get('/agents/status', async (req, res) => {
    try {
        const healthRes = await axios.get(`${ML_SERVICE_URL}/health`);
        res.json({
            gateway: 'healthy',
            ml_service: healthRes.data
        });
    } catch (error) {
        res.json({
            gateway: 'healthy',
            ml_service: {
                status: 'unreachable',
                error: error.message
            }
        });
    }
});

module.exports = router;
