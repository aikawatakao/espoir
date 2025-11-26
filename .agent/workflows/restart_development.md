---
description: How to restart the development environment after a PC restart
---

Follow these steps to resume your work:

1.  **Open Terminal** (PowerShell or Command Prompt).

2.  **Navigate to the project directory**:
    ```powershell
    cd C:\Users\aikaw\.gemini\antigravity\scratch\review-service-app
    ```

3.  **Start the development server**:
    ```powershell
    // turbo
    npm run dev
    ```
    -   Access the app at [http://localhost:3000](http://localhost:3000).

4.  **Run tests (Optional)**:
    -   To run unit tests:
        ```powershell
        npm run test
        ```
    -   To run E2E tests (requires server running):
        ```powershell
        npm run test:e2e
        ```

5.  **Database**:
    -   Since we are using SQLite (`prisma/dev.db`), your data is saved in a file and will persist after a restart. No extra steps needed.
