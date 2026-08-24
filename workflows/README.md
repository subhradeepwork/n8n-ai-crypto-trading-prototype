# n8n Workflows

This directory is reserved for **sanitized n8n workflow exports**.

## Why exports are not fabricated in this starter repo

The public showcase should contain the workflow that was actually built, not a guessed reconstruction.

Export the relevant workflow(s) from n8n, remove credentials and sensitive identifiers, and place them in:

```text
workflows/exports/
```

Suggested naming:

```text
01-market-data-and-features.json
02-ai-analysis-and-decision.json
03-paper-trading-and-reporting.json
```

or, if everything is currently in one workflow:

```text
ethcad-ai-paper-trader.json
```

## Before committing an export

Search the JSON for:

- credential IDs
- API keys
- auth headers
- Telegram chat IDs
- Google Sheet IDs if private
- webhook URLs
- email addresses
- account identifiers
- internal hostnames

Credentials should be configured by the user after import, never bundled into the repository.
