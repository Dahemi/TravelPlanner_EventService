import { Injectable } from '@nestjs/common';

@Injectable()
export class EventsService {

  private events = [
    { id: 1, name: 'Beach Festival', destination: 'CMB', category: 'Festival', date: '2025-12-10' },
    { id: 2, name: 'Full Moon Party', destination: 'BKK', category: 'Party', date: '2025-12-11' },
    { id: 3, name: 'Mountain Music Fest', destination: 'NPL', category: 'Music', date: '2025-12-12' },
  ];
  
  async searchEvents(destination: string, date: string) {

    const results = this.events.filter(
      e => e.destination === destination && e.date === date
    )

    return {events: results};
  }
}




