import { DataTypes, Model, } from "sequelize";
import sequelize from "../config/config.js";
export var UserRole;
(function (UserRole) {
    UserRole["SUPERADMIN"] = "superadmin";
    UserRole["ADMIN"] = "admin";
    UserRole["USER"] = "user";
})(UserRole || (UserRole = {}));
export class Auth extends Model {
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
    timestamps: true,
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
//# sourceMappingURL=auth-madel.js.map