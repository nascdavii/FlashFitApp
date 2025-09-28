export interface Module {
  id: string;
  title: string;
  subtitle: string;
  coverUrl: string;
  pdfEmbedUrl: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  userEmail: string | null;
}

export interface User {
  name: string;
  access: string;
  progressDays: number;
}