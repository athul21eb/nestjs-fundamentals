import { CACHE_MANAGER, CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { Controller, Get, Inject, UseInterceptors } from '@nestjs/common';

import { UsersService } from 'src/users/users.service';
@UseInterceptors(CacheInterceptor)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,) {}

  // @CacheTTL(60*1000)
  @CacheKey("ALLUSERS")
  @Get()
  findAll() {
     console.log('Running controller...');
    return this.usersService.findAll();
  }
}
