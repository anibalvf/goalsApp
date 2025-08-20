import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { UniqueId } from '../../../../shared/domain/value-objects/unique-id.value-object';
import { Email } from '../../../../shared/domain/value-objects/email.value-object';

export interface UserProps {
  username: string;
  email: Email;
  password: string;
}

export class User extends AggregateRoot {
  private _username: string;
  private _email: Email;
  private _password: string;

  constructor(props: UserProps, id?: UniqueId) {
    super(id);
    this._username = props.username;
    this._email = props.email;
    this._password = props.password;
    this.validate();
  }

  get username(): string {
    return this._username;
  }

  get email(): Email {
    return this._email;
  }

  get password(): string {
    return this._password;
  }

  updateUsername(username: string): void {
    if (!username || username.trim().length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }
    this._username = username;
    this.touch();
  }

  updateEmail(email: Email): void {
    this._email = email;
    this.touch();
  }

  updatePassword(password: string): void {
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }
    this._password = password;
    this.touch();
  }

  private validate(): void {
    if (!this._username || this._username.trim().length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }
    if (!this._password || this._password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }
  }
} 