import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { StatusService } from './status.service';

@Controller('status')
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Get(':trace_id')
  getStatus(@Param('trace_id') trace_id: string) {
    return this.statusService.getByTraceId(trace_id);
  }

  @EventPattern()
  createEvent(@Payload() data: any) {
    return this.statusService.upsertStatus(data.trace_id, data.status);
  }
}