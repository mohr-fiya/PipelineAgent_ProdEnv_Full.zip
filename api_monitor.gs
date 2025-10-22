\
function cacheGet_(ns, key) {
  const v = CacheService.getScriptCache().get(ns+"::"+key);
  return v ? JSON.parse(v) : null;
}
function cachePut_(ns, key, obj, ttlSecs) {
  CacheService.getScriptCache().put(ns+"::"+key, JSON.stringify(obj), Math.min(ttlSecs, 21600));
}
