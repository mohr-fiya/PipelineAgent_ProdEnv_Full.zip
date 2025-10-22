\
// Drive ZIP → Apps Script deployer
function deployZipToScript_(driveFileId, targetScriptId, options) {
  const opts = options || { dryRun:false, includeJson:true };
  const zipFile = DriveApp.getFileById(driveFileId);
  const blobs = Utilities.unzip(zipFile.getBlob());
  const files = [];
  blobs.forEach(b => {
    const name = b.getName();
    const base = name.split('/').pop();
    const ext = base.split('.').pop().toLowerCase();
    if (['gs','html','json'].includes(ext)) {
      if (ext === 'json' && !opts.includeJson) return;
      files.push({
        name: base.replace(/\.[^/.]+$/, ''),
        type: ext === 'html' ? 'HTML' : (ext === 'json' ? 'JSON' : 'SERVER_JS'),
        source: b.getDataAsString()
      });
    }
  });

  if (opts.dryRun) {
    logDeploy_(targetScriptId, files.length, "DRY_RUN", "");
    return { ok:true, dryRun:true, files: files.map(f=>f.name+"."+f.type) };
  }

  const token = ScriptApp.getOAuthToken();
  const url = "https://script.googleapis.com/v1/projects/"+encodeURIComponent(targetScriptId)+"/content";
  const res = UrlFetchApp.fetch(url, {
    method: "put",
    headers: { Authorization: "Bearer "+token },
    contentType: "application/json",
    payload: JSON.stringify({ files })
  });
  const code = res.getResponseCode();
  if (code >= 200 && code < 300) {
    logDeploy_(targetScriptId, files.length, "OK", "");
    return { ok:true, uploaded: files.length };
  } else {
    const text = res.getContentText();
    logDeploy_(targetScriptId, files.length, "ERROR", text);
    return { ok:false, error:text };
  }
}

function deployFormSubmit(driveZipId, targetScriptId, dryRun) {
  return deployZipToScript_(driveZipId, targetScriptId, { dryRun: !!dryRun, includeJson:true });
}
