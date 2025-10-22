\
// Gemini 1.5 Pro integration (requires GEMINI_API_KEY; cost-free quota available)
function Pipeline_fetchAI(prompt, opts) {
  const key = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
  if (!key) return { ok:false, error:"Missing GEMINI_API_KEY in Script Properties" };
  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key="+key;
  const payload = { contents:[{ role:"user", parts:[{ text: String(prompt||"") }]}] };
  const res = UrlFetchApp.fetch(url, { method:"post", contentType:"application/json", payload: JSON.stringify(payload) });
  logApiCall_("gemini","chat",1, {bytes:res.getContent().length});
  const json = JSON.parse(res.getContentText());
  const text = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts[0] && json.candidates[0].content.parts[0].text || "";
  return { ok:true, data:{ text } };
}
