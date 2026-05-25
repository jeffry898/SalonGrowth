import os
import sqlite3
import glob

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sql_file_path = os.path.join(base_dir, "import", "salons_full_import.sql")
    sqlite_dir = os.path.join(base_dir, ".wrangler", "state", "v3", "d1", "miniflare-D1DatabaseObject")

    # Find the SQLite file
    sqlite_files = glob.glob(os.path.join(sqlite_dir, "*.sqlite"))
    if not sqlite_files:
        print("Error: SQLite file not found under .wrangler directory.")
        return
    
    sqlite_path = sqlite_files[0]
    print(f"Found SQLite database: {sqlite_path}")
    print(f"Reading SQL file: {sql_file_path}")

    with open(sql_file_path, "r", encoding="utf-8") as f:
        sql_content = f.read()

    print("Connecting to database...")
    conn = sqlite3.connect(sqlite_path)
    cursor = conn.cursor()

    try:
        print("Running SQL script (this may take a few seconds)...")
        # executescript will wrap everything in a transaction automatically
        cursor.executescript(sql_content)
        conn.commit()
        print("Success! Data imported successfully.")
    except Exception as e:
        conn.rollback()
        print(f"Error during import: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    main()
