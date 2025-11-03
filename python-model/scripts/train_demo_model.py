from sklearn.ensemble import RandomForestRegressor
import numpy as np
import joblib
import os
os.makedirs("model", exist_ok=True)
X = np.random.rand(200, 5)
y = X.sum(axis=1) + np.random.normal(0, 0.1, size=200)
rf = RandomForestRegressor(n_estimators=10)
rf.fit(X, y)
joblib.dump(rf, "model/model.pkl")
print("Saved demo model to model/model.pkl")
