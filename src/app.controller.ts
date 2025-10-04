import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('ping')
  ping(): object {
    return {
      message: 'API de productos funcionando correctamente',
      timestamp: new globalThis.Date().toISOString(),
      status: 'OK'
    };
  }
}
