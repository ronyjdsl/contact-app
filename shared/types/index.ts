export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ContactState {
  contact: Contact | null;
  loading: boolean;
  error: string | null;
}