import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller.js";
import { AuthenticationService } from "./authentication.Service.js";
import { UserModel } from "../../model/user.model.js";
import { UserRepository } from "../../common/repository/user.repository.js";


@Module({
    // أخرى Modules أستورد 
    imports: [UserModel],
    controllers: [AuthenticationController],
    providers: [AuthenticationService,UserRepository],
    exports: [AuthenticationService]
})
export class AuthenticationModule { }