import { Component, OnInit } from '@angular/core';
import { ChartDataService } from '../shared/service/chart-data.service';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { HighchartsChartModule } from 'highcharts-angular';
import { HttpClientModule } from '@angular/common/http';
import Highcharts from 'highcharts';

@Component({
  selector: 'app-chart-data',
  standalone: true,
  imports: [FormsModule, CommonModule, HighchartsChartModule, HttpClientModule],
  templateUrl: './chart-data.component.html',
  styleUrl: './chart-data.component.css'
})
export class ChartDataComponent implements OnInit {
  constructor(private dataServ: ChartDataService) { }
  view: 'table' | 'line' | 'pie' | 'column' = 'table';
  thresholdPercent = 15;

  days: any;
  hours: string[] = [];
  matrix: number[][] = [];
  // HighCharts
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};

  ngOnInit(): void {
    this.dataServ.loadJSON().subscribe((res) => {
      console.log(res);
      const t = this.dataServ.transform(res);
      this.hours = t.hours;
      this.days = t.days;
      this.matrix = t.matrix;
      console.log(t);

    });
  }
  changeView(v: 'table' | 'pie' | 'column' | 'line') {
    this.view = v;
    console.log("v", v);
    this.updateTableView();
  }
  updateTableView() {
    if (!this.matrix || this.matrix.length === 0) return;
    if (this.view === 'pie') {
      const data = this.days.map((d: any, cIdx: any) => {
        const sum = this.matrix.reduce((s, row) => s + (row[cIdx] || 0), 0); // it will add total day visitors
        return { name: d, y: Number(sum.toFixed(0)) }
      });
      this.chartOptions = {
        chart: { type: 'pie' },
        title: { text: 'Visitors distribution by day (total)' },
        series: [{ type: 'pie', name: 'visitors', data }]
      };
      return
    }
    // line / column: categories = hours, series per day
    const categories = this.hours.map(h => this.formatHourLabel(h));
    const series = this.days.map((d: any, cIdx: any) => ({
      name: d,
      type: this.view === 'line' ? 'line' : 'column',
      data: this.matrix.map(row => row[cIdx] ?? 0)
    }));
    this.chartOptions = {
      chart: { type: this.view === 'line' ? 'line' : 'column' },
      title: { text: `Visitors by hour - ${this.view}` },
      xAxis: { categories },
      yAxis: { title: { text: 'Visitors' } },
      series: series as Highcharts.SeriesOptionsType[]
    };
  }

  formatHourLabel(h: string) {
    if (!h) return h;
    const parts = h.split(':');
    return parts.length >= 2 ? `${parts[0]}:${parts[1]}` : h;
  }
  isHighlighted(row: number, col: number) {
    return this.cellPercent(row, col) > this.thresholdPercent;
  }
  cellPercent(row: number, col: number) {
    const val = this.matrix[row]?.[col] ?? 0;
    // console.log(row);
    const rowSum = (this.matrix[row] || []).reduce((s, v) => s + (v || 0), 0) || 1;
    //gives the total visitor count for that hour (row).
    return (val / rowSum) * 100;
  }

}
