import { Injectable, Inject } from '@nestjs/common';
import type { GoalTypeRepository } from '../../domain/repositories/goal-type.repository';
import { GOAL_TYPE_REPOSITORY } from '../../../../shared/constants/injection-tokens';
import { GoalType } from '../../domain/entities/goal-type.entity';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';

export interface CreateGoalTypeRequest {
  name: string;
  userId: string;
}

export interface CreateGoalTypeResponse {
  id: string;
  name: string;
  userId: string;
  createdAt: Date;
}

@Injectable()
export class CreateGoalTypeUseCase {
  constructor(
    @Inject(GOAL_TYPE_REPOSITORY)
    private readonly goalTypeRepository: GoalTypeRepository
  ) {}

  async execute(request: CreateGoalTypeRequest): Promise<CreateGoalTypeResponse> {
    const userId = new UniqueId(request.userId);
    
    // Check if goal type with same name already exists for this user
    const existingGoalType = await this.goalTypeRepository.findByNameAndUserId(request.name, userId);
    if (existingGoalType) {
      throw new Error('Goal type with this name already exists for this user');
    }

    // Create goal type
    const goalType = new GoalType({
      name: request.name,
      userId
    });

    // Save goal type
    const savedGoalType = await this.goalTypeRepository.save(goalType);

    return {
      id: savedGoalType.id.value,
      name: savedGoalType.name,
      userId: savedGoalType.userId.value,
      createdAt: savedGoalType.createdAt
    };
  }
} 