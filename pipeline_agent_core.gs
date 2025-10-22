\
// Task queue + orchestration (no placeholders)
function enqueueTask(task, payload) {
  const ss = SpreadsheetApp.getActive(); const sh = ss.getSheetByName("TASK_Queue");
  sh.appendRow([new Date(), String(task), JSON.stringify(payload||{}), "queued", Session.getActiveUser().getEmail()]);
  return { ok:true, task };
}

function runNextTask() {
  const ss = SpreadsheetApp.getActive(); const sh = ss.getSheetByName("TASK_Queue");
  const rows = sh.getRange(2,1,Math.max(0, sh.getLastRow()-1),5).getValues();
  for (let i=0;i<rows.length;i++){
    if (rows[i][3] !== "queued") continue;
    const rowIdx = i+2;
    const task = rows[i][1]; const payload = JSON.parse(rows[i][2]||"{}");
    const t0 = Date.now();
    try {
      sh.getRange(rowIdx,4).setValue("running");
      const out = dispatchTask_(task, payload);
      sh.getRange(rowIdx,4).setValue("done");
      logTask_(task, payload, "done", Date.now()-t0);
      return { ok:true, task, result:out };
    } catch(e){
      sh.getRange(rowIdx,4).setValue("error");
      logTask_(task, payload, "error:"+String(e), Date.now()-t0);
      return { ok:false, task, error:String(e) };
    }
  }
  return { ok:true, empty:true };
}

function dispatchTask_(task, payload){
  if (task === "deployZip") return deployFormSubmit(payload.driveZipId, payload.targetScriptId, !!payload.dryRun);
  if (task === "gemini") return Pipeline_fetchAI(payload.prompt||"", payload.options||{});
  if (task === "econ") return Pipeline_fetchData("econ", payload.params||{});
  if (task === "weather") return Pipeline_fetchData("weather", payload.params||{});
  if (task === "geocode") return geocodeAddress_(payload.addr||"");
  throw new Error("Unknown task: "+task);
}
