import { UserRole } from "../models/auth-madel.js";
export interface RegisterDto {
    username: string;
    email: string;
    password: string;
    role?: UserRole;
}
export interface LoginDto {
    email: string;
    password: string;
}
//# sourceMappingURL=auth.dto.d.ts.map