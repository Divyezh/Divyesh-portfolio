export const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
export const EXPO_IN = [0.7, 0, 0.84, 1] as const;

export const SNAP = { type: "spring", stiffness: 400, damping: 30 } as const;
export const GENTLE = { type: "spring", stiffness: 60, damping: 20 } as const;
export const BOUNCY = { type: "spring", stiffness: 200, damping: 18 } as const;
