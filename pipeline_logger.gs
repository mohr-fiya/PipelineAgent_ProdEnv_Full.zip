\
function logApiCall_(service, type, cost, meta) {
  const ss = SpreadsheetApp.getActive(); const sh = ss.getSheetByName("API_Usage")||ss.insertSheet("API_Usage");
  sh.appendRow([new Date(), service, type, cost||0, Session.getActiveUser().getEmail(), JSON.stringify(meta||{})]);
}

function logDeploy_(targetScriptId, filesCount, result, error) {
  const ss = SpreadsheetApp.getActive(); const sh = ss.getSheetByName("Deploy_Log")||ss.insertSheet("Deploy_Log");
  sh.appendRow([new Date(), targetScriptId, filesCount||0, result||"", error||""]);
}

function logTask_(task, payload, status, ms) {
  const ss = SpreadsheetApp.getActive();
  const shQ = ss.getSheetByName("TASK_Queue")||ss.insertSheet("TASK_Queue");
  const shH = ss.getSheetByName("TASK_History")||ss.insertSheet("TASK_History");
  shH.appendRow([new Date(), task, JSON.stringify(payload||{}), status||"", Session.getActiveUser().getEmail(), ms||0]);
}

function nearDailyLimitGuard_(approxCalls) {
  if (!approxCalls) return false;
  if (approxCalls > 18000) { Logger.log("⚠️ Near daily UrlFetch quota, deferring low-priority tasks."); return true; }
  return false;
}
