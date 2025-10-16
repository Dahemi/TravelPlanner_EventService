import { Controller, Get,Query, Param, Delete } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get('search')
  async searchEvents(
    @Query('to') destination: string,
    @Query('date') date: string,
  ) {
    return this.eventsService.searchEvents(destination, date);
  }
  
}