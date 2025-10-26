import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from 'src/decorators/Role.decorator';

@Injectable()
export class AuthourazationGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    console.log('inside authourazationGuard.....');
    const requestRoles = context.switchToHttp().getRequest()?.user?.role;
    const requiredRoles = this.reflector.getAllAndOverride(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requestRoles?.includes(requestRoles)) {
      throw new UnauthorizedException(`You not in this roles : ${requiredRoles.join(',')}`)
    }
    console.log(requiredRoles, 'roles ====================');

    return true;
  }
}
