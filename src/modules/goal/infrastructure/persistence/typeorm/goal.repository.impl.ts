import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { GoalRepository } from '../../../domain/repositories/goal.repository';
import { Goal } from '../../../domain/entities/goal.entity';
import { GoalEntity } from './goal.entity';
import { GoalMapper } from './goal.mapper';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';

@Injectable()
export class GoalRepositoryImpl implements GoalRepository {
  constructor(
    @InjectRepository(GoalEntity)
    private readonly goalRepository: Repository<GoalEntity>
  ) {}

  async save(goal: Goal): Promise<Goal> {
    const entity = GoalMapper.toEntity(goal);
    const savedEntity = await this.goalRepository.save(entity);
    return GoalMapper.toDomain(savedEntity);
  }

  async findById(id: UniqueId): Promise<Goal | null> {
    const entity = await this.goalRepository.findOne({
      where: { id: id.value }
    });
    return entity ? GoalMapper.toDomain(entity) : null;
  }

  async findByUserId(userId: UniqueId): Promise<Goal[]> {
    const entities = await this.goalRepository.find({
      where: { userId: userId.value }
    });
    return entities.map(entity => GoalMapper.toDomain(entity));
  }

  async findByUserIdAndGoalTypeId(userId: UniqueId, goalTypeId: UniqueId): Promise<Goal[]> {
    const entities = await this.goalRepository.find({
      where: { 
        userId: userId.value,
        goalTypeId: goalTypeId.value
      }
    });
    return entities.map(entity => GoalMapper.toDomain(entity));
  }

  async findByNameAndUserId(name: string, userId: UniqueId): Promise<Goal | null> {
    const entity = await this.goalRepository.findOne({
      where: { name, userId: userId.value }
    });
    return entity ? GoalMapper.toDomain(entity) : null;
  }

  async delete(id: UniqueId): Promise<void> {
    await this.goalRepository.delete(id.value);
  }
} 