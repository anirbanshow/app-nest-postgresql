import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateUserDto {
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsEmail()
    @IsNotEmpty()
    email?: string;

    @IsString()
    @IsOptional()
    password?: string;

    @IsNumber()
    @IsOptional()
    @Min(18)
    age?: number;
}