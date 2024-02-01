import { STATISTICS } from "@/utils/constants"
import { ENV_MODE_ENUM } from "src/hook/useEnv"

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

  const loginLogoImg = (mode: ENV_MODE_ENUM) => {
    switch (mode) {
      case ENV_MODE_ENUM.ADMIN:
        return new URL(`../assets/images/login/admin-logo.png`, import.meta.url).href
      case ENV_MODE_ENUM.GENERAL_AGENT:
        return new URL(`../assets/images/login/general-agent-logo.png`, import.meta.url).href
      case ENV_MODE_ENUM.AGENT:
        return new URL(`../assets/images/login/agent-logo.png`, import.meta.url).href
      default:
        return ""
    }
  }

  const successIcon = () => new URL(`../assets/images/common/success.png`, import.meta.url).href

  const promotionEventBanner = () => new URL(`../assets/images/common/promotion-event-banner.png`, import.meta.url).href

  return {
    statisticsImg,
    logoImg,
    loginLogoImg,
    successIcon,
    promotionEventBanner
  }
}
