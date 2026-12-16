import json
from app import app


def test_health_endpoint():
    client = app.test_client()
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.get_json()
    assert body["status"] == "ok"
    assert body["templates"] == 12


def test_save_and_load_resume():
    client = app.test_client()
    sample = {"personal": {"fullName": "Test User"}, "templateId": "classic-blue"}
    save_res = client.post("/api/resumes", data=json.dumps({"data": sample}), content_type="application/json")
    assert save_res.status_code == 200
    rid = save_res.get_json()["id"]

    load_res = client.get(f"/api/resumes/{rid}")
    assert load_res.status_code == 200
    assert load_res.get_json()["data"]["personal"]["fullName"] == "Test User"