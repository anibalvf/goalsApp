import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';

export interface GoalTypeProps {
  name: string;
  userId: UniqueId;
}

export class GoalType extends AggregateRoot {
  private _name: string;
  private _userId: UniqueId;

  constructor(props: GoalTypeProps, id?: UniqueId) {
    super(id);
    this._name = props.name;
    this._userId = props.userId;
    this.validate();
  }

  get name(): string {
    return this._name;
  }

  get userId(): UniqueId {
    return this._userId;
  }

  updateName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new Error('Goal type name must be at least 2 characters long');
    }
    this._name = name.trim();
    this.touch();
  }

  private validate(): void {
    if (!this._name || this._name.trim().length < 2) {
      throw new Error('Goal type name must be at least 2 characters long');
    }
    if (!this._userId) {
      throw new Error('User ID is required');
    }
  }
} 