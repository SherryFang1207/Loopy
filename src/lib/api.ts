// lib/api.ts
//
// PURPOSE: One place for talking to the outside world (servers, APIs, storage).
// Keeping fetch calls here means your screens just call `getUsers()` and don't
// care about URLs or headers.
//
// Usage (inside an async function or a useEffect):
//   import { getUsers } from '@/lib/api';
//   const users = await getUsers();

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// `async` functions let you `await` network calls. They always return a Promise.
export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error('Failed to load users');
  }

  return response.json();
}

export async function getUser(id) {
  const response = await fetch(`${BASE_URL}/users/${id}`);

  if (!response.ok) {
    throw new Error('Failed to load user');
  }

  return response.json();
}
