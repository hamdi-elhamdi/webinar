import pytest
from backend.models.demo import DemoRequest as DemoRequestModel


@pytest.mark.asyncio
async def test_demo_request_model_creation(test_db):
    record = DemoRequestModel(
        name="Test User",
        email="test@example.com",
        restaurant_name="Test Restaurant",
    )
    test_db.add(record)
    await test_db.commit()
    await test_db.refresh(record)

    assert record.id is not None
    assert record.email == "test@example.com"
    assert record.contacted is False
    assert record.created_at is not None
