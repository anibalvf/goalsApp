import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GoalEntity } from './infrastructure/persistence/typeorm/goal.entity';
import { GoalRepositoryImpl } from './infrastructure/persistence/typeorm/goal.repository.impl';
import { CreateGoalUseCase } from './application/use-cases/create-goal.use-case';
import { AddProgressUseCase } from './application/use-cases/add-progress.use-case';
import { GOAL_REPOSITORY } from '../../shared/constants/injection-tokens';

@Module({
  imports: [TypeOrmModule.forFeature([GoalEntity])],
  providers: [
    {
      provide: GOAL_REPOSITORY,
      useClass: GoalRepositoryImpl
    },
    CreateGoalUseCase,
    AddProgressUseCase
  ],
  exports: [GOAL_REPOSITORY, CreateGoalUseCase, AddProgressUseCase]
})
export class GoalModule {} 