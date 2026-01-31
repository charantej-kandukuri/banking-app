import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  AfterInsert,
  AfterUpdate,
  AfterRemove,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  // TypeORM hooks
  // Hooks not executed:
  // This will only log to the console, only if user instance is created before saving e.g., this.repo.create({ email, password })
  // save() and remove() methods are called on entity instances.
  // insert(), update() and delete() directly update the db - hooks will not be executed.
  @AfterInsert()
  logInsert() {
    console.log(`Inserted the used with Id: ${this.id}`);
  }

  @AfterUpdate()
  logUpdate() {
    console.log(`Updated the used with Id: ${this.id}`);
  }

  @AfterRemove()
  logRemove() {
    console.log(`Removed the user`);
  }
}
