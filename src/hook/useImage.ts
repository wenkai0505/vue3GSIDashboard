import { STATISTICS } from "@/utils/constants"

export function useImage() {
  const statisticsImg = (label: STATISTICS.Enums) => {
    switch (label) {
      case STATISTICS.Enums.TodayBetting:
        return new URL(`../assets/images/common/icon-card-bet.svg`, import.meta.url).href
      case STATISTICS.Enums.TodayWinloss:
        return new URL(`../assets/images/common/icon-card-profit-and-loss.svg`, import.meta.url).href
      case STATISTICS.Enums.YesterdayBetting:
        return new URL(`../assets/images/common/icon-card-yesterday-bet.svg`, import.meta.url).href
      case STATISTICS.Enums.YesterdayWinloss:
        return new URL(`../assets/images/common/icon-card-yesterday-profit-and-loss.svg`, import.meta.url).href
      default:
        return ""
    }
  }

  const logoImg = () => new URL(`../assets/logo.gif`, import.meta.url).href

  return {
    statisticsImg,
    logoImg
  }
}
