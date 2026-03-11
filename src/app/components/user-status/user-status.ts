import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { User } from '../../models/user.interface';
import { UserService } from '../../services/user';

/**
 * UserStatusComponent displays and manages user online/offline status
 * Provides a button to toggle between online and offline states
 */
@Component({
  selector: 'app-user-status',
  imports: [CommonModule],
  templateUrl: './user-status.html',
  styleUrl: './user-status.css',
})
export class UserStatus implements OnInit, OnDestroy {
  user: User | null = null;
  private subscription: Subscription = new Subscription();
  isToggling = false;

  constructor(private userService: UserService) {}

  /**
   * Subscribe to user data changes on component initialization
   */
  ngOnInit(): void {
    this.subscription = this.userService.user$.subscribe(user => {
      this.user = user;
    });
  }

  /**
   * Clean up subscription when component is destroyed
   */
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /**
   * Toggle user online/offline status
   */
  toggleStatus(): void {
    if (this.isToggling) return; // Prevent multiple clicks
    
    this.isToggling = true;
    this.userService.toggleOnlineStatus();
    
    // Reset toggle lock after animation
    setTimeout(() => {
      this.isToggling = false;
    }, 500);
  }

  /**
   * Get status text based on current status
   * @returns Status text string
   */
  getStatusText(): string {
    if (!this.user) return 'Unknown';
    return this.user.isOnline ? 'Online' : 'Offline';
  }

  /**
   * Get status icon based on current status
   * @returns Status icon emoji
   */
  getStatusIcon(): string {
    if (!this.user) return '❓';
    return this.user.isOnline ? '🟢' : '🔴';
  }

  /**
   * Get button text for toggle action
   * @returns Button text string
   */
  getToggleButtonText(): string {
    if (!this.user) return 'Toggle Status';
    return this.user.isOnline ? 'Go Offline' : 'Go Online';
  }

  /**
   * Get CSS class for status indicator
   * @returns CSS class name
   */
  getStatusClass(): string {
    if (!this.user) return 'unknown';
    return this.user.isOnline ? 'online' : 'offline';
  }
}
