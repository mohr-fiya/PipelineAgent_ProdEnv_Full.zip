\
function sheetHotCacheGet_(sheetName, key) {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  const vals = sh.getRange(1,1,sh.getLastRow(),3).getValues();
  for (let i=0;i<vals.length;i++) if (vals[i][0] === key) return JSON.parse(vals[i][1]);
  return null;
}
function sheetHotCachePut_(sheetName, key, obj) {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  sh.appendRow([key, JSON.stringify(obj), new Date()]);
}
