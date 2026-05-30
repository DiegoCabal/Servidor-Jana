import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import User from "../models/User.model";
import Report from "../models/Report.model";
import Tender from "../models/Tender.model";
import Consecutive from "../models/Consecutive.model";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL as string;
const isLocal =
  !databaseUrl ||
  databaseUrl.includes("localhost") ||
  databaseUrl.includes("127.0.0.1");

const db = new Sequelize(databaseUrl, {
  dialect: "postgres",
  ...(isLocal
    ? {}
    : {
        dialectOptions: {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
      }),
  logging: process.env.NODE_ENV !== "production",
});

// Registrar modelos explícitamente (necesario para que sync() cree las tablas)
db.addModels([User, Report, Tender, Consecutive]);

export default db;
