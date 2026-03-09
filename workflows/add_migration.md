# Workflow: Add Migration

## Purpose
Safe workflow for adding a new Alembic migration: model update → autogenerate → review → apply.

---

## Agent: `database_agent` (sequential steps)

---

## Step 1 — Update SQLAlchemy Model

In `backend/models/<resource>.py`:

```python
# Example: adding a new column
class DemoRequest(Base):
    ...
    company_size: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
```

Rules:
- New nullable columns only (no `NOT NULL` without default on existing table)
- Add index if the column will be queried: `index=True`
- Update `__repr__` if it lists fields
- Import and register model in `alembic/env.py`

---

## Step 2 — Generate Migration

```bash
alembic revision --autogenerate -m "<verb>_<noun>_<detail>"
```

Naming examples:
- `add_company_size_to_demo_requests`
- `create_menu_items_table`
- `drop_legacy_notes_column`

---

## Step 3 — Review Generated Migration

Open `alembic/versions/<revision>_<name>.py` and verify:

**upgrade() must:**
- [ ] Contain the expected `add_column` / `create_table` / `drop_column`
- [ ] Use correct column type and constraints
- [ ] Have `nullable=True` for new columns on existing tables

**downgrade() must:**
- [ ] Be the exact reverse of upgrade()
- [ ] Not be empty or `pass`
- [ ] Drop columns / tables added by upgrade()

**Common autogenerate issues to fix manually:**
- Missing `server_default` for non-nullable columns
- Wrong index name
- Missing foreign key `ondelete` behavior

---

## Step 4 — Test Migration

```bash
# Apply
alembic upgrade head

# Verify current
alembic current

# Test rollback
alembic downgrade -1

# Re-apply
alembic upgrade head
```

All 4 commands must succeed without errors.

---

## Step 5 — Confirm Schema

```sql
-- Connect to DB and verify
\d <table_name>
-- or
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = '<table_name>';
```

---

## Done Criteria

- [ ] Model updated in `backend/models/`
- [ ] Migration file exists in `alembic/versions/`
- [ ] `upgrade()` is correct and complete
- [ ] `downgrade()` reverses upgrade() exactly
- [ ] `alembic upgrade head` runs clean
- [ ] `alembic downgrade -1` runs clean
- [ ] Schema verified in database

---

## File Locations

| File | Purpose |
|------|---------|
| `backend/models/<resource>.py` | SQLAlchemy model definition |
| `alembic/env.py` | Import all models here |
| `alembic/versions/<rev>_<name>.py` | Generated migration |
| `backend/core/database.py` | Async engine config |
