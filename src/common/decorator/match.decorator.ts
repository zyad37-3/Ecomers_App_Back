import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";

/*
 
 
currentValue: '12345',
ValidationArguments: {
  targetName: 'SightUpDto',
  property: 'confirmPassword',
  object: SightUpDto {
    userName: 'zyad ahmed',
    email: 'zyad.7moda27@gmail.com',
    password: 'ZyAd@123',
    confirmPassword: '12345',
    age: 18
  },
  value: '12345',
  constraints: [undefined]
}
}
 
*/


@ValidatorConstraint({ name: 'CompareConstraintName', async: false })
export class CompareConstraint implements ValidatorConstraintInterface {
    validate(currentValue: string, ValidationArguments: ValidationArguments) {

        console.log({ currentValue, ValidationArguments });

        return currentValue == (ValidationArguments.object as Record<string,any>)[ValidationArguments.constraints[0]]
    }

    defaultMessage(ValidationArguments: ValidationArguments):string {
        // here you can provide default error message if validation failed
        return `${ValidationArguments.property} mis matched with ${(ValidationArguments.constraints[0])}`;
    }
}

//dynamic => @IsMatch(constraints) decorator وبستخدم 
export function IsMatch(property: string, validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'IsMatchWith',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [property],
      options: validationOptions,
      validator:CompareConstraint,
    });
  };
}
