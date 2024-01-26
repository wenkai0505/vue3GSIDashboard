import { Enums } from '../constants/productType';

// Assuming Enums and ProductTypes are imported and contain the needed values

type Rate = number;

export interface GameProviderRates {
    PHP: Rate;
    KVND: Rate;
    SGD: Rate;
    MYR: Rate;
    CNY: Rate;
    THB: Rate;
    USD: Rate;
    IDR: Rate;
    // ... any other currencies
}

export interface GameProvider {
    provider: Products;
    providerName: string; // Changed to string to match dynamic creation
    rates: GameProviderRates;
}

export interface GameTypeSheet {
    gameType: Enums;
    providers: GameProvider[];
}

export enum Products {
    WOW = "WOW",
    Habanero = "Habanero",
    Skywind = "Skywind",
    Live22 = "Live 22",
    JDB = "JDB",
    EBet = "EBet",
    Yggdrasil = "Yggdrasil",
    BBIN = "BBIN",
    CQ9 = "CQ9",
    PP = "PP"
}