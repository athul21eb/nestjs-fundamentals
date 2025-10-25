import {
  Body,
  Controller,
  Headers,
  Post,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { CustomInterceptor } from 'src/interceptors/custom.interceptor';
import express from 'express';

@UseInterceptors(CustomInterceptor)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') // auth/register
  register(@Headers('accept-language') lan, @Body() registerDto: RegisterDto) {
    console.log(lan, 'from inside controller after change in interceptior');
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
