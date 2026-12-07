import { Body, Controller, Get, Post as HttpPost } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { Post } from './post-entity.js';
import { CreatePostDto } from './dto/create-post.dto.js';

@Controller('posts')
export class PostsController {

  constructor(
    private readonly postsService: PostsService
  ) { }

  @HttpPost()
  async createPost(@Body() post: CreatePostDto): Promise<Post> {
    return this.postsService.createPost(post);
  }

  @Get()
  async findAllPosts(): Promise<Post[]> {
    return this.postsService.findAllPosts();
  }
}
