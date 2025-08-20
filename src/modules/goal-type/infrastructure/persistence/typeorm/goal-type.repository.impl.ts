import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GoalTypeRepository } from '../../../domain/repositories/goal-type.repository';
import { GoalType } from '../../../domain/entities/goal-type.entity';
import { GoalTypeEntity } from './goal-type.entity';
import { GoalTypeMapper } from './goal-type.mapper';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';

@Injectable()
export class GoalTypeRepositoryImpl implements GoalTypeRepository {
  constructor(
    @InjectRepository(GoalTypeEntity)
    private readonly goalTypeRepository: Repository<GoalTypeEntity>
  ) {}

  async save(goalType: GoalType): Promise<GoalType> {
    const entity = GoalTypeMapper.toEntity(goalType);
    const savedEntity = await this.goalTypeRepository.save(entity);
    return GoalTypeMapper.toDomain(savedEntity);
  }

  async findById(id: UniqueId): Promise<GoalType | null> {
    const entity = await this.goalTypeRepository.findOne({
      where: { id: id.value }
    });
    return entity ? GoalTypeMapper.toDomain(entity) : null;
  }

  async findByUserId(userId: UniqueId): Promise<GoalType[]> {
    const entities = await this.goalTypeRepository.find({
      where: { userId: userId.value }
    });
    return entities.map(entity => GoalTypeMapper.toDomain(entity));
  }

  async findByNameAndUserId(name: string, userId: UniqueId): Promise<GoalType | null> {
    const entity = await this.goalTypeRepository.findOne({
      where: { name, userId: userId.value }
    });
    return entity ? GoalTypeMapper.toDomain(entity) : null;
  }

  async delete(id: UniqueId): Promise<void> {
    await this.goalTypeRepository.delete(id.value);
  }
}