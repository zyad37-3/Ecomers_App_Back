import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthenticationModule } from './module/authentication/authentication.module.js';
import { ProductModule } from './module/product/product.module.js';
import { ConfigModule } from "@nestjs/config"
//controller and service <==تجميع اجزاء التطبيق من 
@Module({

  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env.development', '.env.production'],
      isGlobal: true

    }),
    AuthenticationModule,
    ProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

