import type { ThemeType } from '../../domain/types';

/**
 * ThemeService - Handles theme DOM manipulation.
 * Applies themes by setting the data-theme attribute on the document root element.
 * Moves DOM side-effects out of the Zustand settings store to maintain purity.
 */
class ThemeServiceImpl {
  /**
   * Apply a theme by setting the data-theme attribute on the document root.
   * The 'default' theme sets an empty attribute (falls back to base CSS variables).
   * @param theme - The theme identifier to apply.
   */
  applyTheme(theme: ThemeType): void {
    const themeValue = theme === 'default' ? '' : theme;
    document.documentElement.setAttribute('data-theme', themeValue);
  }

  /**
   * Get the current theme from the DOM.
   * @returns The current theme type. Returns 'default' if no data-theme attribute is set.
   */
  getCurrentTheme(): ThemeType {
    const theme = document.documentElement.getAttribute('data-theme');
    return (theme || 'default') as ThemeType;
  }

  /**
   * Remove the theme attribute, resetting to default styling.
   */
  resetTheme(): void {
    document.documentElement.removeAttribute('data-theme');
  }
}

// Singleton instance
export const themeService = new ThemeServiceImpl();
