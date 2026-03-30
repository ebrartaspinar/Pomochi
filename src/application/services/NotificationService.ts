import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const TIMER_NOTIFICATION_ID = 1001;

class NotificationServiceImpl {
  private isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  async requestPermission(): Promise<boolean> {
    if (this.isNative()) {
      const result = await LocalNotifications.requestPermissions();
      return result.display === 'granted';
    }

    if (!('Notification' in window)) return false;
    if (Notification.permission === 'default') {
      const result = await Notification.requestPermission();
      return result === 'granted';
    }
    return Notification.permission === 'granted';
  }

  async scheduleTimerNotification(delaySeconds: number): Promise<void> {
    await this.cancelTimerNotification();

    const triggerTime = new Date(Date.now() + delaySeconds * 1000);

    if (this.isNative()) {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: TIMER_NOTIFICATION_ID,
            title: 'Pomochi Timer',
            body: 'Time is up! Take a break or start your next session.',
            schedule: { at: triggerTime },
            sound: 'timer_end.wav',
            smallIcon: 'ic_stat_tomato',
          },
        ],
      });
    }
  }

  async cancelTimerNotification(): Promise<void> {
    if (this.isNative()) {
      await LocalNotifications.cancel({
        notifications: [{ id: TIMER_NOTIFICATION_ID }],
      });
    }
  }

  showTimerCompleteNotification(): void {
    if (this.isNative()) {
      LocalNotifications.schedule({
        notifications: [
          {
            id: TIMER_NOTIFICATION_ID,
            title: 'Pomochi Timer',
            body: 'Time is up! Take a break or start your next session.',
            sound: 'timer_end.wav',
            smallIcon: 'ic_stat_tomato',
          },
        ],
      });
      return;
    }

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Pomochi Timer', {
        body: 'Time is up! Take a break or start your next session.',
        icon: '/tomato.png',
      });
    }
  }
}

export const notificationService = new NotificationServiceImpl();
