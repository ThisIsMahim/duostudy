// src/theme/theme.ts

export const colors = {
  void: '#0D0D0D',
  surface: '#141414',
  border: '#1E1E1E',
  muted: '#555555',
  secondary: '#A3A3A3',
  cream: '#F5F0E6',
  electric: '#C8F135', // Active, online, allowed, success
  breach: '#FF3B30',   // Alerts, breach only
};

export const typography = {
  display: {
    fontFamily: 'Caveat-Bold',
    fontSize: 40,
    fontWeight: '700' as const,
  },
  timer: {
    fontFamily: 'Caveat-SemiBold',
    fontSize: 28,
    fontWeight: '600' as const,
  },
  roomCode: {
    fontFamily: 'Caveat-Bold',
    fontSize: 22,
    fontWeight: '700' as const,
  },
  heading: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    fontWeight: '400' as const,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    fontWeight: '500' as const,
    textTransform: 'uppercase' as const,
  },
};

export const layout = {
  borderWidth: 0.5,
  borderRadius: {
    pill: 100, // Chips, buttons, tags
    card: 16,  // Cards, inputs (subtle corners 12-16px)
  },
};

export const theme = {
  colors,
  typography,
  layout,
};

export default theme;
