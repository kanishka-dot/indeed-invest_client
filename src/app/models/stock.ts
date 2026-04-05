export interface Stock {
    id: number;
    symbol: string;
    name: string;
    isin: string;
    issueDate: Date;
    quantityIssued: number;
    parValue: number;
    issuedPrice: number;
    lastTradedPrice: number;
    hiTrade: number;
    lowTrade: number;
    closingPrice: number;
    marketCap: number;
    marketCapPercentage: number;
    symbolIndexShareVolume: number;
    change: number;
    changePercentage: number;

}