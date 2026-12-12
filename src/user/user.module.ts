import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user-entity.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config'; // ConfigService is used to get the JWT_SECRET and JWT_EXPIRATION_TIME from the environment variables

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User
    ]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: parseInt(config.getOrThrow<string>('JWT_EXPIRATION_TIME')) },
      }),
    }),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [TypeOrmModule],
})
export class UserModule { }
