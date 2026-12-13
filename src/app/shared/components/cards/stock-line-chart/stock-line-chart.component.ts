import {
  Component,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  NgApexchartsModule,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexStroke,
  ApexGrid,
  ApexTooltip,
  ApexDataLabels,
  ApexYAxis
} from 'ng-apexcharts';

import { StockLineChart } from '../../../../models/StockLineChart';

@Component({
  selector: 'app-stock-line-chart',
  standalone: true,
  imports: [
    CommonModule,
    NgApexchartsModule
  ],
  templateUrl: './stock-line-chart.component.html',
  styleUrls: ['./stock-line-chart.component.css']
})
export class StockLineChartComponent implements OnChanges {

  @Input()
  chart!: StockLineChart;

  series: ApexAxisChartSeries = [];

  chartOptions: ApexChart = {

    type: 'line',

    height: 350,

    toolbar: {
      show: false
    },

    zoom: {
      enabled: false
    }

  };

  xaxis: ApexXAxis = {

    categories: []

  };

  stroke: ApexStroke = {

    curve: 'smooth',

    width: 3

  };

  dataLabels: ApexDataLabels = {

    enabled: false

  };

  grid: ApexGrid = {

    borderColor: '#E5E7EB'

  };

  yaxis: ApexYAxis = {

    decimalsInFloat: 2

  };

  tooltip: ApexTooltip = {

    shared: true

  };

  colors = ['#465FFF'];

  ngOnChanges(changes: SimpleChanges): void {

    if (!this.chart) {
      return;
    }

    this.series = [

      {

        name: this.chart.seriesName,

        data: this.chart.data

      }

    ];

    this.xaxis = {

      categories: this.chart.categories

    };

  }

}