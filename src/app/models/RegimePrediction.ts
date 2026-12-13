  export interface RegimePrediction {

    predictedRegime: 'Bear' | 'Neutral' | 'Bull';

    confidence: number;

    bearProbability: number;

    neutralProbability: number;

    bullProbability: number;

    predictionDate: string;

}