import pytest

VALID_PAYLOAD = {
    "name": "Jean Dupont",
    "email": "jean@bistro.fr",
    "restaurant_name": "Le Petit Bistro",
    "phone": "0612345678",
}


@pytest.mark.asyncio
async def test_create_demo_request_success(client):
    """POST with valid data should return 201 and the created record fields."""
    response = await client.post("/api/v1/demo/", json=VALID_PAYLOAD)
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == VALID_PAYLOAD["name"]
    assert data["email"] == VALID_PAYLOAD["email"]
    assert data["restaurant_name"] == VALID_PAYLOAD["restaurant_name"]
    assert data["phone"] == VALID_PAYLOAD["phone"]
    assert data["contacted"] is False
    assert "id" in data
    assert "created_at" in data


@pytest.mark.asyncio
async def test_create_demo_request_duplicate_email(client):
    """POSTing the same email twice should return 409 on the second request."""
    first = await client.post("/api/v1/demo/", json=VALID_PAYLOAD)
    assert first.status_code == 201

    second = await client.post("/api/v1/demo/", json=VALID_PAYLOAD)
    assert second.status_code == 409
    detail = second.json().get("detail", "")
    assert detail  # some error message must be present


@pytest.mark.asyncio
async def test_create_demo_request_invalid_email(client):
    """POST with a malformed email address should return 422."""
    payload = {**VALID_PAYLOAD, "email": "notanemail"}
    response = await client.post("/api/v1/demo/", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_demo_request_missing_name(client):
    """POST without the required 'name' field should return 422."""
    payload = {k: v for k, v in VALID_PAYLOAD.items() if k != "name"}
    response = await client.post("/api/v1/demo/", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_demo_request_missing_restaurant(client):
    """POST without the required 'restaurant_name' field should return 422."""
    payload = {k: v for k, v in VALID_PAYLOAD.items() if k != "restaurant_name"}
    response = await client.post("/api/v1/demo/", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_create_demo_request_optional_phone(client):
    """POST without the optional 'phone' field should still return 201."""
    payload = {k: v for k, v in VALID_PAYLOAD.items() if k != "phone"}
    response = await client.post("/api/v1/demo/", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["phone"] is None
