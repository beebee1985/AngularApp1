import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { User } from '../../models/user.interface';
import { UserService } from '../../services/user';

/**
 * UserCardComponent displays basic user information
 * Shows name, age, profile picture, email, job title, and location
 */
@Component({
  selector: 'app-user-card',
  imports: [CommonModule],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard implements OnInit, OnDestroy {
  user: User | null = null;
  private subscription: Subscription = new Subscription();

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
   * Get display name for the user
   * @returns Formatted display name
   */
  getDisplayName(): string {
    return this.user ? this.user.name : 'Unknown User';
  }

  /**
   * Get age display text
   * @returns Formatted age text
   */
  getAgeText(): string {
    return this.user ? `${this.user.age} years old` : '';
  }
}
