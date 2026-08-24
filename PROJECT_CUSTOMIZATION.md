# Customize Before Publishing

The repository now contains a reconstructed, importable showcase workflow based on the architecture developed in this project.

Before publishing:

1. Add your name / GitHub profile.
2. Import and test `workflows/exports/ethcad-ai-paper-trader-showcase.json` on your n8n instance.
3. Replace NDAX placeholders with the exact security ID, periodicity, and any authentication required by your NDAX account.
4. Attach your own OpenAI, Google Sheets, and Telegram credentials if those demo paths will be shown.
5. Add screenshots from the tested workflow.
6. Replace synthetic sample rows with real paper-trading logs if desired.
7. Decide on a software license.
8. Keep all secrets and private account identifiers out of the repository.

Important: this JSON is a reconstruction from the project architecture, not the original historical n8n export. It is deliberately labeled and designed as the canonical showcase prototype.
