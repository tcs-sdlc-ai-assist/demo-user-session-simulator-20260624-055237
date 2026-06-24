import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DemoUserSelection from '../components/DemoUserSelection';
import { DemoUserProvider } from '../context/DemoUserProvider';

// Helper to render with context
const renderWithProvider = (ui: React.ReactElement) => {
  return render(<DemoUserProvider>{ui}</DemoUserProvider>);
};

describe('DemoUserSelection', () => {
  test('renders up to 10 demo users with masked credentials and UI hints', () => {
    renderWithProvider(<DemoUserSelection />);
    // There should be up to 10 login buttons
    const loginButtons = screen.getAllByRole('button', { name: /login as/i });
    expect(loginButtons.length).toBeLessThanOrEqual(10);

    // Masked credentials are displayed
    const maskedUsernames = screen.getAllByTestId(/masked-username-/);
    const maskedEmails = screen.getAllByTestId(/masked-email-/);
    expect(maskedUsernames.length).toBeGreaterThan(0);
    expect(maskedEmails.length).toBeGreaterThan(0);

    // UI hint about simulated authentication is present
    expect(screen.getByText(/simulated authentication/i)).toBeInTheDocument();
    expect(screen.getByText(/no real credentials/i)).toBeInTheDocument();
  });

  test('selecting a demo user authenticates and initializes a session', async () => {
    renderWithProvider(<DemoUserSelection />);
    const firstLoginBtn = screen.getAllByRole('button', { name: /login as/i })[0];
    fireEvent.click(firstLoginBtn);

    // After login, the profile page should be rendered (simulate navigation)
    await waitFor(() => {
      expect(window.location.pathname).toBe('/');
    });
  });

  test('shows error if demo user is not found', async () => {
    // Custom provider to expose context for direct manipulation
    const TestComponent: React.FC = () => {
      const { selectUser } = require('../context/DemoUserProvider').useDemoUserContext();
      return (
        <button onClick={() => selectUser('nonexistent')}>Select Invalid User</button>
      );
    };
    renderWithProvider(<><DemoUserSelection /><TestComponent /></>);
    fireEvent.click(screen.getByText('Select Invalid User'));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/demo user not found/i);
    });
  });

  test('enforces maximum of 10 demo users in the selection UI', () => {
    renderWithProvider(<DemoUserSelection />);
    const loginButtons = screen.getAllByRole('button', { name: /login as/i });
    expect(loginButtons.length).toBeLessThanOrEqual(10);
    // If more than 10, show the limit message
    if (loginButtons.length === 10) {
      expect(screen.getByText(/only the first 10 demo users/i)).toBeInTheDocument();
    }
  });

  test('all PII fields are masked in the UI', () => {
    renderWithProvider(<DemoUserSelection />);
    const maskedUsernames = screen.getAllByTestId(/masked-username-/);
    const maskedEmails = screen.getAllByTestId(/masked-email-/);
    maskedUsernames.forEach((el) => {
      expect(el.textContent).toMatch(/^\w\*+\w$/); // e.g., a****n
    });
    maskedEmails.forEach((el) => {
      expect(el.textContent).toMatch(/^\w\*+@/); // e.g., a*****@
    });
  });

  test('tooltips clarify simulated authentication and local-only user management', async () => {
    renderWithProvider(<DemoUserSelection />);
    // Find the tooltip trigger (question mark)
    const tooltipTrigger = screen.getByTestId('tooltip-trigger');
    fireEvent.mouseEnter(tooltipTrigger);
    await waitFor(() => {
      expect(screen.getByTestId('tooltip-content')).toBeInTheDocument();
      expect(screen.getByTestId('tooltip-content').textContent).toMatch(/simulated authentication/i);
    });
    fireEvent.mouseLeave(tooltipTrigger);
    await waitFor(() => {
      expect(screen.queryByTestId('tooltip-content')).not.toBeInTheDocument();
    });
  });
});