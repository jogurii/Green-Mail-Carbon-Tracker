# Green Mail: Carbon Cleaner

A Chrome extension to track and clean carbon footprint from junk emails. Save the planet with one click! #SDG13

## Features

- **Smart Email Scanning** — Scan and categorize emails by type (Promotions, Social, Updates)
- **Large File Detection** — Identify emails with attachments >1MB
- **Auto-Unsubscribe** — Detect and manage List-Unsubscribe headers
- **Carbon Tracking** — Gamified XP system tracking your environmental impact
- **Deletion History** — Review your cleaning history with sorting
- **Multi-language** — Supports English and Indonesian

## Setup Instructions

### Prerequisites
- Google Chrome browser (or Chromium-based browsers)
- A Google Cloud project with Gmail API enabled

### Step 1: Create Google Cloud Project
1. Go to https://console.cloud.google.com/
2. Create a new project or select existing one
3. Enable **Gmail API**: APIs & Services > Library > Gmail API > Enable
4. Create OAuth 2.0 credentials:
   - APIs & Services > Credentials > Create Credentials > OAuth client ID
   - Application type: **Chrome App**
   - Add "Authorized JavaScript origins": chrome-extension://YOUR_EXTENSION_ID

### Step 2: Configure the Extension
1. Copy config.template.js to config.js
2. Edit config.js and set your GOOGLE_CLIENT_ID

### Step 3: Install the Extension
1. Open Chrome > chrome://extensions/
2. Enable Developer mode
3. Click Load unpacked and select this folder
4. Click the extension icon to use

## Configuration Options

| Setting | Description | Default |
|---------|-------------|---------|
| GOOGLE_CLIENT_ID | Your OAuth Client ID | Required |
| GLOBAL_API_URL | Apps Script URL for global stats | Empty (disabled) |
| GAMIFICATION.CO2_PER_MB | CO2 grams per MB deleted | 15.0 |
| GAMIFICATION.XP_PER_MB | XP earned per MB | 15 |

## File Structure
- manifest.json - Extension manifest
- popup.html - Main UI
- popup.js - Extension logic
- config.js - Your configuration (NOT committed to git)
- config.template.js - Configuration template
- .gitignore - Excludes config.js

## Permissions
- identity - Google OAuth authentication
- storage - Local data storage

## License
MIT License