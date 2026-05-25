import sqlite3, glob

files = glob.glob('.wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite')
db_path = files[0]
print(f'DB: {db_path}')
conn = sqlite3.connect(db_path)
cur = conn.cursor()

# Create page_events table
cur.execute("""
CREATE TABLE IF NOT EXISTS page_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  page_type TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  created_at TEXT DEFAULT (datetime('now'))
)
""")

cur.execute('CREATE INDEX IF NOT EXISTS idx_events_lead ON page_events(lead_id)')
cur.execute('CREATE INDEX IF NOT EXISTS idx_events_type ON page_events(event_type)')
cur.execute('CREATE INDEX IF NOT EXISTS idx_events_date ON page_events(created_at)')

# Add subscription columns
for stmt in [
    "ALTER TABLE salons ADD COLUMN subscription_status TEXT DEFAULT 'free'",
    "ALTER TABLE salons ADD COLUMN subscription_plan TEXT DEFAULT 'Free'",
]:
    try:
        cur.execute(stmt)
        print(f'Added: {stmt[:60]}')
    except Exception as e:
        print(f'Skip: {e}')

conn.commit()

cur.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
print('Tables:', [r[0] for r in cur.fetchall()])

cur.execute('PRAGMA table_info(salons)')
cols = [r[1] for r in cur.fetchall()]
billing_cols = [c for c in cols if any(k in c for k in ['subscription', 'payment', 'fee'])]
print('Billing cols:', billing_cols)

cur.execute('SELECT COUNT(*) FROM page_events')
print('page_events rows:', cur.fetchone()[0])

conn.close()
print('Done!')
