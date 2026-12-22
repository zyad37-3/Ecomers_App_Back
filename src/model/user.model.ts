import { MongooseModule, Prop, Schema, SchemaFactory, Virtual } from "@nestjs/mongoose";
import { IUser } from "../common/interface/user.interface.js";
import { AccountStatusEnum, genderEnum, roleEnum } from "../common/enum/user.enum.js";
import { HydratedDocument } from "mongoose";



@Schema({
    timestamps: true,
    strict: true,
    strictQuery: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },

})
export class User implements IUser {
    @Prop({
        type: String,
        minlength: 2,
        maxlength: 20,
        required: true
    })
    firstName: string;
    @Prop({
        type: String,

        minlength: 2,
        maxlength: 20,
        required: true
    })

    lastName: string;

    @Virtual({
        set: function (this: IUser, value: string) {
            const [firstName, lastName] = value?.split(" ") || []
            this.firstName = firstName
            this.lastName = lastName
        },
        get: function (this: IUser) {
            return `${this.firstName} ${this.lastName}`
        }

    })
    userName?: string | undefined;
    @Prop({
        type: String,
        unique: true,
        required: true

    })
    email: string;
    @Prop({
        type: String,

        required: true

    })

    password: string;
    @Prop({ type: String })
    phone: string;

    @Prop({ type: Date })
    DOB?: Date | undefined;

    @Prop({ type: String })
    confirmEmail?: string | undefined;

    @Prop({ type: Date })
    image?: string;


    @Prop({
        type: Number,
        enum: genderEnum,
        default: genderEnum.MALE

    })
    gender: genderEnum;
    @Prop({
        type: Number,
        enum: roleEnum,
        default: roleEnum.USER

    })
    role: roleEnum;

    @Prop({
        type: Date,
        default: Date.now
    })
    changeCredentialsTime?: Date | undefined;

    @Prop({ type: Date })
    changeStatusAt?: Date;

    @Prop({
        type: Number,
        enum: AccountStatusEnum,
        default: AccountStatusEnum.ACTIVE
    })
    status: AccountStatusEnum;
}

export const userSchema = SchemaFactory.createForClass(User);
export type HUser = HydratedDocument<IUser>
// @InjectModel(User.name) وبعد كده نقدر نطلبه باستخدام  User Model هنا سجلنا الـ 
export const UserModel = MongooseModule.forFeature([{ name: User.name, schema: userSchema }])