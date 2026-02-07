import { UserRole } from "../models/auth-madel.js";

// Ro'yxatdan o'tish uchun 
export interface RegisterDto {
    username: string;
    email: string;
    password: string;
    role?: UserRole; 
}

// Login uchun
export interface LoginDto {
    email: string;
    password: string;
}

