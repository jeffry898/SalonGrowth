import urllib.request
import json

url = "http://127.0.0.1:8787/proposal/aruni-abeywickrama-salon-kandana/chat"
data = {"message": "How much does the website cost?", "lang": "en"}
headers = {"Content-Type": "application/json"}

req = urllib.request.Request(url, data=json.dumps(data).encode("utf-8"), headers=headers, method="POST")

try:
    response = urllib.request.urlopen(req)
    code = response.getcode()
    body = response.read().decode("utf-8")
    print(f"POST {url} - Status: {code}")
    print(f"Response: {body}")
except Exception as e:
    print(f"Error: {e}")
