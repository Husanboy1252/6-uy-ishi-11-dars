import { DataTypes, Model, type Optional,  } from "sequelize";
import sequelize from "../config/config.js";

// Role uchun enum
export enum UserRole {
    SUPERADMIN = "superadmin",
    ADMIN = "admin",
    USER = "user"
}

// Model atributlari interfeysi
interface AuthAttributes {
    id: number;
    username: string;
    email: string;
    password: string;
    role: UserRole;
    verifyCode?: string | null;
    isVerified: boolean;
}

// Obyekt yaratilganda id bo'lmasligi ham mumkin (Optional)
interface AuthCreationAttributes extends Optional<AuthAttributes, "id" | "role" | "isVerified" | "verifyCode"> {}

export class Auth extends Model<AuthAttributes, AuthCreationAttributes> implements AuthAttributes {
     id!: number;
     username!: string;
     email!: string;
     password!: string;
     role!: UserRole;
     verifyCode!: string | null;
     isVerified!: boolean;

}

Auth.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true 
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
     
    },
    role: {
        type: DataTypes.ENUM(...Object.values(UserRole)), 
        defaultValue: UserRole.USER,
       
    },
    verifyCode: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
    }
}, {
    sequelize, 
    tableName: "auth",
    timestamps: true ,
        defaultScope: {
        attributes: { exclude: ['password', 'verifyCode'] } 
    },
  scopes: {
    withPassword: { 
        attributes: { 
            include: ["password", "verifyCode"] 
        } 
    }
}
});


export default Auth;
