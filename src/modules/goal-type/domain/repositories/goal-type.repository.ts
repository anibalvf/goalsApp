import { GoalType } from '../entities/goal-type.entity';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';

export interface GoalTypeRepository {
  save(goalType: GoalType): Promise<GoalType>;
  findById(id: UniqueId): Promise<GoalType | null>;
  findByUserId(userId: UniqueId): Promise<GoalType[]>;
  findByNameAndUserId(name: string, userId: UniqueId): Promise<GoalType | null>;
  delete(id: UniqueId): Promise<void>;
} 