import { Injectable, Inject } from '@nestjs/common';
import type { GoalRepository } from '../../domain/repositories/goal.repository';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';
import { GOAL_REPOSITORY } from '../../../../shared/constants/injection-tokens';

export interface AddProgressRequest {
  goalId: string;
  value: number;
  notes?: string;
}

export interface AddProgressResponse {
  goalId: string;
  currentValue: number;
  personalRecord: number;
  progressAdded: boolean;
}

@Injectable()
export class AddProgressUseCase {
  constructor(
    @Inject(GOAL_REPOSITORY)
    private readonly goalRepository: GoalRepository
  ) {}

  async execute(request: AddProgressRequest): Promise<AddProgressResponse> {
    const goalId = new UniqueId(request.goalId);
    
    // Find the goal
    const goal = await this.goalRepository.findById(goalId);
    if (!goal) {
      throw new Error('Goal not found');
    }

    // Add progress
    goal.addProgressRecord(request.value, request.notes);

    // Save updated goal
    await this.goalRepository.save(goal);

    return {
      goalId: goal.id.value,
      currentValue: goal.currentValue || 0,
      personalRecord: goal.personalRecord || 0,
      progressAdded: true
    };
  }
} 