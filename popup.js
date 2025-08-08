document.addEventListener('DOMContentLoaded', async () => {
  await loadTabGroups();
});

async function loadTabGroups() {
  try {
    // Get all tabs in the current window
    const tabs = await chrome.tabs.query({ currentWindow: true });
    
    // Get all tab groups in the current window
    const tabGroups = await chrome.tabGroups.query({ windowId: chrome.windows.WINDOW_ID_CURRENT });
    
    displayTabGroups(tabs, tabGroups);
  } catch (error) {
    console.error('Error loading tab groups:', error);
    document.getElementById('loading').textContent = 'Error loading tab groups';
  }
}

function displayTabGroups(tabs, tabGroups) {
  const loadingEl = document.getElementById('loading');
  const contentEl = document.getElementById('content');
  const tabGroupsEl = document.getElementById('tabGroups');
  const noGroupsEl = document.getElementById('noGroups');
  
  loadingEl.style.display = 'none';
  contentEl.style.display = 'block';
  
  if (tabGroups.length === 0) {
    noGroupsEl.style.display = 'block';
    return;
  }
  
  // Clear existing content
  tabGroupsEl.innerHTML = '';
  
  tabGroups.forEach(group => {
    const groupTabs = tabs.filter(tab => tab.groupId === group.id);
    const groupEl = createTabGroupElement(group, groupTabs);
    tabGroupsEl.appendChild(groupEl);
  });
}

function createTabGroupElement(group, tabs) {
  const groupEl = document.createElement('div');
  groupEl.className = 'tab-group';
  groupEl.id = `group-${group.id}`;
  
  if (group.collapsed) {
    groupEl.classList.add('collapsed');
    // Add pronounced border and strong glow matching the expand button color (green)
    groupEl.style.borderColor = '#48bb78';
    groupEl.style.borderWidth = '2px';
    groupEl.style.boxShadow = '0 0 20px rgba(72, 187, 120, 0.8), 0 0 40px rgba(72, 187, 120, 0.4), 0 0 60px rgba(72, 187, 120, 0.2), 0 2px 8px rgba(0, 0, 0, 0.3)';
    // Use Chrome tab group color for background with transparency
    groupEl.style.background = `linear-gradient(135deg, ${group.color || '#2d3748'}22, ${group.color || '#1a202c'}11)`;
  } else {
    // Add pronounced border and strong glow matching the collapse button color (orange)
    groupEl.style.borderColor = '#ed8936';
    groupEl.style.borderWidth = '2px';
    groupEl.style.boxShadow = '0 0 20px rgba(237, 137, 54, 0.8), 0 0 40px rgba(237, 137, 54, 0.4), 0 0 60px rgba(237, 137, 54, 0.2), 0 2px 8px rgba(0, 0, 0, 0.3)';
    // Use Chrome tab group color for background with more opacity when expanded
    groupEl.style.background = `linear-gradient(135deg, ${group.color || '#2d3748'}44, ${group.color || '#1a202c'}22)`;
  }
  
  const headerEl = document.createElement('div');
  headerEl.className = 'group-header';
  headerEl.addEventListener('click', (e) => {
    if (!e.target.closest('.group-actions')) {
      toggleGroup(group.id);
    }
  });
  
  const titleSectionEl = document.createElement('div');
  titleSectionEl.className = 'group-title-section';
  
  const colorIndicatorEl = document.createElement('div');
  colorIndicatorEl.className = 'group-color-indicator';
  colorIndicatorEl.style.backgroundColor = group.color || '#007AFF';
  
  const titleEl = document.createElement('div');
  titleEl.className = 'group-title';
  titleEl.textContent = group.title || 'Untitled Group';
  titleEl.contentEditable = true;
  titleEl.title = 'Click to edit group name';
  
  // Handle title editing
  titleEl.addEventListener('blur', async (e) => {
    const newTitle = e.target.textContent.trim();
    if (newTitle !== group.title && newTitle !== '') {
      try {
        await chrome.tabGroups.update(group.id, { title: newTitle });
        group.title = newTitle; // Update local reference
      } catch (error) {
        console.error('Error updating group title:', error);
        // Revert to original title on error
        titleEl.textContent = group.title || 'Untitled Group';
      }
    }
  });
  
  // Handle Enter key to save
  titleEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      titleEl.blur(); // Trigger blur event to save
    }
    // Prevent header click when editing
    e.stopPropagation();
  });
  
  // Prevent header click when clicking on title
  titleEl.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  
  const countEl = document.createElement('div');
  countEl.className = 'group-count';
  countEl.textContent = `${tabs.length}`;
  
  const actionsEl = document.createElement('div');
  actionsEl.className = 'group-actions';
  
  // Add expand/collapse button
  const toggleBtn = document.createElement('button');
  toggleBtn.className = group.collapsed ? 'btn btn-expand' : 'btn btn-collapse';
  toggleBtn.innerHTML = group.collapsed ? '▼' : '▲';
  toggleBtn.title = group.collapsed ? 'Expand group' : 'Collapse group';
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleGroupCollapsed(group.id);
  });
  
  const deleteGroupBtn = document.createElement('button');
  deleteGroupBtn.className = 'btn btn-danger';
  deleteGroupBtn.innerHTML = '×';
  deleteGroupBtn.title = 'Delete tab group';
  deleteGroupBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTabGroup(group.id);
  });
  
  titleSectionEl.appendChild(colorIndicatorEl);
  titleSectionEl.appendChild(countEl);
  titleSectionEl.appendChild(titleEl);
  
  actionsEl.appendChild(toggleBtn);
  actionsEl.appendChild(deleteGroupBtn);
  
  headerEl.appendChild(titleSectionEl);
  headerEl.appendChild(actionsEl);
  
  const tabsListEl = document.createElement('div');
  tabsListEl.className = 'tabs-list';
  
  tabs.forEach(tab => {
    const tabEl = createTabElement(tab);
    tabsListEl.appendChild(tabEl);
  });
  
  groupEl.appendChild(headerEl);
  groupEl.appendChild(tabsListEl);
  
  return groupEl;
}

