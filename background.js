// Background script for Tab Group Manager
// This file handles background tasks and events

chrome.runtime.onInstalled.addListener(() => {
  console.log('Tab Group Manager installed');
});

// Listen for tab group changes to potentially update the popup if it's open
chrome.tabGroups.onCreated.addListener((group) => {
  console.log('Tab group created:', group);
});

chrome.tabGroups.onRemoved.addListener((group) => {
  console.log('Tab group removed:', group);
});

chrome.tabGroups.onUpdated.addListener((group) => {
  console.log('Tab group updated:', group);
});

// Listen for tab changes within groups
chrome.tabs.onAttached.addListener((tabId, attachInfo) => {
  console.log('Tab attached:', tabId, attachInfo);
});

chrome.tabs.onDetached.addListener((tabId, detachInfo) => {
  console.log('Tab detached:', tabId, detachInfo);
});

chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  console.log('Tab removed:', tabId, removeInfo);
});
