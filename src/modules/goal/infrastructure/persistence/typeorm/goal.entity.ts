import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from '../../../../user/infrastructure/persistence/typeorm/user.entity';
import { GoalTypeEntity } from '../../../../goal-type/infrastructure/persistence/typeorm/goal-type.entity';

export interface ProgressRecord {
  value: number;
  unit: string;
  recordedAt: Date;
  notes?: string;
}

@Entity('goals')
export class GoalEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'goal_type_id', type: 'uuid' })
  goalTypeId: string;

  @Column({ name: 'target_value', type: 'decimal', precision: 10, scale: 2, nullable: true })
  targetValue?: number;

  @Column({ type: 'varchar', length: 50 })
  unit: string;

  @Column({ name: 'progress_records', type: 'jsonb', default: '[]' })
  progressRecords: ProgressRecord[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => UserEntity, user => user.goals)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @ManyToOne(() => GoalTypeEntity, goalType => goalType.goals)
  @JoinColumn({ name: 'goal_type_id' })
  goalType: GoalTypeEntity;
} 