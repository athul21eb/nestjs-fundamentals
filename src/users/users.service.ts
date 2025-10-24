import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { User } from 'src/auth/schema/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  findUserByemail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email });
  }

  createUser(registerDto: RegisterDto): Promise<User> {
    return this.userModel.create(registerDto);
  }
}
