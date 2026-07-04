export interface Report {
  id: number;
  subject: string;
  sent: number;
  failed: number;
  date: string;
}

export interface SMTPConfig {
  id: number;
  name: string;
  host: string;
  port: number;
  email: string;
}