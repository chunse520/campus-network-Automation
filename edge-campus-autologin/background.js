const portalHost = '10.8.8.117';
const successPath = '/srun_portal_success';

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url || !(changeInfo.url || changeInfo.status === 'complete')) return;
  try {
    const url = new URL(tab.url);
    if (url.hostname !== portalHost || url.pathname !== successPath) return;
    // Only close the tab launched by our dedicated startup shortcut. The
    // portal success redirect preserves the original query string.
    if (url.searchParams.get('campus_autoclose') !== '1') return;
    // The success content script waits for the authenticated-only logout
    // control, then explicitly asks us to close only this tagged tab.
  } catch (_) {
    // Invalid/transient URLs are left open.
  }
});

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== 'campus-authenticated-success' || !sender.tab?.id || !sender.tab.url) return;
  try {
    const url = new URL(sender.tab.url);
    if (url.hostname !== portalHost || url.pathname !== successPath || url.searchParams.get('campus_autoclose') !== '1') return;
    if (sender.tab.pinned) return;
    chrome.tabs.remove(sender.tab.id);
  } catch (_) {
    // Leave the tab open if state cannot be confirmed.
  }
});
