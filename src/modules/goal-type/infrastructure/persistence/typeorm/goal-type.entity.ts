import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { UserEntity } from '../../../../user/infrastructure/persistence/typeorm/user.entity';
import { GoalEntity } from '../../../../goal/infrastructure/persistence/typeorm/goal.entity';

@Entity('goal_types')
export class GoalTypeEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => UserEntity, user => user.goalTypes)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @OneToMany(() => GoalEntity, goal => goal.goalType)
  goals: GoalEntity[];
} 