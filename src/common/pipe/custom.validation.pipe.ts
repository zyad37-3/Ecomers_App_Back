
import { PipeTransform, Injectable, ArgumentMetadata, HttpCode, HttpException, HttpStatus } from '@nestjs/common';


@Injectable()
export class CValidationPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata) {
        console.log({ value, metadata });
        if (value.password != value.confirmPassword) {
            throw  new HttpException("invalid match ",HttpStatus.BAD_REQUEST)
        }
        const [firstName,lastName]=value.userName.split(" ")||[ ]
        value.firstName =firstName
        value.lastName =lastName
        
        return value;
    }
}
