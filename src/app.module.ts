import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './categories/categories.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuthenticationModule, Duration } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { validate } from './config/validate';
import { APP_FILTER } from '@nestjs/core';
import { TypeOrmExceptionFilter } from './common/filters/ypeorm-exception.filter';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validate: validate,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        // entities: [],
        autoLoadEntities: true,
        synchronize: true, //TODO: production phải đổi thành false
      }),
    }),
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        accessToken: {
          key: config.get<string>('JWT_SECRET')!,
          issuer: 'lining-api',
          audience: 'lining-app',
          ttl: (config.get<string>('JWT_EXPIRES_IN') ?? '15m') as Duration,
        },
        refreshToken: false,
      }),
    }),
    AuthorizationModule.forRoot(),

    ProductsModule,

    CategoriesModule,

    UsersModule,

    AuthModule,

    CartModule,

    OrdersModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_FILTER, useClass: TypeOrmExceptionFilter },
    // { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
  ],
})
export class AppModule {}
