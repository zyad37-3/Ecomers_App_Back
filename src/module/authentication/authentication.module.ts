import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller.js";
import { AuthenticationService } from "./authentication.Service.js";
import { UserModel } from "../../model/user.model.js";


@Module({
    imports:[UserModel],
    controllers:[AuthenticationController],
    providers:[AuthenticationService],
    exports:[AuthenticationService]
})
export class AuthenticationModule{}