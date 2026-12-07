import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './post-entity.js';
import { User } from '../user/user-entity.js';
import { CreatePostDto } from './dto/create-post.dto.js';

@Injectable()
export class PostsService {

    constructor(
        @InjectRepository(Post) // Inject the Post repository
        private readonly postRepository: Repository<Post>, // Repository<Post> is a generic type that allows us to use the Post entity
        @InjectRepository(User) // Inject the User repository
        private readonly userRepository: Repository<User>, // Repository<User> is a generic type that allows us to use the User entity
    ) { }

    async createPost({ userId, ...post }: CreatePostDto): Promise<Post> {
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        const newPost = this.postRepository.create({ ...post, user });
        return this.postRepository.save(newPost);
    }

    async findAllPosts(): Promise<Post[]> {
        return this.postRepository.find({ relations: { user: true } });
    }
}
