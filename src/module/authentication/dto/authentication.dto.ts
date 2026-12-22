import { Min, IsEmail, Max, IsStrongPassword, IsOptional, Length, IsNotEmpty, ValidateIf, Allow } from 'class-validator';
import { IsMatch } from '../../../common/decorator/match.decorator.js';




export class LoginDto {
    @IsEmail()
    email: string;

    @IsStrongPassword({ minUppercase: 2 })
    @IsNotEmpty({ message: "you should write" })
    password: string;
    @Allow()
    FCM: string
}

export class SightUpDto extends LoginDto {
    @Length(5, 53, { message: "the later than 5 and 53" })
    @IsNotEmpty()
    userName: string;



    //مش موجود  password وال confirmPassword عشان ميطبعش ارور لل
    @ValidateIf((value) => {
        return value.password
    })
    @IsMatch("password")
    confirmPassword: string;

    phone: string;


}


