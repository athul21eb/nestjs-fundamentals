import { Cache } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { RegisterDto } from 'src/auth/dto/register.dto';
import { User } from 'src/auth/schema/user.schema';


@Injectable()
export class UsersService {
  constructor(
    // @Inject("CACHE_MANAGER") private cachemanager: Cache,
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  findUserByemail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email });
  }

  createUser(registerDto: RegisterDto): Promise<User> {
    return this.userModel.create(registerDto);
  }

  async findAll() {
    // const Cachedusers = await this.cachemanager.get('users');
    // if (Cachedusers) {
    //   console.log('cached users .. got');
    //   return Cachedusers;
    // }
    const usersformDB = await new Promise(async (res, rej) => {
      const users = await this.userModel.find();

      setTimeout(() => {
        res(users);
      }, 2000);
    });

    // await this.cachemanager.set('users', usersformDB);

    return usersformDB;
  }
}
