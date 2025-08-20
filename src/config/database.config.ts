import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UserEntity } from '../modules/user/infrastructure/persistence/typeorm/user.entity';
import { GoalTypeEntity } from '../modules/goal-type/infrastructure/persistence/typeorm/goal-type.entity';
import { GoalEntity } from '../modules/goal/infrastructure/persistence/typeorm/goal.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'goals_user',
  password: process.env.DATABASE_PASSWORD || 'goals_password',
  database: process.env.DATABASE_NAME || 'goals_db',
  entities: [UserEntity, GoalTypeEntity, GoalEntity],
  synchronize: true, // Only for development
  logging: process.env.NODE_ENV === 'development'
}; 