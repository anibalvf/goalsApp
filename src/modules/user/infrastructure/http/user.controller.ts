import { Controller, Post, Body, HttpStatus, HttpCode, Get } from '@nestjs/common';
import { RegisterUserDto } from './dtos/register-user.dto';
import { LoginUserDto } from './dtos/login-user.dto';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case';
import { AuthenticateUserUseCase } from '../../application/use-cases/authenticate-user.use-case';

@Controller('auth')
export class UserController {
  constructor(
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly authenticateUserUseCase: AuthenticateUserUseCase
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() registerUserDto: RegisterUserDto) {
    return await this.registerUserUseCase.execute(registerUserDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginUserDto: LoginUserDto) {
    return await this.authenticateUserUseCase.execute(loginUserDto);
  }

  @Get('test')
  @HttpCode(HttpStatus.OK)
  test() {
    return { message: 'User module is working!' };
  }
} 