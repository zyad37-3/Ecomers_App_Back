import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthenticationService {
    constructor(private readonly ConfigService :ConfigService ){

    }
    async login(body:any){
        return {body,port:this.ConfigService.get<String>("PORT")}
    }
}