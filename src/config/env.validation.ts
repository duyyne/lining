import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { NodeEnv } from '../common/node-env';

export class EnvironmentVariables {
  @IsNotEmpty()
  @IsString()
  DB_HOST: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65535)
  DB_PORT: number;

  @IsNotEmpty()
  @IsString()
  DB_DATABASE: string;

  @IsNotEmpty()
  @IsString()
  DB_USERNAME: string;

  @IsNotEmpty()
  @IsString()
  DB_PASSWORD: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65535)
  APP_PORT: number;

  @IsNotEmpty()
  @IsString()
  @MinLength(32, {
    message: 'JWT Secret tối thiểu 32 ký tự.',
  })
  JWT_SECRET: string;

  @Matches(/^\d+(s|m|h|d)$/, {
    message:
      'JWT_EXPIRES_IN phải là số kèm theo đơn vị thời gian hợp lệ (s, m, h, d). Ví dụ: 15m, 1h, 7d.',
  })
  JWT_EXPIRES_IN: string;

  @IsEnum(NodeEnv)
  NODE_ENV: NodeEnv;

  @IsString()
  @IsNotEmpty()
  CORS_ORIGINS: string;
}
