import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { User } from '../../models/user.interface';
import { UserService } from '../../services/user';

/**
 * UserBioComponent displays and allows editing of user biography
 * Provides inline editing capabilities with save/cancel functionality
 */
@Component({
  selector: 'app-user-bio',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-bio.html',
  styleUrl: './user-bio.css',
})
export class UserBio implements OnInit, OnDestroy {
  user: User | null = null;
  private subscription: Subscription = new Subscription();
  
  // Editing state
  isEditing = false;
  editedBio = '';
  originalBio = '';
  isSaving = false;

  constructor(private userService: UserService) {}

  /**
   * Subscribe to user data changes on component initialization
   */
  ngOnInit(): void {
    this.subscription = this.userService.user$.subscribe(user => {
      this.user = user;
      if (user) {
        this.editedBio = user.bio;
        this.originalBio = user.bio;
      }
    });
  }

  /**
   * Clean up subscription when component is destroyed
   */
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /**
   * Start editing mode
   */
  startEditing(): void {
    if (!this.user) return;
    
    this.isEditing = true;
    this.editedBio = this.user.bio;
    this.originalBio = this.user.bio;
    
    // Focus on textarea after a short delay for better UX
    setTimeout(() => {
      const textarea = document.querySelector('.bio-textarea') as HTMLTextAreaElement;
      if (textarea) {
        textarea.focus();
        textarea.selectionStart = textarea.value.length; // Put cursor at end
      }
    }, 100);
  }

  /**
   * Save edited bio
   */
  saveBio(): void {
    if (!this.user || this.isSaving) return;
    
    this.isSaving = true;
    
    // Simulate API call delay for better UX
    setTimeout(() => {
      this.userService.updateBio(this.editedBio.trim());
      this.isEditing = false;
      this.isSaving = false;
      this.originalBio = this.editedBio.trim();
    }, 500);
  }

  /**
   * Cancel editing and revert changes
   */
  cancelEditing(): void {
    this.isEditing = false;
    this.editedBio = this.originalBio;
    this.isSaving = false;
  }

  /**
   * Handle keyboard shortcuts in textarea
   * @param event Keyboard event
   */
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.cancelEditing();
    } else if (event.key === 'Enter' && event.ctrlKey) {
      this.saveBio();
    }
  }

  /**
   * Get word count of the bio
   * @returns Number of words
   */
  getWordCount(): number {
    return this.editedBio.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  /**
   * Get character count of the bio
   * @returns Number of characters
   */
  getCharCount(): number {
    return this.editedBio.length;
  }

  /**
   * Check if bio has been modified
   * @returns True if bio has changes
   */
  hasChanges(): boolean {
    return this.editedBio.trim() !== this.originalBio.trim();
  }

  /**
   * Check if bio is valid (not empty and within limits)
   * @returns True if valid
   */
  isBioValid(): boolean {
    const trimmed = this.editedBio.trim();
    return trimmed.length > 0 && trimmed.length <= 500;
  }
}
