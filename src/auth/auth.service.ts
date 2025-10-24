import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { hash } from 'bcrypt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UsersService) {}

  
  async register(registerDto: RegisterDto) {
    const { email, name, password } = registerDto;

    const ExistingUser = await this.userService.findUserByemail(email);

    if (ExistingUser) {
      throw new BadRequestException(
        'Email is already existing. try with another',
      );
    }

    const hashedPassword = await hash(password, 10);

    const user = await this.userService.createUser({
      email,
      name,
      password: hashedPassword,
    });

    return 'user created';
  }
}
