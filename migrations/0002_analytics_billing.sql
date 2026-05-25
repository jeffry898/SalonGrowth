-- SalonGrowth D1 Schema v2
-- Migration: 0002_analytics_billing.sql

-- Page events for analytics tracking
CREATE TABLE IF NOT EXISTS page_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL,
  event_type TEXT NOT NULL,  -- 'view', 'whatsapp_click', 'booking_click', 'call_click', 'proposal_view'
  page_type TEXT NOT NULL,   -- 'preview', 'live', 'proposal', 'book_now'
  referrer TEXT,
  user_agent TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

CREATE INDEX IF NOT EXISTS idx_events_lead ON page_events(lead_id);
CREATE INDEX IF NOT EXISTS idx_events_type ON page_events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_date ON page_events(created_at);

-- Subscription / billing tracking
ALTER TABLE salons ADD COLUMN subscription_status TEXT DEFAULT 'free';
-- Values: 'free', 'starter', 'pro', 'enterprise', 'cancelled', 'trial'
ALTER TABLE salons ADD COLUMN subscription_plan TEXT DEFAULT 'Free';
ALTER TABLE salons ADD COLUMN subscription_start TEXT;
ALTER TABLE salons ADD COLUMN subscription_end TEXT;
ALTER TABLE salons ADD COLUMN monthly_fee_lkr INTEGER DEFAULT 0;
ALTER TABLE salons ADD COLUMN setup_fee_lkr INTEGER DEFAULT 0;
ALTER TABLE salons ADD COLUMN payment_status TEXT DEFAULT 'unpaid';
-- Values: 'unpaid', 'paid', 'overdue', 'waived'

-- Opening hours (if not exists)
-- ALTER TABLE salons ADD COLUMN hours TEXT DEFAULT 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed';
