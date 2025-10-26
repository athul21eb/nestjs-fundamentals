import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  async canActivate(
    context: ExecutionContext,
  ):  Promise<boolean>  {
    const request = context.switchToHttp().getRequest();
    console.log('inside authencation guard....');


    const token = request.headers.authorization?.split(' ')[1];
console.log(token)
    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      const verifytoken = await this.jwtService.verifyAsync(token)
      request.user = {...verifytoken};
      console.log(verifytoken, 'user ===================');
    } catch (error) {
      console.error(error);
      throw new UnauthorizedException();
    }

    return true;
  }
}
