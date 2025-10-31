import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface HourItems {
  hour: string;
  visitorCounts: number;
}
export interface DayData {
  dayOfWeek: string;
  visistorCounts: number;
  hours: HourItems[];
}

@Injectable({
  providedIn: 'root'
})
export class ChartDataService {

  constructor(private http: HttpClient) { }

  loadJSON(path = '../assets/data/sample_data.json') {
    return this.http.get<DayData[]>(path);
  }
  transform(raw: DayData[]) {
    if (!raw || raw.length === 0) {
      return { hours: [], days: [], matrix: [] as number[][] };
    }
    const days = raw.map(d => d.dayOfWeek);
    const hours = raw[0].hours.map(h => h.hour);
    const matrix: number[][] = hours.map((_, rowIdx) => {
      return raw.map(day => {
        const item = day.hours[rowIdx];
        return item ? Number(item.visitorCounts || 0) : 0;

      });
    });
    return { days, hours, matrix }
  }
}
