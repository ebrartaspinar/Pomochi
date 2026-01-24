import type { ThemeType } from '../../domain/types';

/**
 * ThemeService - Handles theme DOM manipulation
 * Moves DOM side-effects out of the settings store
 */
class ThemeServiceImpl {
  /**
   * Apply a theme by setting the data-theme attribute on document root
   */
  applyTheme(theme: ThemeType): void {
    const themeValue = theme === 'default' ? '' : theme;
    document.documentElement.setAttribute('data-theme', themeValue);
  }

  /**
   * Get the current theme from DOM
   */
  getCurrentTheme(): ThemeType {
    const theme = document.documentElement.getAttribute('data-theme');
    return (theme || 'default') as ThemeType;
  }

  /**
   * Remove theme attribute (reset to default)
   */
  resetTheme(): void {
    document.documentElement.removeAttribute('data-theme');
  }
}

// Singleton instance
export const themeService = new ThemeServiceImpl();
