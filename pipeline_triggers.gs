\
function installPipelineTriggers() {
  deleteAllTriggers_();
  ScriptApp.newTrigger("runNextTask").timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger("heartbeat_").timeBased().everyHours(1).create();
}

function deleteAllTriggers_() {
  const all = ScriptApp.getProjectTriggers();
  all.forEach(t => ScriptApp.deleteTrigger(t));
}

function heartbeat_(){
  logApiCall_("pipeline","heartbeat",0, {v:PIPELINE_VERSION});
}
