/**
 * User interface that defines the structure of user data
 * Used across all components to ensure type safety
 */
export interface User {
  id: number;
  name: string;
  age: number;
  email: string;
  profilePicture: string;
  isOnline: boolean;
  bio: string;
  jobTitle?: string;
  location?: string;
}