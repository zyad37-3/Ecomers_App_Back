import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller.js";
import { AuthenticationService } from "./authentication.Service.js";


@Module({
    controllers:[AuthenticationController],
    providers:[AuthenticationService],
    exports:[AuthenticationService]
})
export class AuthenticationModule{}