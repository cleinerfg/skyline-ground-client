export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface UpdateEmailRequest {
  email: string;
}
