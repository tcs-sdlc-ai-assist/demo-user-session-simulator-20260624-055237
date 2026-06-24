# Demo User Session Simulator

A feature module for an exception management dashboard that enables demo users to select and switch between up to 10 pre-provisioned demo users, simulating session workflows with masked credentials and clear UI hints about simulated authentication.

---

## Features

- **Demo User Selection:** Choose from up to 10 pre-provisioned demo users on the login screen.
- **Masked Credentials:** All PII (username, email, phone) is masked in the UI and logs.
- **Simulated Authentication:** All authentication and session management is local and simulated only.
- **Session Isolation:** Each demo user session is isolated and cleared on logout or user switch.
- **UI Hints & Tooltips:** Clear messaging and tooltips clarify the simulated, local-only nature of the demo.
- **Selection Limit:** UI enforces a maximum of 10 demo users, with clear messaging if the limit is reached.
- **Comprehensive Testing:** Unit and integration tests cover selection, session switching, and edge cases.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd demo-user-session-simulator
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Start the development server:**
   ```bash
   yarn dev
   # or
   npm run dev
   ```

4. **Open your browser:**
   - Visit [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

---

## Usage

- On the login screen, select a demo user to simulate authentication.
- All credentials are masked and no real authentication occurs.
- Tooltips and UI hints clarify the simulated, local-only nature of the demo.
- Logging out or switching users clears the session and returns to the selection screen.
- Only the first 10 demo users are available for selection.

---

## Project Structure

```
src/
  App.tsx                         # Main application entry point
  context/
    DemoUserProvider.tsx          # Context provider for demo user state/session
  components/
    DemoUserSelection.tsx         # Demo user selection UI
    DemoUserProfile.tsx           # Selected user's (masked) profile/session info
    Tooltip.tsx                   # Reusable tooltip component
  utils/
    SessionManager.ts             # Session initialization, clearing, isolation
    PIIMasker.ts                  # Utility for masking PII fields
  data/
    demoUsers.ts                  # Pre-provisioned demo user data
  __tests__/
    DemoUserSelection.test.tsx    # Unit/integration tests for selection UI/logic
    SessionManager.test.ts        # Session management/isolation tests
README.md                         # Project documentation
```

---

## Security & Privacy

- **No real authentication:** All user management is simulated and local only.
- **No unmasked PII:** All PII is masked in the UI and logs. No unmasked PII is ever exposed.
- **Session isolation:** Session data is isolated per browser session and cleared on logout or user switch.
- **No backend:** All data is stored in-memory or in the browser (sessionStorage/localStorage).

---

## Testing

- **Run all tests:**
  ```bash
  yarn test
  # or
  npm test
  ```

- **Test coverage:** Unit and integration tests cover demo user selection, session switching, session isolation, and edge cases.

---

## Code Quality

- **Linting:** Uses ESLint and Prettier for code quality and formatting.
- **Type Safety:** 100% TypeScript coverage.
- **Security:** No unmasked PII in UI or logs. All authentication is simulated and local.

---

## Contributing

Contributions are welcome! Please open issues or pull requests for bug fixes, improvements, or new features.

---

## License

MIT License

---

## Acknowledgements

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Jest](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)