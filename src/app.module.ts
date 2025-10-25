import {
  Inject,
  Logger,
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from 'src/config/config';
import { LoggingMiddleware } from 'src/middleware/middleware2';
import { AuthController } from 'src/auth/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { Cache, CacheModule } from '@nestjs/cache-manager';
import * as redisStore from "cache-manager-redis-store"
import { createClient } from 'redis';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      cache: true,
      // isGlobal:true
    }),
    CacheModule.register({
      isGlobal: true,
      store: redisStore,
      host: '172.17.0.3',
      port: 6379,
    }),
    // CacheModule.registerAsync({
    //   isGlobal: true,
    //   imports: [ConfigModule],
    //   useFactory: async (config: ConfigService) => {
    //     const store = await redisStore({
    //       socket: {
    //         host: config.get<string>('redis.host'),
    //         port: Number(config.get<string>('redis.port')),
    //       },
    //       ttl: 300, // seconds, not milliseconds
    //     });


    //     store.client.on('connect', () => console.log('✅ Redis connected'));
    //     store.client.on('error', (err) =>
    //       console.error('❌ Redis error:', err),
    //     );
    //     return {
    //       store,
    //     };
    //   },
    //   inject: [ConfigService],
    // }),

    // CacheModule.register({
    //         isGlobal: true, // Makes the cache manager available globally
    //         store: redisStore, // Use the Redis store

    //         ttl: 50000, // Default TTL in milliseconds (e.g., 50 seconds)

    //       }),

    JwtModule.registerAsync({
      imports: [ConfigModule],

      useFactory: async (config) => ({
        secret: config.get('jwt.secret'),
      }),
      inject: [ConfigService],
      global: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config) => ({
        uri: config.get('database.connectionString'),
      }),
      inject: [ConfigService],
    }),

    AuthModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService, Logger],
})
export class AppModule implements NestModule {
  constructor() {
    // this.connectRedisDirectly(); // to confirm actual Redis connection
  }

  // async connectRedisDirectly() {
  //   const client = createClient({
  //     socket: { host: 'localhost', port: 6379 },
  //   });

  //   client.on('connect', () => console.log('✅ Redis client connected'));
  //   client.on('error', (err) => console.error('❌ Redis client error:', err));

  //   await client.connect();
  //   await client.set('test:nest', 'HelloRedis');
  //   console.log('🧩 Redis test set value:', await client.get('test:nest'));
  // }
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggingMiddleware)
      // .exclude("user")
      .forRoutes(
        AuthController,
        // "*"
      );
  }
}
