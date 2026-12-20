import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Query, Redirect, Res } from "@nestjs/common";
import type { Response } from "express";
import { AuthenticationService } from './authentication.Service.js';

@Controller("auth")
export class AuthenticationController {
    constructor(private readonly authenticationService:AuthenticationService) {

    }

    @Post("sighup")
   async signup(
        @Body("age",ParseIntPipe) age:number ,
        @Body() body:any,
        
    ) {
        const data =await this.authenticationService.login(body)
        return { message: "Done Login" ,age }
    }
    @Get("login")
    login() {
        return { message: "Done Login" }
    }
}