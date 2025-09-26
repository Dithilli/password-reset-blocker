# Password Reset Blocker - Chrome Extension

## What does this do?

Have you ever accidentally clicked on "Forgot Password?" when you meant to sign in? This Chrome extension helps prevent those frustrating moments by showing you a warning message before you accidentally reset your password.

**In simple terms:** This extension adds a safety check that pops up when you click on password reset links, giving you a chance to think "Wait, did I really want to reset my password?"

## What you'll get:

- **Automatic Protection**: Works on all websites without you having to do anything
- **Warning Messages**: Shows a friendly "Are you sure?" type message when you click reset links
- **Visual Reminders**: Adds a small 🚫 symbol next to password reset links so you can see them
- **Activity Log**: Keeps track of when you've clicked reset links (stored only on your computer)
- **Emergency Override**: If you really do need to reset your password, you can still do it

## How to Install (Easy Method - No Technical Skills Needed)

### Step 1: Download the Extension Files

**Option A: Download as ZIP (Easiest)**
1. Click the green "Code" button on this page
2. Click "Download ZIP"
3. Find the downloaded file (usually in your Downloads folder)
4. Right-click the ZIP file and choose "Extract All" (Windows) or double-click it (Mac)
5. Remember where you extracted the folder - you'll need it in the next steps

**Option B: If you're familiar with Git**
```bash
git clone https://github.com/Dithilli/password-reset-blocker.git
```

### Step 2: Add the Extension to Chrome

1. **Open Chrome Extensions**
   - Open Google Chrome
   - Type `chrome://extensions/` in the address bar and press Enter
   - **Alternative:** Click the three dots menu (⋮) → More tools → Extensions

2. **Turn on Developer Mode**
   - Look for a toggle switch labeled "Developer mode" in the top-right corner
   - Click it to turn it ON (it should turn blue/green)

3. **Add the Extension**
   - Click the "Load unpacked" button (this appears after you turn on Developer mode)
   - Browse to find the folder you extracted in Step 1
   - Select the `password-reset-blocker` folder and click "Select Folder" (Windows) or "Open" (Mac)

4. **Check if it Worked**
   - You should see a new extension appear in your list called "Password Reset Blocker"
   - You might see a small icon appear in your Chrome toolbar
   - The extension is now protecting you on all websites!

## How to Use It

### What Happens After You Install

The extension works automatically! You don't need to do anything special. Here's what it does:

1. **Watches for Password Reset Links**: The extension looks for links and buttons that say things like "Forgot Password?" or "Reset Password"
2. **Adds Warning Symbols**: You'll see a small 🚫 symbol next to these links
3. **Shows Warning Messages**: When you click on these links, instead of immediately going to the password reset page, you'll see a message asking "Are you sure you want to reset your password?"
4. **Keeps a Log**: The extension remembers when you've clicked these links (this information stays on your computer only)

### What Links Does It Block?

The extension looks for common phrases like:
- "Forgot password"
- "Reset password"
- "Can't sign in"
- "Trouble logging in"
- "Recover password"
- "Lost password"
- "Unlock account"
- And many other similar phrases

### Checking Your Activity

To see how the extension is working:
1. Look for the extension icon in your Chrome toolbar (it might be hidden under the puzzle piece icon)
2. Click on it to see:
   - Whether the extension is working
   - A list of recent times you've clicked password reset links
   - A button to clear this history if you want

### What If You Really DO Want to Reset Your Password?

Sometimes you actually do need to reset your password! When that happens:

**On Windows or Chromebook:** Hold down `Ctrl + Shift` while clicking the reset link
**On Mac:** Hold down `Cmd + Shift` while clicking the reset link

This will bypass the warning and let you reset your password normally. Only use this when you're absolutely sure you want to reset your password.

## How to Test That It's Working

Want to make sure the extension is protecting you? Here's how to test it:

1. **Visit a Login Page**: Go to any website where you have an account (like Gmail, Facebook, Amazon, etc.)
2. **Look for Password Reset Links**: Find links that say "Forgot password?" or "Can't sign in?"
3. **Check for the Symbol**: You should see a small 🚫 symbol next to these links
4. **Try Clicking**: Click on one of these links - instead of going directly to the password reset page, you should see a warning message asking if you're sure

**Good websites to test on:**
- Gmail.com (look for "Forgot email?" or "Forgot password?")
- Facebook.com (look for "Forgotten password?")
- Amazon.com (look for "Forgot your password?")

## If Something's Not Working Right

### The Extension Isn't Working At All
**Try these steps in order:**

1. **Check if it's installed**: Go to `chrome://extensions/` and make sure you see "Password Reset Blocker" in the list
2. **Make sure it's turned on**: Look for a toggle switch next to the extension name and make sure it's ON (blue/green)
3. **Make sure Developer mode is still on**: Look for "Developer mode" in the top-right and make sure it's still turned on
4. **Refresh the extension**: Find the circular arrow (🔄) button next to the extension and click it
5. **Close and reopen your web browser**: Sometimes Chrome needs a restart
6. **Reload the website**: Press F5 or Ctrl+R (Cmd+R on Mac) to reload the page you're testing on

### The Extension Isn't Blocking Some Password Reset Links
This might happen on some websites. The extension looks for specific phrases, and some websites might use different wording. This is normal and doesn't mean anything is broken.

### I Don't See the 🚫 Symbol
Some websites have complex designs that might hide the symbol. The extension might still be working even if you can't see the symbol - try clicking on a password reset link to see if you get the warning message.

### I Want to Remove the Extension
1. Go to `chrome://extensions/`
2. Find "Password Reset Blocker"
3. Click "Remove"
4. Confirm that you want to remove it

## Updating the Extension

If the creator releases a new version:

1. Download the new version (same way you downloaded it the first time)
2. Go to `chrome://extensions/`
3. Remove the old version (click "Remove")
4. Install the new version (follow the installation steps again)

## Your Privacy and Data

**Good news!** This extension is completely private:

- **No data collection**: The extension doesn't send any information about your browsing to anyone
- **No internet required**: It works completely on your computer, even if you're offline
- **Local storage only**: The list of times you've clicked password reset links is stored only on your computer
- **No tracking**: There are no cookies, analytics, or tracking of any kind

## Questions or Problems?

If you run into issues or have suggestions:

1. **Check the troubleshooting section above** - most common problems have simple solutions
2. **Ask for help**: You can report problems or ask questions at [github.com/Dithilli/password-reset-blocker/issues](https://github.com/Dithilli/password-reset-blocker/issues)
3. **Don't worry about "GitHub"** - you don't need to be technical to ask a question there. Just click "New issue" and describe what's happening

## For Developers

If you know how to code and want to help improve this extension:
- The source code is available in the `src/` folder
- You can add more detection patterns, improve the warning message, or fix bugs
- Submit pull requests or issues on GitHub

---

## Important Note

This extension is designed as a friendly helper to prevent accidental clicks. It's **not a security tool** - if someone really wants to reset a password, they can still do it. Think of it like a "Are you sure?" confirmation dialog that helps prevent mistakes.