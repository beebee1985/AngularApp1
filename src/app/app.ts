import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserCard } from './components/user-card/user-card';
import { UserStatus } from './components/user-status/user-status';
import { UserBio } from './components/user-bio/user-bio';

/**
 * Main App component that displays the User Profile Dashboard
 * Combines UserCard, UserStatus, and UserBio components to create a cohesive profile view
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserCard, UserStatus, UserBio],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('User Profile Dashboard - AngularApp1');
  
  constructor() {
    console.log('🚀 User Profile Dashboard initialized');
  }
}
