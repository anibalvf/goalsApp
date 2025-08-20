import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GoalTypeEntity } from './infrastructure/persistence/typeorm/goal-type.entity';
import { GoalTypeRepositoryImpl } from './infrastructure/persistence/typeorm/goal-type.repository.impl';
import { CreateGoalTypeUseCase } from './application/use-cases/create-goal-type.use-case';
import { GoalTypeController } from './infrastructure/http/goal-type.controller';
import { GOAL_TYPE_REPOSITORY } from '../../shared/constants/injection-tokens';

@Module({
  imports: [TypeOrmModule.forFeature([GoalTypeEntity])],
  controllers: [GoalTypeController],
  providers: [
    {
      provide: GOAL_TYPE_REPOSITORY,
      useClass: GoalTypeRepositoryImpl
    },
    CreateGoalTypeUseCase
  ],
  exports: [GOAL_TYPE_REPOSITORY]
})
export class GoalTypeModule {} 