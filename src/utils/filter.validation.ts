import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
} from '@nestjs/common';

export class ValidationException extends BadRequestException {
  constructor(public validationErrors: any) {
    super();
  }
}

@Catch(ValidationException)
export class ValidationFilter implements ExceptionFilter {
  catch(exception: ValidationException, host: ArgumentsHost): any {
    const ctx = host.switchToHttp();
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const response = ctx.getResponse();

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    return response.status(400).json({
      statusCode: 400,
      success: false,
      message: '',
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      error: exception.validationErrors,
    });
  }
}