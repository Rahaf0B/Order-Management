import { SignOptions } from "jsonwebtoken";
import { ONE_HOUR, TWENTY_FOUR_HOURS } from "../constants/time.constants";
import dotenv from 'dotenv';

dotenv.config();

export const jwtConfig = {
    secret: process.env.JWT_SECRET || "",
    expiresIn: (process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]) || ONE_HOUR,
    refreshExpiresIn: (process.env.REFRESH_TOKEN_EXPIRES_IN as SignOptions["expiresIn"]) || TWENTY_FOUR_HOURS
  };