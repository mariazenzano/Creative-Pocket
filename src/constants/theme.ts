export const theme = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    max1: 30,
    max2: 40,
    full: 999,
  },
  sizes: {
    // Área táctil mínima recomendada (48 dp) para botones y controles
    touchTarget: 48,
    iconTiny: 12,
    iconSmall: 24,
    iconMedium: 28,
    iconLarge: 56,
    avatarSmall: 40,
    avatar: 48,
    rankMarker: 24,
    listRow: 64,
    rankingHeader: 112,
    podium: 226,
    podiumColumn: 112,
    podiumFirst: 136,
    podiumSecond: 112,
    podiumThird: 98,
  },
  text: {
    display: 32,
    title: 24,
    subtitle: 20,
    heading: 16,
    body: 14,
    // Ningún texto debe medir menos de 12 para que siga siendo legible
    small: 12,
    caption: 12,
    mini: 12,
  },
};

// Calcula el hitSlop necesario para que un control pequeño alcance el área
// táctil mínima sin cambiar su tamaño visual.
export function touchSlop(width: number, height: number = width) {
  const horizontal = Math.max(0, Math.ceil((theme.sizes.touchTarget - width) / 2));
  const vertical = Math.max(0, Math.ceil((theme.sizes.touchTarget - height) / 2));

  return {
    top: vertical,
    bottom: vertical,
    left: horizontal,
    right: horizontal,
  };
}
