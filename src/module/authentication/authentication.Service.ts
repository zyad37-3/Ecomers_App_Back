import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { IUser } from "../../common/interface/user.interface.js";
import { LoginDto, SightUpDto } from "./dto/authentication.dto.js";
import { UserRepository } from "../../common/repository/user.repository.js";

@Injectable()
export class AuthenticationService {
    constructor(
       private readonly userRepository:UserRepository
    ) {

    }
    async signup({ email, password, userName, phone }: SightUpDto):Promise<IUser> {
        const exist = await this.userRepository.findOne({filter:{email}  })
        if (exist){
            throw new ConflictException("Email Exist")
        }
        const user =await this.userRepository.createOne({data:{email, password, userName, phone }})
        return user.toJSON()
    }
    async login({ email, password, FCM }: LoginDto, issuer?: string): Promise<IUser> {
        const user = await this.userRepository.findOne({ filter: { email, confirmEmail: { $exists: true } } })

        if (!user) {
            throw new NotFoundException('user is not found')
        }
        return user
        /*
       // عدد محاولات ادخال كلمة السر
        const existTtl = await this.cashService.ttl({ key: userEmailTrialsKey({ email, subject: EmailSubjectEnum.FORGOT_PASSWORD }) })
        if (existTtl > 0) {
            throw new ToManyRequestException(`Try again after ${existTtl} seconds`)
        }
        const match = await compare(password, user.password)

        if (!match) {

            const currentTrials = await this.cashService.incrBy({ key: userEmailTrialsKey({ email, subject: EmailSubjectEnum.FORGOT_PASSWORD }) })

            if (currentTrials >= 5) {
                await this.cashService.expire({ key: userEmailTrialsKey({ email, subject: EmailSubjectEnum.FORGOT_PASSWORD }), ttl: 120 })
                throw new ToManyRequestException("Too many failed attempts. Try again after 2 minutes.");
            }
            throw new NotFoundException('user is not found')

        }
        await this.notificationService.sendNotifications({
            tokens: await this.notificationService.getFCMs({ userId: user._id }),
            notification:{
                title:"login session",
                body:"new login"
            }
        })
        if (FCM) {
            await this.notificationService.addFCM({ userId: user._id, FCM })
        }
        user.phone = await decrypt(user.phone as string)
        await this.cashService.del({ key: userEmailTrialsKey({ email, subject: EmailSubjectEnum.FORGOT_PASSWORD }) })
        return await this.tokenService.createLoginCredentials({ user, issuer })

        
        */
    }
}