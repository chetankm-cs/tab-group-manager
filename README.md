# Tab Group Manager Chrome Extension

A Chrome extension that allows you to easily view and manage pages inside tab groups. You can see all your tab groups at a glance, view the tabs within each group, and delete individual tabs or entire groups.

## Features

- 📋 **View all tab groups**: See all your tab groups in an organized list
- 👀 **Tab details**: View tab titles, URLs, and favicons
- 🗑️ **Delete tabs**: Remove individual tabs from groups with one click
- 🗂️ **Delete groups**: Remove entire tab groups (closes all tabs in the group)
- 📁 **Collapse/Expand**: Toggle group visibility to manage screen space
- 🎯 **Quick navigation**: Click on any tab to switch to it instantly

## Installation

### Install from Chrome Web Store (Recommended)
1. Go to the Chrome Web Store (link will be available after publishing)
2. Click "Add to Chrome"
3. Click "Add extension" to confirm

### Install as Developer Extension
1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked"
5. Select the folder containing the extension files
6. The extension should now appear in your extensions list

## Usage

1. **Access the extension**: Click the Tab Group Manager icon in your Chrome toolbar
2. **View tab groups**: All your current tab groups will be displayed with their tabs
3. **Navigate to a tab**: Click on any tab title to switch to that tab
4. **Delete a tab**: Click the "Delete" button next to any tab to close it
5. **Delete a group**: Click "Delete Group" to close all tabs in that group
6. **Collapse/Expand**: Click "Collapse" or "Expand" to hide/show tabs in a group
7. **Toggle group view**: Click on the group title to expand or collapse the tab list

## Permissions

This extension requires the following permissions:
- **tabs**: To access and manage your browser tabs
- **tabGroups**: To access and manage your tab groups

## File Structure

```
tabGroupManager/
├── manifest.json          # Extension configuration
├── popup.html             # Main popup interface
├── popup.js              # Popup functionality
├── background.js         # Background service worker
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

## Development

### Prerequisites
- Chrome browser
- Basic knowledge of HTML, CSS, and JavaScript

### Making Changes
1. Edit the relevant files (popup.html, popup.js, background.js)
2. Go to `chrome://extensions/`
3. Click the refresh icon next to the Tab Group Manager extension
4. Test your changes by opening the extension popup

### Building Icons
If you need to modify the icons:
1. Edit the SVG files in the `icons/` folder
2. Convert to PNG using rsvg-convert:
   ```bash
   rsvg-convert -w 16 -h 16 icon16.svg -o icon16.png
   rsvg-convert -w 32 -h 32 icon32.svg -o icon32.png
   rsvg-convert -w 48 -h 48 icon48.svg -o icon48.png
   rsvg-convert -w 128 -h 128 icon128.svg -o icon128.png
   ```

## Known Issues
- Extension requires Chrome's tab groups feature (available in Chrome 88+)
- Some tab favicons may not load properly due to CORS restrictions

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
MIT License - feel free to use and modify as needed.

## Version History
- **1.0.0**: Initial release with basic tab group management features