function createTabElement(tab) {
  const tabEl = document.createElement('div');
  tabEl.className = 'tab-item';
  tabEl.addEventListener('click', () => switchToTab(tab.id));
  
  const faviconEl = document.createElement('img');
  faviconEl.className = 'tab-favicon';
  faviconEl.src = tab.favIconUrl || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect fill="%23e5e5e7" width="24" height="24" rx="4"/><path fill="%23007AFF" d="M8 6h8a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>';
  faviconEl.onerror = function() {
    this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect fill="%23e5e5e7" width="24" height="24" rx="4"/><path fill="%23007AFF" d="M8 6h8a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>';
  };
  
  const tabInfoEl = document.createElement('div');
  tabInfoEl.className = 'tab-info';
  
  const tabTitleEl = document.createElement('div');
  tabTitleEl.className = 'tab-title';
  tabTitleEl.textContent = tab.title || 'Untitled';
  tabTitleEl.title = tab.title;
  
  const tabUrlEl = document.createElement('div');
  tabUrlEl.className = 'tab-url';
  try {
    const url = new URL(tab.url);
    tabUrlEl.textContent = url.hostname + url.pathname;
  } catch {
    tabUrlEl.textContent = tab.url;
  }
  tabUrlEl.title = tab.url;
  
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-tab';
  deleteBtn.innerHTML = '×';
  deleteBtn.title = 'Close tab';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTab(tab.id);
  });
  
  tabInfoEl.appendChild(tabTitleEl);
  tabInfoEl.appendChild(tabUrlEl);
  
  tabEl.appendChild(faviconEl);
  tabEl.appendChild(tabInfoEl);
  tabEl.appendChild(deleteBtn);
  
  return tabEl;
}

function toggleGroup(groupId) {
  const groupEl = document.getElementById(`group-${groupId}`);
  const isCollapsed = groupEl.classList.contains('collapsed');
  
  groupEl.classList.toggle('collapsed');
}

async function toggleGroupCollapsed(groupId) {
  try {
    const group = await chrome.tabGroups.get(groupId);
    await chrome.tabGroups.update(groupId, { collapsed: !group.collapsed });
    await loadTabGroups(); // Refresh the display
  } catch (error) {
    console.error('Error toggling group collapse:', error);
  }
}

async function deleteTabGroup(groupId) {
  try {
    const tabs = await chrome.tabs.query({ groupId: groupId });
    const tabIds = tabs.map(tab => tab.id);
    await chrome.tabs.remove(tabIds);
    await loadTabGroups(); // Refresh the display
  } catch (error) {
    console.error('Error deleting tab group:', error);
    alert('Error deleting tab group. Please try again.');
  }
}

async function deleteTab(tabId) {
  try {
    await chrome.tabs.remove(tabId);
    await loadTabGroups(); // Refresh the display
  } catch (error) {
    console.error('Error deleting tab:', error);
    alert('Error deleting tab. Please try again.');
  }
}

async function switchToTab(tabId) {
  try {
    await chrome.tabs.update(tabId, { active: true });
    window.close(); // Close the popup
  } catch (error) {
    console.error('Error switching to tab:', error);
  }
}

// Debug function to get all tab groups and log them
async function debugAllTabGroups() {
  try {
    console.log('=== TAB GROUPS DEBUG ===');
    
    // Get all tabs across all windows
    const allTabs = await chrome.tabs.query({});
    console.log('All tabs:', allTabs.length, allTabs);
    
    // Get all tab groups across all windows
    const allTabGroups = await chrome.tabGroups.query({});
    console.log('All tab groups:', allTabGroups.length, allTabGroups);
    
    // Group tabs by their groupId
    const tabsByGroup = {};
    allTabs.forEach(tab => {
      if (tab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE) {
        if (!tabsByGroup[tab.groupId]) {
          tabsByGroup[tab.groupId] = [];
        }
        tabsByGroup[tab.groupId].push(tab);
      }
    });
    
    console.log('Tabs grouped by groupId:', tabsByGroup);
    
    // Log detailed info for each group
    allTabGroups.forEach(group => {
      const groupTabs = tabsByGroup[group.id] || [];
      console.log(`Group "${group.title}" (ID: ${group.id}):`, {
        ...group,
        tabs: groupTabs
      });
    });
    
    console.log('=== END DEBUG ===');
  } catch (error) {
    console.error('Error in debugAllTabGroups:', error);
  }
}

// Add keyboard shortcut listener for debugging (Ctrl+Shift+D or Cmd+Shift+D)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
    e.preventDefault();
    debugAllTabGroups();
  }
});
