import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.interface';

/**
 * UserService manages user data and provides communication between components
 * Uses BehaviorSubject to maintain user state and notify components of changes
 */
@Injectable({
  providedIn: 'root',
})
export class UserService {
  // Sample user data - in a real app this would come from an API
  private initialUser: User = {
    id: 1,
    name: 'John Doe',
    age: 28,
    email: 'john.doe@example.com',
    profilePicture: 'https://via.placeholder.com/150/007BFF/FFFFFF?text=JD',
    isOnline: true,
    bio: 'Software Developer with 5 years of experience in web development. Passionate about Angular, TypeScript, and creating awesome user experiences.',
    jobTitle: 'Frontend Developer',
    location: 'Toronto, Canada'
  };

  // BehaviorSubject to maintain current user state
  private userSubject = new BehaviorSubject<User>(this.initialUser);
  
  // Public observable for components to subscribe to user changes
  public user$: Observable<User> = this.userSubject.asObservable();

  constructor() { }

  /**
   * Get current user data
   * @returns Current user object
   */
  getCurrentUser(): User {
    return this.userSubject.value;
  }

  /**
   * Update user data
   * @param updatedUser Updated user object
   */
  updateUser(updatedUser: User): void {
    this.userSubject.next(updatedUser);
  }

  /**
   * Toggle user online status
   */
  toggleOnlineStatus(): void {
    const currentUser = this.userSubject.value;
    const updatedUser = { ...currentUser, isOnline: !currentUser.isOnline };
    this.userSubject.next(updatedUser);
  }

  /**
   * Update user bio
   * @param bio New bio text
   */
  updateBio(bio: string): void {
    const currentUser = this.userSubject.value;
    const updatedUser = { ...currentUser, bio };
    this.userSubject.next(updatedUser);
  }
}
