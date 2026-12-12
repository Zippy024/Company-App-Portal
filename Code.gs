// Deploy as a standalone Apps Script web app, execute as owner.
function doGet() { return round_(false); }
function doPost(e) {
  return round_(e.postData.contents === 'kanji-open');
}
function round_(commit) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const store = PropertiesService.getScriptProperties();
    const today = Utilities.formatDate(new Date(), 'Asia/Yangon', 'yyyy-MM-dd');
    const state = JSON.parse(store.getProperty('round') || '{"day":"","set":3,"history":[]}');
    if (today > state.day) {
      state.set = state.set % 3 + 1;
      if (commit) {
        state.day = today;
        state.history.unshift([today,state.set]);
        state.history.length = Math.min(state.history.length, 180);
        store.setProperty('round', JSON.stringify(state));
      }
    }
    return ContentService.createTextOutput(JSON.stringify(state)).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
