import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './infrastructure/persistence/typeorm/user.entity';
import { UserRepositoryImpl } from './infrastructure/persistence/typeorm/user.repository.impl';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case';
import { AuthenticateUserUseCase } from './application/use-cases/authenticate-user.use-case';
import { UserController } from './infrastructure/http/user.controller';
import { USER_REPOSITORY } from '../../shared/constants/injection-tokens';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserRepositoryImpl
    },
    RegisterUserUseCase,
    AuthenticateUserUseCase
  ],
  exports: [USER_REPOSITORY]
})
export class UserModule {} 