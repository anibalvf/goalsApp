import { UniqueId } from './value-objects/unique-id.value-object';

export abstract class AggregateRoot {
  protected readonly _id: UniqueId;
  protected readonly _createdAt: Date;
  protected _updatedAt: Date;

  constructor(id?: UniqueId) {
    this._id = id || new UniqueId();
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  get id(): UniqueId {
    return this._id;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  protected touch(): void {
    this._updatedAt = new Date();
  }

  equals(other: AggregateRoot): boolean {
    return this._id.equals(other._id);
  }
} 