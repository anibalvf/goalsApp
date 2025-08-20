import { Goal, GoalProgressRecord } from '../../../domain/entities/goal.entity';
import { GoalEntity, ProgressRecord } from './goal.entity';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';

export class GoalMapper {
  static toDomain(entity: GoalEntity): Goal {
    const progressRecords: GoalProgressRecord[] = entity.progressRecords.map(record => ({
      value: record.value,
      unit: record.unit,
      recordedAt: new Date(record.recordedAt),
      notes: record.notes
    }));

    const goal = new Goal(
      {
        name: entity.name,
        description: entity.description,
        userId: new UniqueId(entity.userId),
        goalTypeId: new UniqueId(entity.goalTypeId),
        targetValue: entity.targetValue ? Number(entity.targetValue) : undefined,
        unit: entity.unit,
        progressRecords
      },
      new UniqueId(entity.id)
    );
    
    // Manually set the timestamps to preserve database values
    (goal as any)._createdAt = entity.createdAt;
    (goal as any)._updatedAt = entity.updatedAt;
    
    return goal;
  }

  static toEntity(goal: Goal): GoalEntity {
    const progressRecords: ProgressRecord[] = goal.progressRecords.map(record => ({
      value: record.value,
      unit: record.unit,
      recordedAt: record.recordedAt,
      notes: record.notes
    }));

    const entity = new GoalEntity();
    entity.id = goal.id.value;
    entity.name = goal.name;
    entity.description = goal.description;
    entity.userId = goal.userId.value;
    entity.goalTypeId = goal.goalTypeId.value;
    entity.targetValue = goal.targetValue;
    entity.unit = goal.unit;
    entity.progressRecords = progressRecords;
    entity.createdAt = goal.createdAt;
    entity.updatedAt = goal.updatedAt;
    return entity;
  }
} 