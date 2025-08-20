import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRepository } from '../../../domain/repositories/user.repository';
import { User } from '../../../domain/entities/user.entity';
import { UserEntity } from './user.entity';
import { UserMapper } from './user.mapper';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';
import { Email } from '../../../../../shared/domain/value-objects/email.value-object';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>
  ) {}

  async save(user: User): Promise<User> {
    const entity = UserMapper.toEntity(user);
    const savedEntity = await this.userRepository.save(entity);
    return UserMapper.toDomain(savedEntity);
  }

  async findById(id: UniqueId): Promise<User | null> {
    const entity = await this.userRepository.findOne({
      where: { id: id.value }
    });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    const entity = await this.userRepository.findOne({
      where: { email: email.value }
    });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const entity = await this.userRepository.findOne({
      where: { username }
    });
    return entity ? UserMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<User[]> {
    const entities = await this.userRepository.find();
    return entities.map(entity => UserMapper.toDomain(entity));
  }

  async delete(id: UniqueId): Promise<void> {
    await this.userRepository.delete(id.value);
  }
} 