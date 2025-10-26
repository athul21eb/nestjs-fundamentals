import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import dotenv from 'dotenv';
import { Middleware } from 'src/middleware/middleware1';
import { ConfigService } from '@nestjs/config';
import { HttpExceptionFilter } from 'src/expection-filter/expection.filter';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService)
  // app.use(Middleware);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true ,
   //   disableErrorMessages :true // use in production is not to expose exact dev error messages
    }),
  );

  app.useGlobalFilters(new HttpExceptionFilter)
  await app.listen(config.get("port") ?? 3000);
}
bootstrap();
