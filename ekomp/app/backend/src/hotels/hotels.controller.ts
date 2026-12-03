import { Controller, Get } from '@nestjs/common';
import { HotelsService } from './hotels.service.js';

/** Herkese açık: yönetim panelinde düzenlenmiş otel bilgileri. */
@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotels: HotelsService) {}

  @Get()
  list() {
    return this.hotels.asMap();
  }
}
