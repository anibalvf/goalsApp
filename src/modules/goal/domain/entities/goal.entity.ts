import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';

export interface GoalProgressRecord {
  value: number;
  unit: string;
  recordedAt: Date;
  notes?: string;
}

export interface GoalProps {
  name: string;
  description?: string;
  userId: UniqueId;
  goalTypeId: UniqueId;
  targetValue?: number;
  unit: string;
  progressRecords?: GoalProgressRecord[];
}

export class Goal extends AggregateRoot {
  private _name: string;
  private _description?: string;
  private _userId: UniqueId;
  private _goalTypeId: UniqueId;
  private _targetValue?: number;
  private _unit: string;
  private _progressRecords: GoalProgressRecord[];

  constructor(props: GoalProps, id?: UniqueId) {
    super(id);
    this._name = props.name;
    this._description = props.description;
    this._userId = props.userId;
    this._goalTypeId = props.goalTypeId;
    this._targetValue = props.targetValue;
    this._unit = props.unit;
    this._progressRecords = props.progressRecords || [];
    this.validate();
  }

  get name(): string {
    return this._name;
  }

  get description(): string | undefined {
    return this._description;
  }

  get userId(): UniqueId {
    return this._userId;
  }

  get goalTypeId(): UniqueId {
    return this._goalTypeId;
  }

  get targetValue(): number | undefined {
    return this._targetValue;
  }

  get unit(): string {
    return this._unit;
  }

  get progressRecords(): GoalProgressRecord[] {
    return [...this._progressRecords];
  }

  get currentValue(): number | undefined {
    if (this._progressRecords.length === 0) return undefined;
    return this._progressRecords[this._progressRecords.length - 1].value;
  }

  get personalRecord(): number | undefined {
    if (this._progressRecords.length === 0) return undefined;
    return Math.max(...this._progressRecords.map(record => record.value));
  }

  updateName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new Error('Goal name must be at least 2 characters long');
    }
    this._name = name.trim();
    this.touch();
  }

  updateDescription(description?: string): void {
    this._description = description;
    this.touch();
  }

  updateTargetValue(targetValue?: number): void {
    if (targetValue !== undefined && targetValue <= 0) {
      throw new Error('Target value must be positive');
    }
    this._targetValue = targetValue;
    this.touch();
  }

  updateUnit(unit: string): void {
    if (!unit || unit.trim().length === 0) {
      throw new Error('Unit is required');
    }
    this._unit = unit.trim();
    this.touch();
  }

  addProgressRecord(value: number, notes?: string): void {
    if (value < 0) {
      throw new Error('Progress value cannot be negative');
    }

    const newRecord: GoalProgressRecord = {
      value,
      unit: this._unit,
      recordedAt: new Date(),
      notes
    };

    this._progressRecords.push(newRecord);
    this.touch();
  }

  removeLastProgressRecord(): void {
    if (this._progressRecords.length === 0) {
      throw new Error('No progress records to remove');
    }
    this._progressRecords.pop();
    this.touch();
  }

  private validate(): void {
    if (!this._name || this._name.trim().length < 2) {
      throw new Error('Goal name must be at least 2 characters long');
    }
    if (!this._userId) {
      throw new Error('User ID is required');
    }
    if (!this._goalTypeId) {
      throw new Error('Goal type ID is required');
    }
    if (!this._unit || this._unit.trim().length === 0) {
      throw new Error('Unit is required');
    }
    if (this._targetValue !== undefined && this._targetValue <= 0) {
      throw new Error('Target value must be positive');
    }
  }
} 