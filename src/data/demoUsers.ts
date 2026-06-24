/**
 * Demo user data types and pre-provisioned users.
 * All PII fields must be masked before use in UI or logs.
 */

export interface DemoUser {
  id: string;
  displayName: string;
  username: string;
  email: string;
  phone?: string;
  // Add more fields as needed, but all PII must be masked before use
}

export interface MaskedDemoUser {
  id: string;
  displayName: string;
  maskedUsername: string;
  maskedEmail: string;
  maskedPhone?: string;
  // Optionally include other non-PII fields
}

// Pre-provisioned demo users (up to 10)
const demoUsers: DemoUser[] = [
  {
    id: 'user1',
    displayName: 'Alice Johnson',
    username: 'alice.johnson',
    email: 'alice.johnson@example.com',
    phone: '+1-555-123-4561',
  },
  {
    id: 'user2',
    displayName: 'Bob Smith',
    username: 'bob.smith',
    email: 'bob.smith@example.com',
    phone: '+1-555-123-4562',
  },
  {
    id: 'user3',
    displayName: 'Carol Lee',
    username: 'carol.lee',
    email: 'carol.lee@example.com',
    phone: '+1-555-123-4563',
  },
  {
    id: 'user4',
    displayName: 'David Kim',
    username: 'david.kim',
    email: 'david.kim@example.com',
    phone: '+1-555-123-4564',
  },
  {
    id: 'user5',
    displayName: 'Eva Green',
    username: 'eva.green',
    email: 'eva.green@example.com',
    phone: '+1-555-123-4565',
  },
  {
    id: 'user6',
    displayName: 'Frank Moore',
    username: 'frank.moore',
    email: 'frank.moore@example.com',
    phone: '+1-555-123-4566',
  },
  {
    id: 'user7',
    displayName: 'Grace Hall',
    username: 'grace.hall',
    email: 'grace.hall@example.com',
    phone: '+1-555-123-4567',
  },
  {
    id: 'user8',
    displayName: 'Henry Young',
    username: 'henry.young',
    email: 'henry.young@example.com',
    phone: '+1-555-123-4568',
  },
  {
    id: 'user9',
    displayName: 'Ivy King',
    username: 'ivy.king',
    email: 'ivy.king@example.com',
    phone: '+1-555-123-4569',
  },
  {
    id: 'user10',
    displayName: 'Jackie Brown',
    username: 'jackie.brown',
    email: 'jackie.brown@example.com',
    phone: '+1-555-123-4570',
  },
];

export default demoUsers;