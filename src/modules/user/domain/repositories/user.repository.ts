import { User } from '../entities/user.entity';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';
import { Email } from '../../../../shared/domain/value-objects/email.value-object';

export interface UserRepository {
  save(user: User): Promise<User>;
  findById(id: UniqueId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  delete(id: UniqueId): Promise<void>;
} 