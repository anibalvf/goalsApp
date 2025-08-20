import { Injectable, Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';
import { Email } from '../../../../shared/domain/value-objects/email.value-object';
import { USER_REPOSITORY } from '../../../../shared/constants/injection-tokens';

export interface RegisterUserRequest {
  username: string;
  email: string;
  password: string;
}

export interface RegisterUserResponse {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
}

@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository
  ) {}

  async execute(request: RegisterUserRequest): Promise<RegisterUserResponse> {
    const email = new Email(request.email);
    
    // Check if user already exists
    const existingUserByEmail = await this.userRepository.findByEmail(email);
    if (existingUserByEmail) {
      throw new Error('User with this email already exists');
    }

    const existingUserByUsername = await this.userRepository.findByUsername(request.username);
    if (existingUserByUsername) {
      throw new Error('User with this username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(request.password, 10);

    // Create user
    const user = new User({
      username: request.username,
      email,
      password: hashedPassword
    });

    // Save user
    const savedUser = await this.userRepository.save(user);

    return {
      id: savedUser.id.value,
      username: savedUser.username,
      email: savedUser.email.value,
      createdAt: savedUser.createdAt
    };
  }
} 