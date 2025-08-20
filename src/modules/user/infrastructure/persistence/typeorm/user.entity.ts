import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { GoalTypeEntity } from '../../../../goal-type/infrastructure/persistence/typeorm/goal-type.entity';
import { GoalEntity } from '../../../../goal/infrastructure/persistence/typeorm/goal.entity';

@Entity('users')
export class UserEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => GoalTypeEntity, goalType => goalType.user)
  goalTypes: GoalTypeEntity[];

  @OneToMany(() => GoalEntity, goal => goal.user)
  goals: GoalEntity[];
} 