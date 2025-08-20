import { Goal } from '../entities/goal.entity';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';

export interface GoalRepository {
  save(goal: Goal): Promise<Goal>;
  findById(id: UniqueId): Promise<Goal | null>;
  findByUserId(userId: UniqueId): Promise<Goal[]>;
  findByUserIdAndGoalTypeId(userId: UniqueId, goalTypeId: UniqueId): Promise<Goal[]>;
  findByNameAndUserId(name: string, userId: UniqueId): Promise<Goal | null>;
  delete(id: UniqueId): Promise<void>;
} 