/**
 * NotificationService - Handles browser notifications
 * Extracts notification logic from useTimer hook
 */
class NotificationServiceImpl {
  /**
   * Check if notifications are supported
   */
  isSupported(): boolean {
    return 'Notification' in window;
  }

  /**
   * Check if notifications are granted
   */
  isGranted(): boolean {
    return this.isSupported() && Notification.permission === 'granted';
  }

  /**
   * Check if permission is still default (not asked)
   */
  isDefault(): boolean {
    return this.isSupported() && Notification.permission === 'default';
  }

  /**
   * Request notification permission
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
   * Show a notification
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
   * Show timer completion notification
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
