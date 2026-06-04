// types/index.ts
//
// PURPOSE: Shared TypeScript "types" — descriptions of what your data looks like.
// This folder is OPTIONAL while you're writing JS. You can ignore it for now and
// come back when you want editor autocomplete and safety checks.
//
// A "type" is just a shape. This says: "a User has a number id, a string name,
// and a string email". Later you could write `getUser(id): Promise<User>` and the
// editor would autocomplete `.name`, `.email`, etc.

export type User = {
  id: number;
  name: string;
  email: string;
};

// `?` means the field is optional.
export type Profile = {
  user: User;
  bio?: string;
};
