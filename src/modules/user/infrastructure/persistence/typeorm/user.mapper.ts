import { User } from '../../../domain/entities/user.entity';
import { UserEntity } from './user.entity';
import { UniqueId } from '../../../../../shared/domain/value-objects/unique-id.value-object';
import { Email } from '../../../../../shared/domain/value-objects/email.value-object';

export class UserMapper {
  static toDomain(entity: UserEntity): User {
    const user = new User(
      {
        username: entity.username,
        email: new Email(entity.email),
        password: entity.password
      },
      new UniqueId(entity.id)
    );
    
    // Manually set the timestamps to preserve database values
    (user as any)._createdAt = entity.createdAt;
    (user as any)._updatedAt = entity.updatedAt;
    
    return user;
  }

  static toEntity(user: User): UserEntity {
    const entity = new UserEntity();
    entity.id = user.id.value;
    entity.username = user.username;
    entity.email = user.email.value;
    entity.password = user.password;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    return entity;
  }
} 