import { GoalType } from '../../../domain/entities/goal-type.entity';
import { GoalTypeEntity } from './goal-type.entity';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';

export class GoalTypeMapper {
  static toDomain(entity: GoalTypeEntity): GoalType {
    const goalType = new GoalType(
      {
        name: entity.name,
        userId: new UniqueId(entity.userId)
      },
      new UniqueId(entity.id)
    );
    
    // Manually set the timestamps to preserve database values
    (goalType as any)._createdAt = entity.createdAt;
    (goalType as any)._updatedAt = entity.updatedAt;
    
    return goalType;
  }

  static toEntity(goalType: GoalType): GoalTypeEntity {
    const entity = new GoalTypeEntity();
    entity.id = goalType.id.value;
    entity.name = goalType.name;
    entity.userId = goalType.userId.value;
    entity.createdAt = goalType.createdAt;
    entity.updatedAt = goalType.updatedAt;
    return entity;
  }
} 