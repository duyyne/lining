import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';

@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(TypeOrmExceptionFilter.name);

  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const code = (exception.driverError as { code?: string }).code;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Lỗi hệ thống';

    if (code === 'ER_DUP_ENTRY') {
      status = HttpStatus.CONFLICT;
      message = 'Dữ liệu đã tồn tại';
    } else if (code === 'ER_ROW_IS_REFERENCED_2') {
      status = HttpStatus.CONFLICT;
      message = 'Dữ liệu đang được sử dụng, không thể xóa';
    } else if (code === 'ER_NO_REFERENCED_ROW_2') {
      status = HttpStatus.CONFLICT;
      message = 'Dữ liệu tham chiếu không tồn tại';
    }

    this.logger.error(exception.message, exception.stack);
    response.status(status).json({ statusCode: status, message });
  }
}
