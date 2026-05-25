import sqlite3, glob, os

# Find the SQLite file
pattern = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite'
files = glob.glob(pattern)
if not files:
    print('No SQLite file found')
    exit(1)
    
db_path = files[0]
print(f'Found DB: {db_path}')

conn = sqlite3.connect(db_path)
cur = conn.cursor()

# Apply migration
migration_sql = open('migrations/0002_analytics_billing.sql').read()

# Execute each statement (skip comments)
statements = [s.strip() for s in migration_sql.split(';') if s.strip() and not s.strip().startswith('--')]
for stmt in statements:
    if not stmt:
        continue
    try:
        cur.execute(stmt)
        print(f'OK: {stmt[:70]}')
    except Exception as e:
        err = str(e).lower()
        if 'duplicate column' in err or 'already exists' in err:
            print(f'SKIP (exists): {stmt[:60]}')
        else:
            print(f'ERROR: {e} | SQL: {stmt[:80]}')

conn.commit()
print('Migration complete!')

# Verify tables
cur.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
tables = [r[0] for r in cur.fetchall()]
print('Tables:', tables)

# Verify columns
cur.execute("PRAGMA table_info(salons)")
cols = [r[1] for r in cur.fetchall()]
print('Salon cols:', cols[-8:])

conn.close()
