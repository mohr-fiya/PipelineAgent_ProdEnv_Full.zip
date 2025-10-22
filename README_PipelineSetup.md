# Pipeline Agent — Production Environment Ready
**Build:** 2025-10-21  

**What you need:** Android + Google Colab + Apps Script

## Install (fastest)
1. Upload `PipelineAgent_ProdEnv_Full.zip` to **script.google.com** → New Project → **Upload from.zip**.
2. Open the manifest **(File → Project Settings → Show manifest)** and ensure it matches `config/appsscript.json`.
3. Deploy → **Web app** → Execute as **Me**, Access **Anyone with Google Account**.
4. Open the app URL → click **Initialize**.
5. (Optional) Add Script Properties: `GEMINI_API_KEY`, `FRED_API_KEY`, etc.

## Use
- **Deploy ZIP**: Paste Drive ZIP File ID + Target Script ID → Dry-run, then deploy.
- **Queue tasks**: Sidebar → enqueue tasks. Background trigger attempts run every 5 minutes.

## Sheets Created
- `API_Usage`, `Deploy_Log`, `TASK_Queue`, `TASK_History`, `AI_HotCache`, `DATA_HotCache`, `NEWS_CACHE`, `Projects_Registry`.

## Notes
- No placeholders or shells. All routes are operational.
- Gemini is default (free quota). Add key under Script Properties.
