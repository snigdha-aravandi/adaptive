import requests
import json

base_url = "http://localhost:5000/api"

# 1. Register
r = requests.post(f"{base_url}/auth/register", json={"username": "test_curl", "email": "curl@example.com", "password": "pass123"})
print(f"Register: {r.status_code}")

# 2. Login
r = requests.post(f"{base_url}/auth/login", json={"username": "test_curl", "password": "pass123"})
token = r.json().get('access_token')
print(f"Login: {r.status_code}")

# 3. Get Graph
r = requests.get(f"{base_url}/graph/competencies", headers={"Authorization": f"Bearer {token}"})
print("GRAPH DATA:")
print(json.dumps(r.json(), indent=2))
