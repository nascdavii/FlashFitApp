export const navigateToHash = (hash: string) => {
  window.location.hash = hash;
};

export const getCurrentRoute = (): string => {
  return window.location.hash.slice(1) || '/home';
};

export const extractModuleId = (route: string): string | null => {
  const match = route.match(/^\/viewer\/(.+)$/);
  return match ? match[1] : null;
};

export const generateProgressDays = (): number => {
  return Math.floor(Math.random() * (20 - 5 + 1)) + 5;
};