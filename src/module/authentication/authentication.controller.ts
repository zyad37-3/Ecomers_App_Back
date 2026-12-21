import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Query, Redirect, Res, ValidationPipe } from "@nestjs/common";
import type { Response } from "express";
import { AuthenticationService } from './authentication.Service.js';
import { CValidationPipe } from "../../common/pipe/custom.validation.pipe.js";
import { SightUpDto } from "./dto/authentication.dto.js";

@Controller("auth")
export class AuthenticationController {
    constructor(private readonly authenticationService:AuthenticationService) {

    }

    @Post("sighup")
   async signup(
        
        @Body( new ValidationPipe({
        // dismissDefaultMessages:true,
        // disableErrorMessages:true,
        // skipUndefinedProperties:true,
        // skipNullProperties:true
        // skipMissingProperties:true,
        whitelist:true
        })) body:SightUpDto,
        
    ) {
        console.log({body});
        
        const data =await this.authenticationService.signup(body)
        return { message: "Done signup" ,data }
    }


    @Get("login")
    login() {
        return { message: "Done Login" }
    }
}