import { Injectable, Inject } from '@nestjs/common';
import type { GoalRepository } from '../../domain/repositories/goal.repository';
import { Goal } from '../../domain/entities/goal.entity';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';
import { GOAL_REPOSITORY } from '../../../../shared/constants/injection-tokens';

export interface CreateGoalRequest {
  name: string;
  description?: string;
  userId: string;
  goalTypeId: string;
  targetValue?: number;
  unit: string;
}

export interface CreateGoalResponse {
  id: string;
  name: string;
  description?: string;
  userId: string;
  goalTypeId: string;
  targetValue?: number;
  unit: string;
  createdAt: Date;
}

@Injectable()
export class CreateGoalUseCase {
  constructor(
    @Inject(GOAL_REPOSITORY)
    private readonly goalRepository: GoalRepository
  ) {}

  async execute(request: CreateGoalRequest): Promise<CreateGoalResponse> {
    const userId = new UniqueId(request.userId);
    const goalTypeId = new UniqueId(request.goalTypeId);
    
    // Check if goal with same name already exists for this user
    const existingGoal = await this.goalRepository.findByNameAndUserId(request.name, userId);
    if (existingGoal) {
      throw new Error('Goal with this name already exists for this user');
    }

    // Create goal
    const goal = new Goal({
      name: request.name,
      description: request.description,
      userId,
      goalTypeId,
      targetValue: request.targetValue,
      unit: request.unit
    });

    // Save goal
    const savedGoal = await this.goalRepository.save(goal);

    return {
      id: savedGoal.id.value,
      name: savedGoal.name,
      description: savedGoal.description,
      userId: savedGoal.userId.value,
      goalTypeId: savedGoal.goalTypeId.value,
      targetValue: savedGoal.targetValue,
      unit: savedGoal.unit,
      createdAt: savedGoal.createdAt
    };
  }
} 