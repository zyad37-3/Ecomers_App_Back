import { ConflictException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../../model/user.model.js";
import { IUser } from "../../common/interface/user.interface.js";
import { Model } from "mongoose";
import { SightUpDto } from "./dto/authentication.dto.js";

@Injectable()
export class AuthenticationService {
    constructor(
        @InjectModel(User.name) private readonly model: Model<IUser>
    ) {

    }
    async signup({ email, password, userName, phone }: SightUpDto):Promise<IUser> {
        const exist = await this.model.findOne({ email })
        if (exist){
            throw new ConflictException("Email Exist")
        }
        const user =await this.model.create({email, password, userName, phone })
        return user.toJSON()
    }
    async login(body: any) {
        return { body }
    }
}