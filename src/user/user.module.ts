import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user-entity.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config'; // ConfigService is used to get the JWT_SECRET and JWT_EXPIRATION_TIME from the environment variables
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User
    ]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
          // Keep values like "1h" as a duration string. parseInt("1h") is 1, which is 1 second.
          expiresIn: config.getOrThrow<`${number}${'s' | 'm' | 'h' | 'd'}`>('JWT_EXPIRATION_TIME'),
        },
      }),
    }),
  ],
  controllers: [UserController],
  providers: [
    UserService,
    JwtAuthGuard
  ],
  exports: [TypeOrmModule],
})
export class UserModule { }
