chrome.action.onClicked.addListener((tab) => {
  let url = new URL(tab.url);
  chrome.tabs.update(tab.id, { url: url.origin });
});
