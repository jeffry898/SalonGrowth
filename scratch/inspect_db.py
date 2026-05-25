import sqlite3
import os

db_paths = [
    r".\.wrangler\state\v3\d1\miniflare-D1DatabaseObject\82898e5c694c594f82d1cb27d406f7bc2576d96c3d76df608056d33d8cf32b89.sqlite",
    r".\.wrangler\state\v3\d1\miniflare-D1DatabaseObject\b9cff73deb629773760b9aa4647af42d8e082f1e8c6c7d8f2280b4dda0007a07.sqlite"
]

for path in db_paths:
    if not os.path.exists(path):
        continue
    print(f"=== Database: {path} ===")
    conn = sqlite3.connect(path)
    cur = conn.cursor()
    try:
        cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
        tables = [t[0] for t in cur.fetchall()]
        print(f"Tables: {tables}")
        for t in tables:
            cur.execute(f"SELECT COUNT(*) FROM {t}")
            count = cur.fetchone()[0]
            print(f"  Table '{t}' has {count} rows")
            
        # Check first few assets
        if "assets" in tables:
            cur.execute("SELECT * FROM assets LIMIT 5")
            print("  Sample assets:")
            for row in cur.fetchall():
                print(f"    {row}")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        conn.close()
