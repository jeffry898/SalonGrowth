import urllib.request
import urllib.parse
import http.cookiejar
import re
import sys

# Custom handler to prevent automatic redirect following in urllib
class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def http_error_302(self, req, fp, code, msg, headers):
        return fp

def main():
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')

    base_url = "http://localhost:8787"
    
    # Build opener with custom redirect handler
    opener = urllib.request.build_opener(NoRedirectHandler())
    urllib.request.install_opener(opener)
    
    print("=== Step 1: Requesting Admin Page (Unauthenticated) ===")
    req = urllib.request.Request(f"{base_url}/admin")
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode('utf-8')
        print(f"Status: {resp.status}")
        assert "SalonGrowth Admin Login" in body, "Expected login page structure"
        print("OK: Received login form.\n")
        
    print("=== Step 2: Logging in with Password 'salonadmin2026' ===")
    login_data = urllib.parse.urlencode({'password': 'salonadmin2026'}).encode('utf-8')
    req = urllib.request.Request(f"{base_url}/admin/login", data=login_data, method='POST')
    
    session_cookie = None
    try:
        with urllib.request.urlopen(req) as resp:
            print(f"Status: {resp.status}")
            headers = dict(resp.headers)
            print(f"Response headers: {headers}")
            
            # Extract Set-Cookie header
            set_cookie = resp.headers.get('Set-Cookie')
            print(f"Set-Cookie: {set_cookie}")
            if set_cookie:
                # Get the value before the first semicolon (the name=val part)
                session_cookie = set_cookie.split(';')[0]
                print(f"Extracted session cookie: {session_cookie}")
                
            assert resp.status in (302, 303), "Expected redirect status code"
            print("OK: Logged in and received redirect.\n")
    except urllib.error.HTTPError as e:
        print(f"Login failed: {e.code} - {e.reason}")
        print(e.read().decode('utf-8', errors='ignore'))
        return

    if not session_cookie:
        print("Failed to get session cookie!")
        return

    # Add Cookie header to all subsequent requests
    def make_auth_request(url, data=None, method='GET'):
        req = urllib.request.Request(url, data=data, method=method)
        req.add_header('Cookie', session_cookie)
        return req

    print("=== Step 3: Fetching Admin Dashboard manually with Cookie ===")
    req = make_auth_request(f"{base_url}/admin")
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode('utf-8')
        print(f"Status: {resp.status}")
        assert "Multi-Tenant Admin Dashboard" in body, "Expected admin dashboard content"
        print("OK: Successfully loaded dashboard with auth cookie.\n")

    print("=== Step 4: Fetching Salon Edit Page for 'aruni-abeywickrama-salon-kandana' ===")
    req = make_auth_request(f"{base_url}/admin/edit/aruni-abeywickrama-salon-kandana")
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode('utf-8')
        print(f"Status: {resp.status}")
        assert "Edit Salon Settings" in body, "Expected salon edit form"
        print("OK: Retrieved Edit form.\n")

    print("=== Step 4: Toggle Live Status to 1 (Enabled) ===")
    # Submit save form with live_enabled toggled on
    save_fields = {
        'business_name': 'Aruni Abeywickrama Salon Premium',
        'city': 'Kandana',
        'phone_primary': '0775417282',
        'phone_secondary': '0112225100',
        'email': 'premium-aruni@example.com',
        'google_maps_url': 'https://maps.google.com',
        'digital_maturity': 'active website',
        'niche_category': 'Beauty & Hair Salon',
        'hero_headline': 'Unveil Your Natural Elegance',
        'hero_subheadline': 'Exquisite hair, makeup, and skin styling in Kandana',
        'about_summary': 'Our premium beauty studio is dedicated to providing high-class makeovers.',
        'featured_services': 'Bridal Dressing, Keratin, Hair Cut, Facial',
        'primary_cta': 'WhatsApp Us Now',
        'secondary_cta': 'Call Now',
        'whatsapp_link': 'https://wa.me/94775417282',
        'tel_link': 'tel:0775417282',
        'theme_id': 'theme_local_beauty',
        'primary_color': '#5A3E2B',
        'secondary_color': '#FAF2E8',
        'live_enabled': 'on'  # this sets it to 1
    }
    save_data = urllib.parse.urlencode(save_fields).encode('utf-8')
    req = make_auth_request(f"{base_url}/admin/save/aruni-abeywickrama-salon-kandana", data=save_data, method='POST')
    with urllib.request.urlopen(req) as resp:
        print(f"Status: {resp.status}")
        location = resp.headers.get('Location', '')
        print(f"Location header: {location}")
        assert "Saved+successfully!" in location, "Expected redirect to edit page with Saved successfully message"
        print("OK: Successfully saved salon updates and toggled live mode.\n")

    print("=== Step 5: Check Public /live Route (Should Render Full Site) ===")
    req = urllib.request.Request(f"{base_url}/live/aruni-abeywickrama-salon-kandana")
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode('utf-8')
        print(f"Status: {resp.status}")
        assert resp.status == 200, "Live route should return 200 now"
        assert "Aruni Abeywickrama Salon Premium" in body, "Expected updated brand name on live site"
        assert "Unveil Your Natural Elegance" in body, "Expected updated headline on live site"
        assert "whatsapp-float" in body, "Expected floating WhatsApp button"
        print("OK: Live route renders the premium theme successfully with updated content!\n")

    print("=== Step 6: Add Custom Asset (Gallery Image) ===")
    asset_fields = {
        'asset_type': 'gallery',
        'asset_url': '/assets/all-templates-gallery-v10.jpeg',
        'description': 'Premium Wedding Styling Work'
    }
    asset_data = urllib.parse.urlencode(asset_fields).encode('utf-8')
    req = make_auth_request(f"{base_url}/admin/asset/add/aruni-abeywickrama-salon-kandana", data=asset_data, method='POST')
    with urllib.request.urlopen(req) as resp:
        print(f"Status: {resp.status}")
        location = resp.headers.get('Location', '')
        print(f"Location header: {location}")
        assert "Asset+added!" in location, "Expected redirect to edit page with Asset added message"
        print("OK: Gallery asset added successfully.\n")

    # Fetch the edit page to find the added asset ID
    req = make_auth_request(f"{base_url}/admin/edit/aruni-abeywickrama-salon-kandana")
    with urllib.request.urlopen(req) as resp:
        edit_body = resp.read().decode('utf-8')
        # Find asset ID from the delete buttons: <input type="hidden" name="asset_id" value="(\d+)"
        matches = re.findall(r'name="asset_id"\s+value="(\d+)"', edit_body)
        print(f"Found asset IDs in edit page: {matches}")
        assert len(matches) > 0, "Should have at least one custom asset"
        asset_id_to_delete = matches[-1]

    print(f"=== Step 7: Delete Custom Asset (ID: {asset_id_to_delete}) ===")
    delete_fields = {
        'asset_id': asset_id_to_delete
    }
    delete_data = urllib.parse.urlencode(delete_fields).encode('utf-8')
    req = make_auth_request(f"{base_url}/admin/asset/delete/aruni-abeywickrama-salon-kandana", data=delete_data, method='POST')
    with urllib.request.urlopen(req) as resp:
        print(f"Status: {resp.status}")
        location = resp.headers.get('Location', '')
        print(f"Location header: {location}")
        assert "Asset+deleted!" in location, "Expected redirect to edit page with Asset deleted message"
        print("OK: Gallery asset deleted successfully.\n")

    print("=== Step 8: Logging Out ===")
    req = make_auth_request(f"{base_url}/admin/logout")
    with urllib.request.urlopen(req) as resp:
        print(f"Status: {resp.status}")
        location = resp.headers.get('Location', '')
        print(f"Location header: {location}")
        assert "/admin" in location, "Expected redirect to admin page after logout"
        print("OK: Admin logged out successfully.\n")

    print("=== ALL TESTS PASSED SUCCESSFULLY ===")

if __name__ == "__main__":
    main()
