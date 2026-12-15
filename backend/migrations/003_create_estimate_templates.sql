-- 003_create_estimate_templates.sql
CREATE TABLE estimate_templates (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  template_name VARCHAR(255) NOT NULL,
  form_fields JSONB NOT NULL,
  estimate_prompt TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_estimate_templates_user_id ON estimate_templates(user_id);
