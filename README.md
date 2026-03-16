# AdVision Media - Next.js 15 App

This project is optimized for deployment on Firebase App Hosting.

## GitHub Deployment Instructions

Since direct Git execution is handled by the user, please follow these steps to resolve the rollout failure:

1.  **Initialize Git**: 
    Open your terminal in this project root and run:
    ```bash
    git init
    git add .
    git commit -m "Initial commit: Ready for App Hosting rollout"
    ```

2.  **Create GitHub Repository**: 
    Create a new empty repository named `advision-media-app` under your GitHub account (`haarvo365`).

3.  **Push Code**:
    ```bash
    git remote add origin https://github.com/haarvo365/advision-media-app.git
    git branch -M main
    git push -u origin main
    ```

4.  **Connect to Firebase Console**:
    - Navigate to **App Hosting** in the Firebase Console.
    - Select your backend and go to the **Deployment** or **Settings** tab.
    - Connect the repository: `haarvo365/advision-media-app`.
    - Ensure the **Root Directory** is set to `/`.
    - Check that the live branch is set to `main`.
    - Trigger a fresh Rollout.

## Project Features
- **Visual CMS**: Manage Billboards, Inventory, and Coverage in real-time.
- **Next.js 15 Standalone**: High-performance rendering and SEO.
- **Firebase Integration**: Secured with custom Firestore rules and RBAC.
