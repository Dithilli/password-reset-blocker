# Password Reset Blocker - Chrome Extension

A Chrome extension that prevents accidental clicks on password reset links and buttons across all websites. Perfect for preventing unintended password reset attempts.

## Features

- **Automatic Detection**: Identifies password reset links and buttons on any website
- **Visual Indicators**: Blocked elements are marked with a 🚫 symbol
- **Click Prevention**: Intercepts clicks on password reset elements
- **Custom Warning**: Shows a friendly reminder message when blocked elements are clicked
- **Activity Tracking**: Records attempts in the extension popup
- **Universal Protection**: Works on all websites automatically

## Installation

### Method 1: Load Unpacked Extension (Recommended for personal use)

1. **Download or Clone this Repository**
   ```bash
   git clone https://github.com/Dithilli/password-reset-blocker.git
   cd password-reset-blocker
   ```

2. **Open Chrome Extensions Page**
   - Open Chrome browser
   - Navigate to `chrome://extensions/`
   - Or go to Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked" button
   - Select the `password-reset-blocker` folder
   - The extension should appear in your extensions list

5. **Verify Installation**
   - You should see the extension icon in your Chrome toolbar
   - The extension is now active on all websites

## Usage

### How It Works

Once installed, the extension automatically:

1. Scans all web pages for password reset related elements
2. Blocks clicks on identified elements
3. Shows a custom warning message instead of proceeding with password reset
4. Logs attempts for review in the extension popup

### Blocked Patterns

The extension identifies elements containing phrases like:
- "Forgot password"
- "Reset password"
- "Can't sign in"
- "Trouble logging in"
- "Recover password"
- "Lost password"
- "Unlock account"
- And many more variations

### Extension Popup

Click the extension icon in your toolbar to:
- View protection status
- See recent attempt history
- Clear logged attempts

### Emergency Override

If you absolutely need to bypass the blocking (for legitimate reasons):

**Windows/Linux:** Hold `Ctrl + Shift` while clicking
**Mac:** Hold `Cmd + Shift` while clicking

This override combination will allow the click to proceed normally without showing the warning message. Use this sparingly and only when necessary.

### Customization

You can modify the blocking behavior by editing the source files:

- **`src/content.js`**: Add more patterns or change blocking logic
- **`src/styles.css`**: Modify visual indicators and warning styles
- **`src/popup.html` & `src/popup.js`**: Customize the extension popup

## File Structure

```
password-reset-blocker/
├── README.md              # This file
├── manifest.json          # Extension configuration
├── src/                   # Source code
│   ├── content.js         # Main blocking logic
│   ├── styles.css         # Visual styling
│   ├── popup.html         # Extension popup interface
│   └── popup.js           # Popup functionality
└── icons/                 # Extension icons
    ├── icon-16.png        # Toolbar icon
    ├── icon-48.png        # Medium icon
    └── icon-128.png       # Large icon
```

## How to Test

1. After installation, visit any login page (Gmail, Facebook, etc.)
2. Look for "Forgot password?" or similar links
3. They should have a 🚫 symbol next to them
4. Clicking them will show the warning message instead of proceeding

## Updating the Extension

After making changes to the code:

1. Go to `chrome://extensions/`
2. Find "Password Reset Blocker"
3. Click the refresh icon (🔄)
4. Reload any open tabs to apply changes

## Troubleshooting

**Extension not working?**
- Make sure Developer mode is enabled
- Try refreshing the extension
- Reload the webpage
- Check Chrome console for errors (F12)

**Not blocking certain links?**
- The pattern might not be in the detection list
- Add new patterns to `passwordResetPatterns` in `src/content.js`
- Refresh the extension after changes

**Visual indicators not showing?**
- Some websites may have conflicting CSS
- Check if the website has strict Content Security Policy

## Privacy

This extension:
- Does NOT collect or transmit any data
- Stores attempt history locally only
- Works entirely offline
- Has no external dependencies

## Contributing

Feel free to submit issues or pull requests if you'd like to:
- Add more detection patterns
- Improve the warning message
- Enhance visual indicators
- Fix bugs

## License

MIT License - Feel free to modify and distribute as needed.

## Support

If you encounter any issues or have suggestions, please [open an issue](https://github.com/Dithilli/password-reset-blocker/issues) on GitHub.

---

**Note**: This extension is designed as a gentle deterrent for accidental clicks. It's not intended as a security measure and can be easily bypassed by someone with technical knowledge.