import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user-entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user-dto.js';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user-dto.js';
import { JwtService } from '@nestjs/jwt';

export interface UserResponse {
    sub: number;
    email: string;
    name: string;
    age: number;
}

export interface LoginResponse {
    message: string;
    token: string;
    user: UserResponse;
}

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(User) // Inject the User repository
        private readonly userRepository: Repository<User>, // Repository<User> is a generic type that allows us to use the User entity
        private readonly jwtService: JwtService // JwtService is used to sign the JWT token
    ) { }

    async createUser(user: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findOne({ where: { email: user.email } });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const hashedPassword = await bcrypt.hash(user.password, 10);

        const newUser = this.userRepository.create({
            ...user,
            password: hashedPassword
        });
        return this.userRepository.save(newUser);
    }

    async loginUser(user: LoginUserDto): Promise<LoginResponse> {
        const existingUser = await this.userRepository.createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', {
                email: user.email
            })
            .getOne();

        if (!existingUser) {
            throw new NotFoundException('User not found');
        }

        const isPasswordValid = await bcrypt.compare(user.password, existingUser.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid password');
        }

        const payload = { id: existingUser.id, email: existingUser.email };
        const token = await this.jwtService.signAsync(payload);

        return {
            message: 'Login successful',
            token: token,
            user: {
                sub: existingUser.id,
                email: existingUser.email,
                name: existingUser.name,
                age: existingUser.age
            }
        };
    }

    async updateUser(id: number, user: UpdateUserDto): Promise<User> {
        await this.userRepository.update(id, user);
        return this.userRepository.findOneByOrFail({ id });
    }

    async findAllUsers(): Promise<User[]> {
        return this.userRepository.find({ relations: { posts: true } });
    }

    async findUserById(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id }, relations: { posts: true } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async deleteUser(id: number): Promise<void> {
        const user = await this.findUserById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        await this.userRepository.remove(user);
    }

}
