import requests

def test_juice_shop_health():
    resp = requests.get("http://juice-shop:3000")
    assert resp.status_code == 200
