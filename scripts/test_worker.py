import urllib.request
import urllib.error
import json

def test_endpoint(url, data=None, headers={}):
    print(f"Testing URL: {url}")
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            status = response.status
            body = response.read().decode('utf-8')
            print(f"Status Code: {status}")
            print(f"Headers: {dict(response.headers)}")
            print(f"Body length: {len(body)}")
            print(f"Body preview: {body[:300]}...\n")
            return status, body
    except urllib.error.HTTPError as e:
        body = e.read().decode('utf-8')
        print(f"HTTP Error: {e.code} - {e.reason}")
        print(f"Body length: {len(body)}")
        print(f"Body preview: {body[:300]}...\n")
        return e.code, body
    except Exception as e:
        print(f"Error: {e}\n")
        return None, str(e)

def main():
    base_url = "http://localhost:8787"
    
    # 1. Health check
    test_endpoint(f"{base_url}/health")
    
    # 2. Preview check
    test_endpoint(f"{base_url}/preview/aruni-abeywickrama-salon-kandana")
    
    # 3. Proposal check
    test_endpoint(f"{base_url}/proposal/aruni-abeywickrama-salon-kandana")

    # 4. Live check (before toggle)
    test_endpoint(f"{base_url}/live/aruni-abeywickrama-salon-kandana")

    # 5. Admin check (should render login page or redirect)
    test_endpoint(f"{base_url}/admin")

if __name__ == "__main__":
    main()
