import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user-entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user-dto.js';

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(User) // Inject the User repository
        private readonly userRepository: Repository<User>, // Repository<User> is a generic type that allows us to use the User entity
    ) { }

    async createUser(user: CreateUserDto): Promise<User> {
        const newUser = this.userRepository.create(user);
        return this.userRepository.save(newUser);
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
