export function useEnv() {
  /*
    isMode 有以下三種狀態, 由於有三種狀態, 不可再用true/false去判斷
    總控: .env.tesing => Admin
    總代: .env.agent => Agent
    代理: .env.generalAgent => GeneralAgent
  */
  const isMode = () => process.env.VUE_APP_MODE
  const version = () => process.env.VUE_APP_SITE_VERSION

  return {
    isMode,
    version
  }
}
