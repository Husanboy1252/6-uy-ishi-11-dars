import { Model, type Optional } from "sequelize";
export declare enum UserRole {
    SUPERADMIN = "superadmin",
    ADMIN = "admin",
    USER = "user"
}
interface AuthAttributes {
    id: number;
    username: string;
    email: string;
    password: string;
    role: UserRole;
    verifyCode?: string | null;
    isVerified: boolean;
}
interface AuthCreationAttributes extends Optional<AuthAttributes, "id" | "role" | "isVerified" | "verifyCode"> {
}
export declare class Auth extends Model<AuthAttributes, AuthCreationAttributes> implements AuthAttributes {
    id: number;
    username: string;
    email: string;
    password: string;
    role: UserRole;
    verifyCode: string | null;
    isVerified: boolean;
}
export default Auth;
//# sourceMappingURL=auth-madel.d.ts.map