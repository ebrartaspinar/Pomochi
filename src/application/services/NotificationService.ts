/**
 * NotificationService - Handles browser notifications.
 * Provides a clean interface for requesting permissions and sending notifications.
 * Gracefully handles browsers that do not support the Notification API.
 */
class NotificationServiceImpl {
  /**
   * Check if the browser supports the Notification API.
   * @returns true if supported.
   */
  isSupported(): boolean {
    return 'Notification' in window;
  }

  /**
   * Check if notification permission has been granted.
   * @returns true if granted.
   */
  isGranted(): boolean {
    return this.isSupported() && Notification.permission === 'granted';
  }

  /**
   * Check if permission is in default state (user has not been asked yet).
   * @returns true if default.
   */
  isDefault(): boolean {
    return this.isSupported() && Notification.permission === 'default';
  }

  /**
   * Request notification permission from the user.
   * @returns Promise resolving to true if permission is granted.
   */
  async requestPermission(): Promise<boolean> {
    if (!this.isSupported()) {
      return false;
    }

    if (this.isDefault()) {
      const result = await Notification.requestPermission();
      return result === 'granted';
    }

    return this.isGranted();
  }

  /**
   * Show a browser notification.
   * @param title - Notification title.
   * @param body - Notification body text.
   * @param icon - Optional icon URL.
   */
  showNotification(title: string, body: string, icon?: string): void {
    if (!this.isGranted()) {
      return;
    }

    new Notification(title, {
      body,
      icon,
    });
  }

  /**
   * Show the standard timer completion notification with Pomochi branding.
   */
  showTimerCompleteNotification(): void {
    this.showNotification(
      'Pomochi Timer',
      'Time is up! Take a break or start your next session.',
      '/tomato.png'
    );
  }
}

// Singleton instance
export const notificationService = new NotificationServiceImpl();
