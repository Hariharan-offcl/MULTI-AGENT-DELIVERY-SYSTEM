"""
Model Training Script
Generates synthetic training data and trains ML models for Customer and Seller agents.
Saves models as .joblib files in the models/ directory.
"""
import os
import numpy as np
from sklearn.linear_model import LogisticRegression, LinearRegression
import joblib

MODELS_DIR = os.path.join(os.path.dirname(__file__), "models")
os.makedirs(MODELS_DIR, exist_ok=True)


def train_customer_model():
    """Train Logistic Regression for customer availability prediction."""
    print("Training Customer Intelligence Model...")
    np.random.seed(42)
    n_samples = 1000

    missed_deliveries = np.random.randint(0, 8, n_samples)
    time_overlap = np.random.uniform(0, 1, n_samples)
    success_rate = np.random.uniform(0.3, 1.0, n_samples)

    # Generate labels: customer available (1) or not (0)
    prob = 0.3 * (1 - missed_deliveries / 8) + 0.35 * time_overlap + 0.35 * success_rate
    noise = np.random.normal(0, 0.1, n_samples)
    labels = (prob + noise > 0.5).astype(int)

    X = np.column_stack([missed_deliveries, time_overlap, success_rate])
    model = LogisticRegression(random_state=42, max_iter=200)
    model.fit(X, labels)

    path = os.path.join(MODELS_DIR, "customer_model.joblib")
    joblib.dump(model, path)
    print(f"  ✓ Customer model saved to {path}")
    print(f"  ✓ Training accuracy: {model.score(X, labels):.1%}")


def train_seller_model():
    """Train Linear Regression for seller delay prediction."""
    print("Training Seller Readiness Model...")
    np.random.seed(42)
    n_samples = 1000

    avg_prep_time = np.random.uniform(5, 45, n_samples)
    order_load = np.random.randint(0, 15, n_samples)
    delay_rate = np.random.uniform(0, 0.5, n_samples)

    # Generate target: estimated preparation delay in minutes
    delay = (
        avg_prep_time * 0.6 +
        order_load * 2.5 +
        delay_rate * 15 +
        np.random.normal(0, 3, n_samples)
    )
    delay = np.maximum(delay, 1)

    X = np.column_stack([avg_prep_time, order_load, delay_rate])
    model = LinearRegression()
    model.fit(X, delay)

    path = os.path.join(MODELS_DIR, "seller_model.joblib")
    joblib.dump(model, path)
    print(f"  ✓ Seller model saved to {path}")
    print(f"  ✓ R² score: {model.score(X, delay):.4f}")


if __name__ == "__main__":
    print("=" * 50)
    print("Multi-Agent Delivery — Model Training")
    print("=" * 50)
    train_customer_model()
    print()
    train_seller_model()
    print()
    print("All models trained successfully!")
