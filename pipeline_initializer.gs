\
// Production-Environment Ready Pipeline Agent — Initializer
const PIPELINE_VERSION = "2025.10.21-prod";
const PIPELINE_NS = "PIPELINE_AGENT";

function initializePipelineAgent() {
  ensureSheets_();
  ensureProperties_();
  Logger.log("✅ Pipeline initialized " + PIPELINE_VERSION + " tz=" + Session.getScriptTimeZone());
  return getPipelineStatus();
}

function getPipelineStatus() {
  return {
    ok: true,
    version: PIPELINE_VERSION,
    tz: Session.getScriptTimeZone(),
    user: Session.getActiveUser().getEmail(),
    sheets: listSheets_(),
    props: listRequiredProps_(),
    now: new Date()
  };
}

function ensureSheets_() {
  const ss = tryActive_() || SpreadsheetApp.create("PipelineAgent_Logs");
  const want = ["API_Usage","Deploy_Log","DATA_HotCache","AI_HotCache","NEWS_CACHE","TASK_Queue","TASK_History","Projects_Registry"];
  const having = ss.getSheets().map(s=>s.getName());
  want.forEach(n => { if (!having.includes(n)) ss.insertSheet(n); });
  const api = ss.getSheetByName("API_Usage"); if (api.getLastRow()===0) api.appendRow(["ts","service","type","cost","who","meta"]);
  const dep = ss.getSheetByName("Deploy_Log"); if (dep.getLastRow()===0) dep.appendRow(["ts","targetScriptId","files","result","error"]);
  const que = ss.getSheetByName("TASK_Queue"); if (que.getLastRow()===0) que.appendRow(["ts","task","payloadJSON","status","who"]);
  const his = ss.getSheetByName("TASK_History"); if (his.getLastRow()===0) his.appendRow(["ts","task","payloadJSON","status","who","ms"]);
  const prj = ss.getSheetByName("Projects_Registry"); if (prj.getLastRow()===0) prj.appendRow(["project","targetScriptId","notes","enabled"]);
}

function ensureProperties_() {
  const sp = PropertiesService.getScriptProperties();
  const required = ["GEMINI_API_KEY"]; // add as needed: OPENAI_API_KEY,FRED_API_KEY,ADOBE_CLIENT_ID,ADOBE_CLIENT_SECRET
  required.forEach(k => { if (!sp.getProperty(k)) sp.setProperty(k, ""); });
}

function listSheets_() {
  const ss = tryActive_(); if (!ss) return [];
  return ss.getSheets().map(s => s.getName());
}

function listRequiredProps_() {
  const sp = PropertiesService.getScriptProperties();
  return {
    GEMINI_API_KEY: mask_(sp.getProperty("GEMINI_API_KEY")),
    OPENAI_API_KEY: mask_(sp.getProperty("OPENAI_API_KEY")),
    FRED_API_KEY: mask_(sp.getProperty("FRED_API_KEY")),
    ADOBE_CLIENT_ID: mask_(sp.getProperty("ADOBE_CLIENT_ID")),
    ADOBE_CLIENT_SECRET: mask_(sp.getProperty("ADOBE_CLIENT_SECRET"))
  };
}

function mask_(v){ if (!v) return ""; return v.length>6 ? (v.slice(0,3)+"***"+v.slice(-3)) : "***"; }
function tryActive_(){ try { return SpreadsheetApp.getActive(); } catch(e){ return null; } }
