import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Request } from "express";
import { map, Observable } from "rxjs";



@Injectable()

export class  CustomInterceptor implements NestInterceptor{
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {


    console.log("before the request hitting controller .")

    const request = context.switchToHttp().getRequest<Request>()
     console.log(request.originalUrl)
    //  request.headers["accept-language"] = 'fr'


     return  next.handle().pipe(map((data)=>({data,timestamp:new Date()})))
  }
}