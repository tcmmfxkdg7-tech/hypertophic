# Hypertrophy V2 — Simple Mac to iPhone Setup

## What this is
This project is a React app prepared to be wrapped for iPhone with Capacitor.

## What you need
- A Mac
- Xcode installed from the Mac App Store
- Node.js installed
- Your iPhone
- A USB cable

## Step 1: Put the project on your Mac
1. Download and unzip this project.
2. Move the unzipped folder somewhere easy to find, like your Desktop.

## Step 2: Open Terminal
1. Open **Terminal** on your Mac.
2. Type `cd ` and drag the project folder into the Terminal window.
3. Press **Return**.

Example:
```bash
cd ~/Desktop/hypertrophy-v2-react-capacitor
```

## Step 3: Install the project
Run these commands one at a time:

```bash
npm install
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

If `npx cap add ios` says iOS already exists, skip it and keep going.

## Step 4: In Xcode
1. Wait for Xcode to open.
2. On the left, click the project named **App**.
3. Click the **App** target.
4. Open **Signing & Capabilities**.
5. Check **Automatically manage signing**.
6. Choose your Apple account under **Team**.
7. If needed, change the bundle identifier to something unique, like:
   `com.franciscoruiz.hypertrophyv2`

## Step 5: Connect your iPhone
1. Plug your iPhone into your Mac.
2. Unlock your iPhone.
3. Tap **Trust This Computer** if your phone asks.
4. In Xcode, choose your iPhone near the top center where the device list is.

## Step 6: Run the app on your iPhone
1. Press the **Play** button in Xcode.
2. Wait for the app to build and install.

The first time, your iPhone may block it.

On your iPhone, go to:
**Settings > General > VPN & Device Management**

Then trust your developer profile if prompted.

## Step 7: Update the app later
Every time you change the code:

```bash
npm run build
npx cap sync ios
```

Then open Xcode again and press **Play**.

## Helpful notes
- Your workout data saves locally on the device using `localStorage`.
- This is not a full Swift native app; it is a React app packaged for iPhone.
- If you want App Store release later, you will need an Apple Developer Program membership.
