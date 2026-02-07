import { DataTypes, Model, type Optional,  } from "sequelize";
import sequelize from "../config/config.js";

export class Category extends Model {
     id!: number;
     title!: string;
     img_url!: string
   
}

Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    img_url: {
        type: DataTypes.STRING,
        allowNull: true,
    }
}, {
    sequelize, 
    tableName: "catigory",
    timestamps: true ,
});


export default Category;
