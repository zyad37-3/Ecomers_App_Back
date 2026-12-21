import mongoose from "mongoose";
import { AccountStatusEnum, genderEnum, roleEnum } from "../enum/user.enum.js"

export interface IUser {
    firstName: string;
    lastName: string;
    userName?: string;
    email: string;
    password: string;
    gender: genderEnum;
    role: roleEnum;
    phone?: string;
    DOB?: Date;
    confirmEmail?: string;
    image?: string;
    changeCredentialsTime?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    changeStatusAt?: Date;
    status: AccountStatusEnum;

}