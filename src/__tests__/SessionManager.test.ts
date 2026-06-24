import * as SessionManager from '../utils/SessionManager';
import { MaskedDemoUser } from '../data/demoUsers';

const maskedUser: MaskedDemoUser = {
  id: 'user1',
  displayName: 'Alice Johnson',
  maskedUsername: 'a***********n',
  maskedEmail: 'a*************@example.com',
  maskedPhone: '+*-***-***-**61',
};

describe('SessionManager utility', () => {
  afterEach(() => {
    SessionManager.clearSession();
    sessionStorage.clear();
  });

  test('initSessionData returns mock session data for a user', () => {
    const sessionData = SessionManager.initSessionData(maskedUser);
    expect(sessionData).toHaveProperty('welcomeMessage');
    expect(sessionData).toHaveProperty('lastLogin');
    expect(sessionData.welcomeMessage).toContain(maskedUser.displayName);
    expect(typeof sessionData.lastLogin).toBe('string');
  });

  test('persistSession and restoreSession store and retrieve session data', () => {
    const session = {
      user: maskedUser,
      sessionData: { foo: 'bar' },
    };
    SessionManager.persistSession(session);
    const restored = SessionManager.restoreSession();
    expect(restored).not.toBeNull();
    expect(restored?.user.id).toBe(maskedUser.id);
    expect(restored?.sessionData.foo).toBe('bar');
  });

  test('clearSession removes session data from storage', () => {
    const session = {
      user: maskedUser,
      sessionData: { foo: 'bar' },
    };
    SessionManager.persistSession(session);
    SessionManager.clearSession();
    const restored = SessionManager.restoreSession();
    expect(restored).toBeNull();
  });

  test('restoreSession returns null if no session is stored', () => {
    const restored = SessionManager.restoreSession();
    expect(restored).toBeNull();
  });

  test('session isolation: switching users clears previous session', () => {
    const session1 = {
      user: maskedUser,
      sessionData: { foo: 'bar' },
    };
    const maskedUser2: MaskedDemoUser = {
      id: 'user2',
      displayName: 'Bob Smith',
      maskedUsername: 'b*******h',
      maskedEmail: 'b********@example.com',
      maskedPhone: '+*-***-***-**62',
    };
    const session2 = {
      user: maskedUser2,
      sessionData: { foo: 'baz' },
    };
    SessionManager.persistSession(session1);
    let restored = SessionManager.restoreSession();
    expect(restored?.user.id).toBe('user1');
    // Simulate user switch
    SessionManager.persistSession(session2);
    restored = SessionManager.restoreSession();
    expect(restored?.user.id).toBe('user2');
    expect(restored?.sessionData.foo).toBe('baz');
  });

  test('does not throw or expose unmasked PII on malformed session data', () => {
    // Store malformed data
    sessionStorage.setItem('demoUserSession', '{"user":{"id":"user1","username":"shouldnotbeexposed"},"sessionData":{}}');
    const restored = SessionManager.restoreSession();
    // Should return null or a session with masked fields only
    expect(restored).toBeNull();
  });
});