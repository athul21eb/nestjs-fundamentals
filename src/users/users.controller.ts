import { CACHE_MANAGER, CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { Controller, Get, Inject, UseGuards, UseInterceptors } from '@nestjs/common';
import { Roles } from 'src/decorators/Role.decorator';
import { AuthenticationGuard } from 'src/guards/authencation.guard';
import { AuthourazationGuard } from 'src/guards/authourization.guard';

import { UsersService } from 'src/users/users.service';
@UseInterceptors(CacheInterceptor)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,) {}

  @Roles(['admin'])
  @UseGuards(AuthenticationGuard,AuthourazationGuard)
  @CacheKey("ALLUSERS")
  // @CacheTTL(60*1000)
  @Get()
  findAll() {
     console.log('Running controller...');
    return this.usersService.findAll();
  }
}
