// import { ENV } from "./src/config/env.js";
import dotenv from 'dotenv'

dotenv.config({quiet: true})

export default {
    schema: "./src/db/schema.js",
    out: "./src/db/migrations",
    dialect: "postgresql",
    dbCredentials: { url: process.env.DATABASE_URL }
}