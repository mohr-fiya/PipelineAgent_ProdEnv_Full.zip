\
function doGet() {
  return HtmlService.createHtmlOutputFromFile("interface/index")
    .setTitle("Pipeline Agent — Admin");
}

function runTask(payload) {
  const t = payload && payload.task;
  if (t === "init") return initializePipelineAgent();
  if (t === "status") return getPipelineStatus();
  if (t === "enqueue") return enqueueTask(payload.job, payload.args||{});
  if (t === "runNext") return runNextTask();
  if (t === "deployZip") return deployFormSubmit(payload.driveZipId, payload.targetScriptId, !!payload.dryRun);
  if (t === "gemini") return Pipeline_fetchAI(payload.prompt||"", {});
  if (t === "econ") return Pipeline_fetchData("econ", payload.params||{});
  if (t === "geocode") return geocodeAddress_(payload.addr||"");
  return { ok:false, error:"unknown task" };
}
