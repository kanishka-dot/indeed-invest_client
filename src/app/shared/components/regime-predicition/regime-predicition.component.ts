import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RegimePrediction } from '../../../models/RegimePrediction';
import { FormsModule } from '@angular/forms';
import { RegimeForecastService } from '../../../services/RegimeForecastService';

@Component({
  selector: 'app-regime-prediction',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './regime-predicition.component.html',
  styleUrls: ['./regime-predicition.component.css']
})
export class RegimePredictionComponent {

    constructor(private regimeForecastService: RegimeForecastService){

    }

  @Input() showIndexSelector: boolean = true;

  // Symbol provided by parent
  @Input()
  selectedSymbol: string = '';

  selectedIndex: 'ASPI' | 'S&P SL20' = 'ASPI';

  @Output() indexChange = new EventEmitter<'ASPI' | 'S&P SL20'>();

  @Input()
  loading = false;


  onIndexChange() {
    this.indexChange.emit(this.selectedIndex);
  }

  @Input()
  prediction: RegimePrediction | null = {

    predictedRegime: 'Bear',

    confidence: 84.6,

    bullProbability: 10,

    bearProbability: 84,

    neutralProbability: 6,

    predictionDate: '26 Jul 2026',

  };

  @Output()
  forecast = new EventEmitter<void>();

  

  forecastRegime() {
    console.log("call from Regime")
    const mysymbol = this.showIndexSelector
      ? this.selectedIndex
      : this.selectedSymbol;
    this.loading = true

    if (this.showIndexSelector) {
          console.log("call for Regime method")
      this.forecastSP(mysymbol);
    } else {
            console.log("call for individual stock")
      this.forecastSymbol(mysymbol);
    }

  }

  private forecastSP(symbol: string) {
    this.regimeForecastService.getForecastRegime(symbol).subscribe({
      next: (response) => {
        this.prediction = response;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        console.error('Forecast failed', error);
      }
    });
  }

    private forecastSymbol(symbol: string) {
    this.regimeForecastService.getForecastRegimeBySymbol(symbol).subscribe({
      next: (response) => {
        this.prediction = response;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        console.error('Forecast failed', error);
      }
    });
  }

  get regimeClass(): string {

    if (!this.prediction) return '';

    switch (this.prediction.predictedRegime) {

      case 'Bull':
        return 'bull';

      case 'Bear':
        return 'bear';

      default:
        return 'neutral';

    }

  }

}