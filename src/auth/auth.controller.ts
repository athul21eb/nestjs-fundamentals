import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from 'src/auth/dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') // auth/register
  register(@Body() registerDto:RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login') // auth/login
  login(@Body() registerDto) {
    return registerDto;
  }

  @Post('refresh') // auth/refresh
  refresh(@Body() registerDto) {
    return registerDto;
  }
}
