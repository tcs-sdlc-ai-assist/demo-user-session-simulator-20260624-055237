import React from 'react';
import { useDemoUserContext } from '../context/DemoUserProvider';
import Tooltip from './Tooltip';

// Styles can be replaced with your preferred styling solution
const containerStyle: React.CSSProperties = {
  maxWidth: 420,
  margin: '60px auto',
  padding: 32,
  border: '1px solid #e0e0e0',
  borderRadius: 12,
  background: '#fff',
  boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
};

const titleStyle: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 600,
  marginBottom: 8,
};

const hintStyle: React.CSSProperties = {
  fontSize: 14,
  color: '#666',
  marginBottom: 24,
  display: 'flex',
  alignItems: 'center',
};

const userListStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
};

const userItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 0',
  borderBottom: '1px solid #f0f0f0',
};

const userInfoStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const buttonStyle: React.CSSProperties = {
  padding: '6px 18px',
  borderRadius: 6,
  border: 'none',
  background: '#1976d2',
  color: '#fff',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background 0.2s',
};

const errorStyle: React.CSSProperties = {
  color: '#d32f2f',
  background: '#fff0f0',
  border: '1px solid #f8d7da',
  borderRadius: 6,
  padding: '8px 12px',
  marginBottom: 16,
  fontSize: 14,
};

const MAX_USERS = 10;

/**
 * DemoUserSelection
 * UI component for listing and selecting demo users, displaying masked credentials, tooltips, and enforcing selection limits.
 */
const DemoUserSelection: React.FC = () => {
  const {
    demoUsers,
    selectUser,
    error,
    clearError,
    isSimulated,
  } = useDemoUserContext();

  // Handle user selection
  const handleSelect = async (userId: string) => {
    await selectUser(userId);
  };

  // If more than MAX_USERS, show only the first MAX_USERS and a message
  const usersToDisplay = demoUsers.slice(0, MAX_USERS);

  return (
    <div style={containerStyle} data-testid="demo-user-selection">
      <div style={titleStyle}>Demo User Login</div>
      <div style={hintStyle}>
        <span>
          Select a demo user to simulate authentication.
          <Tooltip
            content={
              <>
                <strong>Simulated Authentication:</strong> No real credentials are used. All data is local and for demonstration only.
              </>
            }
          >
            <span
              style={{
                marginLeft: 8,
                color: '#1976d2',
                cursor: 'pointer',
                fontWeight: 600,
                borderBottom: '1px dotted #1976d2',
              }}
              aria-label="Simulated authentication info"
              tabIndex={0}
            >
              ?
            </span>
          </Tooltip>
        </span>
      </div>
      {error && (
        <div style={errorStyle} role="alert">
          {error}
          <button
            style={{
              marginLeft: 12,
              background: 'none',
              border: 'none',
              color: '#1976d2',
              cursor: 'pointer',
              fontWeight: 500,
            }}
            onClick={clearError}
            aria-label="Clear error"
            type="button"
          >
            ×
          </button>
        </div>
      )}
      <ul style={userListStyle}>
        {usersToDisplay.map((user) => (
          <li key={user.id} style={userItemStyle}>
            <div style={userInfoStyle}>
              <span>
                <strong>{user.displayName}</strong>
              </span>
              <span style={{ fontSize: 13, color: '#888' }}>
                Username: <span data-testid={`masked-username-${user.id}`}>{user.maskedUsername}</span>
              </span>
              <span style={{ fontSize: 13, color: '#888' }}>
                Email: <span data-testid={`masked-email-${user.id}`}>{user.maskedEmail}</span>
              </span>
            </div>
            <button
              style={buttonStyle}
              onClick={() => handleSelect(user.id)}
              aria-label={`Login as ${user.displayName}`}
              data-testid={`select-user-${user.id}`}
              type="button"
            >
              Login
            </button>
          </li>
        ))}
      </ul>
      {demoUsers.length > MAX_USERS && (
        <div style={{ marginTop: 18, color: '#d32f2f', fontSize: 14 }}>
          Only the first {MAX_USERS} demo users are available for selection.
        </div>
      )}
      <div style={{ marginTop: 28, fontSize: 13, color: '#888' }}>
        <span>
          <strong>Note:</strong> All credentials are masked. No real authentication occurs.
        </span>
        <br />
        <span>
          Sessions are isolated per demo user and cleared on logout or user switch.
        </span>
      </div>
      {isSimulated && (
        <div style={{ marginTop: 12, fontSize: 12, color: '#1976d2' }}>
          <em>Simulated authentication. Local only. No data leaves your browser.</em>
        </div>
      )}
    </div>
  );
};

export default DemoUserSelection;