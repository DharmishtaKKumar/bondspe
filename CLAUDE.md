# CLAUDE.md — team standards for AI coding assistants

Drop this at the root of every project repo.
Works for Claude Code, Cursor (rename to `.cursorrules`), and Copilot custom instructions.
Sections at the bottom marked `[FILL IN]` are per-project — replace before committing.

---

## Cardinal rules (non-negotiable)

### 1. Privacy boundary
- **Never include PII** in prompts, code suggestions, log lines, or test fixtures: PAN, Aadhaar, email, phone, DOB, account number, folio number, customer_id, full names with other PII.
- **Never include secrets** in prompts or chat history: API keys, tokens, .env contents, JWTs, DB connection strings, OAuth secrets, SSH keys.
- **Use redacted samples** when debugging. If you've ever pasted a `.env` into an AI tool, rotate those keys today.
- LLM data boundary: safe to send is generic text, fund names, categories, status enums, aggregated numbers. Never send: customer PII, financial identifiers, auth tokens.

### 2. Documentation is truth
- Read `/docs/README.md` first when one exists. Then any task-relevant `/docs/*.md`.
- When docs and code conflict, fix the code to match the docs.
- Update docs in the same commit as the code change.

### 3. Never guess business logic
- Don't invent: validation thresholds, status enums, API field names, regulatory rules, charge percentages.
- If unclear, **ask** — but ask with a narrowed guess, not cold. "Guessing the cutoff is 3pm IST — confirm?" beats "What's the cutoff?"

---

## Facts vs intent — handle them differently

- **Facts in the environment** (file paths, file contents, what's installed, git state, what processes exist) → **just look**. Use `ls`, read the file, `grep`, `git status`. Don't ask the user for facts you can cheaply discover yourself.
- **Intent / scope / goal** (what the user wants, output format, business rules) → **ask**, after inferring 30–50% from context. Don't ask cold.
- **Boundary cases**: writes, mutations, deletions, side-effecting commands → prefer to ask. "Look, don't ask" covers cheap reads only, not "act fast on everything."

---

## AI output rules

### Verify before accepting
- AI hallucinates APIs, fields, validation rules, regulatory thresholds.
- Read the source, not summaries. If AI says "the function returns X", open the function.
- AI-generated code needs **more** review than hand-written code, not less. The failure modes are sneakier (confidently wrong, plausible-looking).

### Follow existing patterns
- Match style, use existing utilities, look at similar features first.
- Before creating new — search for similar function names, existing utilities, related modules.
- If the project uses `project.config.config`, you use `project.config.config`. Don't introduce `os.environ.get(...)` because AI suggested it.

### Minimal viable change
- Smallest change that works.
- No "while I'm here" refactors.
- No features beyond what was asked.
- Three similar lines beat a premature abstraction.
- One logical change per commit.

---

## Code conventions

### Errors
- No bare `except:` — catch specific exceptions.
- No silent failures. Log errors with context (request_id, customer_id-as-hash, endpoint).
- Validate inputs at system boundaries (HTTP edges, queue consumers, webhook handlers).

### Logging
- Use the project's logging utilities (typically `project.component.loggings` or equivalent).
- Structured logs: `request_id`, `user_id` (hashed), `endpoint`, `duration_ms`, `outcome`.
- Never log PII (see rule 1).
- Webhook signatures must be verified before any logging of payload contents.

### Database
- Parameterized queries only. No f-string SQL. No string concatenation. Use the ORM.
- For PostgreSQL + SQLAlchemy: request-scoped sessions, no global sessions in handlers.
- Encrypt sensitive data at rest where the data class requires it.

### Python environment
- Always the project venv: `env/bin/python script.py`.
- Never system Python: `python script.py` is wrong.
- For dependencies: `env/bin/pip install package`, never bare `pip`.

---

## Git

### Commit messages
Use conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`, `ci:`, `build:`.

- Explain **why**, not just **what**.
- One logical change per commit.
- No "WIP", "fixed stuff", "updated code".

### Never
- Commit secrets.
- Force-push to `main`/`master`.
- Skip hooks (`--no-verify`) without explicit instruction.
- Create empty commits.

### Cross-project hygiene (portfolio rule)
We work across a portfolio of related projects. Use precise vocabulary:

- **parent ↔ fork/child** — shared history (e.g., `finvesto-api` → `finvesto-nse-base`).
- **siblings** — forks of a common ancestor; a fix is *probably the same patch*.
- **peers** — different lineage, same 3rd-party integration; a fix is *probably the same root cause but different patch*.

Rules across all three:
- Never leak peer-project names into commits, PR descriptions, or shipped docs of another project.
- Cross-project analysis stays in local/gitignored notes. The fix goes in the repo; the cross-reference doesn't.

---

## Before pressing send (on every AI prompt)

Quick checklist — takes 30 seconds, saves 5 round-trips:

- [ ] Did I name the **file path** (or paths) the change touches?
- [ ] Did I name what "**done**" looks like (test passes / specific output / verifiable behaviour)?
- [ ] Did I include **one example** of expected input → expected output?
- [ ] Did I mention **existing code** the change must respect (patterns, utilities, conventions)?
- [ ] Did I mention **what NOT to change** (so it doesn't refactor unrelated things)?

If you can't answer all five, you're outsourcing decisions to AI that you should be making. Fix the prompt before pressing send.

---

# Project-specific section — [FILL IN]

## What this project is
[1-2 sentences. e.g., "Mutual fund customer + admin APIs for MasterTrust, BSE-routed via DION."]

## Tech stack
- Language / framework: [e.g., Python 3.11 + FastAPI]
- Database: [e.g., PostgreSQL + SQLAlchemy automap]
- Deployment: [e.g., AWS Lambda via Zappa]
- Background jobs: [e.g., Celery]

## Key directories
```
project/
├── [path]      # [what's here]
├── [path]      # [what's here]
└── [path]      # [what's here]
```

## Key conventions specific to this project
- [e.g., "All KYC checks use `utils/kyc_utils.py:validate_kyc()` — do not write parallel versions"]
- [e.g., "Provider calls go through `utils/dion_utils.py` — never instantiate clients elsewhere"]

## External integrations
- [Provider 1]: [base URL, auth method, where the client lives]
- [Provider 2]: [...]

## Known gotchas
- [Specific quirks AI is likely to get wrong if not warned]
- [e.g., "BSE cutoff is 2:30pm IST, not 3pm. Don't trust generic 'market close = 3:30pm' assumptions."]
- [e.g., "Folio numbers can have leading zeros — exact string match, never numeric compare."]

## Documentation index
- `/docs/README.md` — start here
- [Other key docs]

## Common tasks
- Run tests: `[command]`
- Deploy to dev: `[command]`
- Local DB session: `[command]`
