import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async signup(email: string, password: string) {
    const users = await this.usersService.find(email);
    if (users.length) throw new BadRequestException('email in use');

    // generate a salt
    const salt = randomBytes(8).toString('hex'); // 16 character long string

    // hash the password
    const hash = (await scrypt(password, salt, 32)) as Buffer; // give us 32 bit long hash

    // join the hashsed result and the salt together
    const result = salt + '.' + hash.toString('hex');

    // create a new user and save it
    const user = await this.usersService.create(email, result);

    // return the user
    return user;
  }

  async signIn(email: string, password: string) {
    const [user] = await this.usersService.find(email);
    if (!user) throw new NotFoundException('user not found');

    // extract the salt, hashpassword from the password
    const [salt, storedHash] = user.password.split('.');

    // generate hash with password and salt
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    // compare the generated hash with hashpassword
    if (storedHash !== hash.toString('hex')) {
      throw new BadRequestException('Login failed');
    }

    // return user;
    return user;
  }
}
