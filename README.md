# AdVision Media - Next.js 15 App

This project is optimized for deployment on Firebase App Hosting.

## GitHub Deployment Instructions

To link your project to the new repository at `Hrishi365/advision`, please run these exact commands in your terminal:

1.  **Initialize & Link**:
    ```bash
    git init
    git remote remove origin || true
    git remote add origin https://github.com/Hrishi365/advision.git
    ```

2.  **Commit & Push**:
    ```bash
    git add .
    git commit -m "Initial commit: Ready for App Hosting rollout"
    git branch -M main
    git push -u origin main
    ```

3.  **Connect to Firebase Console**:
    - Navigate to **App Hosting** in the Firebase Console.
    - Select your backend and go to the **Settings** tab.
    - Connect the repository: `Hrishi365/advision`.
    - Ensure the **Root Directory** is set to `/`.
    - Check that the live branch is set to `main`.
    - Trigger a fresh Rollout.

## Project Features
- **Visual CMS**: Manage Billboards, Inventory, and Coverage in real-time.
- **Next.js 15 Standalone**: High-performance rendering and SEO.
- **Firebase Integration**: Secured with custom Firestore rules and RBAC.
