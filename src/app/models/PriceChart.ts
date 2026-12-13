export interface PriceChart {
    title: string,
    subtitle: string,
    seriesName: string,
    categories: string[],
    data: number[],
    latestValue: number,
    highestValue: number,
    lowestValue: number

}