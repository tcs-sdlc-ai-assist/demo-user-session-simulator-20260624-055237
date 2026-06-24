import React from 'react';
import { useDemoUserContext } from '../context/DemoUserProvider';
import Tooltip from './Tooltip';

// Styles for the profile component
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

const sectionStyle: React.CSSProperties = {
  marginBottom: 20,
};

const labelStyle: React.CSSProperties = {
  fontWeight: 500,
  color: '#555',
};

const valueStyle: React.CSSProperties = {
  color: '#222',
  marginLeft: 8,
};

const buttonStyle: React.CSSProperties = {
  padding: '6px 18px',
  borderRadius: 6,
  border: 'none',
  background: '#1976d2',
  color: '#fff',
  fontWeight: 500,
  cursor: 'pointer',
  marginTop: 12,
  transition: 'background 0.2s',
};

const infoStyle: React.CSSProperties = {
  fontSize: 13,
  color: '#888',
  marginTop: 18,
};

const sessionDataStyle: React.CSSProperties = {
  background: '#f8f8fa',
  border: '1px solid #e0e0e0',
  borderRadius: 6,
  padding: 12,
  fontSize: 13,
  color: '#444',
  marginTop: 8,
  wordBreak: 'break-all',
};

/**
 * DemoUserProfile
 * Displays the selected demo user's (masked) profile and session info.
 */
const DemoUserProfile: React.FC = () => {
  const { session, logout, isSimulated } = useDemoUserContext();

  if (!session) {
    // Should never happen due to routing guard, but for safety
    return null;
  }

  const { user, sessionData } = session;

  return (
    <div style={containerStyle} data-testid="demo-user-profile">
      <div style={titleStyle}>Demo User Profile</div>
      <div style={infoStyle}>
        <span>
          You are logged in as a <strong>simulated demo user</strong>.
          <Tooltip
            content={
              <>
                <strong>Simulated Session:</strong> No real authentication. All data is local and for demonstration only.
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
              aria-label="Simulated session info"
              tabIndex={0}
            >
              ?
            </span>
          </Tooltip>
        </span>
      </div>
      <div style={sectionStyle}>
        <div>
          <span style={labelStyle}>Display Name:</span>
          <span style={valueStyle} data-testid="profile-displayName">{user.displayName}</span>
        </div>
        <div>
          <span style={labelStyle}>Username:</span>
          <span style={valueStyle} data-testid="profile-maskedUsername">{user.maskedUsername}</span>
        </div>
        <div>
          <span style={labelStyle}>Email:</span>
          <span style={valueStyle} data-testid="profile-maskedEmail">{user.maskedEmail}</span>
        </div>
        {user.maskedPhone && (
          <div>
            <span style={labelStyle}>Phone:</span>
            <span style={valueStyle} data-testid="profile-maskedPhone">{user.maskedPhone}</span>
          </div>
        )}
      </div>
      <div style={sectionStyle}>
        <span style={labelStyle}>Session Data:</span>
        <div style={sessionDataStyle} data-testid="profile-sessionData">
          {Object.keys(sessionData).length === 0
            ? <span>No session data.</span>
            : <pre style={{ margin: 0, background: 'none', border: 'none', fontSize: 13 }}>
                {JSON.stringify(sessionData, null, 2)}
              </pre>
          }
        </div>
      </div>
      <button
        style={buttonStyle}
        onClick={logout}
        aria-label="Logout"
        data-testid="logout-btn"
        type="button"
      >
        Logout
      </button>
      <div style={infoStyle}>
        <strong>Note:</strong> All PII is masked. Logging out will clear your session and return to the demo user selection.
      </div>
      {isSimulated && (
        <div style={{ marginTop: 12, fontSize: 12, color: '#1976d2' }}>
          <em>Simulated authentication. Local only. No data leaves your browser.</em>
        </div>
      )}
    </div>
  );
};

export default DemoUserProfile;