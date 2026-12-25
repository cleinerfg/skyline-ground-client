export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface UpdateEmailRequest {
  email: string;
}

export interface UpdatePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
