import { useEnvInfoStore, ENV_MODE_ENUM } from "src/stores/envStore"

export { ENV_MODE_ENUM }

export function useEnv() {
  /*
    isMode 有以下三種狀態, 由於有三種狀態, 不可再用true/false去判斷
    總控: .env.tesing => admin
    總代: .env.agent => agent
    代理: .env.generalAgent => generalAgent
  */
  const getModeEnv = () => {
    const { envInfo } = useEnvInfoStore()
    //console.log(import.meta.env)
    const { VITE_IS_MOCK, VITE_APP_MOCK_BASE_API_PATH } = envInfo
    switch (envInfo.mode) {
      case ENV_MODE_ENUM.AGENT:
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://api-stagingagent.gsiwl.com",
          VITE_APP_BASE_API_PATH: "/v1/agent",
          VITE_IS_MOCK: VITE_IS_MOCK,
          VITE_APP_MOCK_BASE_API_PATH,
          VITE_APP_MODE: ENV_MODE_ENUM.AGENT,
          VITE_APP_SITE_VERSION: "0.0.0"
        }
      case ENV_MODE_ENUM.GENERAL_AGENT:
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://api-stagingagent.gsiwl.com",
          VITE_APP_BASE_API_PATH: "/v1/master",
          VITE_IS_MOCK: VITE_IS_MOCK,
          VITE_APP_MOCK_BASE_API_PATH,
          VITE_APP_MODE: ENV_MODE_ENUM.GENERAL_AGENT,
          VITE_APP_SITE_VERSION: "0.0.0"
        }
      case ENV_MODE_ENUM.ADMIN:
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://api-stagingsys.gsiwl.com",
          VITE_APP_BASE_API_PATH: "/v1/system",
          VITE_IS_MOCK: VITE_IS_MOCK,
          VITE_APP_MOCK_BASE_API_PATH,
          VITE_APP_MODE: ENV_MODE_ENUM.ADMIN,
          VITE_APP_SITE_VERSION: "0.0.0"
        }

      default:
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://api-stagingsys.gsiwl.com",
          VITE_APP_BASE_API_PATH: "/v1/system",
          VITE_IS_MOCK: VITE_IS_MOCK,
          VITE_APP_MOCK_BASE_API_PATH,
          VITE_APP_MODE: ENV_MODE_ENUM.ADMIN,
          VITE_APP_SITE_VERSION: "0.0.0"
        }
    }
  }
  const envData = () => getModeEnv()
  // const version = () => process.env.VUE_APP_SITE_VERSION
  const appMode = getModeEnv().VITE_APP_MODE
  const isAdminMode = appMode === ENV_MODE_ENUM.ADMIN
  const isGeneralAgentMode = appMode === ENV_MODE_ENUM.GENERAL_AGENT
  const isAgentMode = appMode === ENV_MODE_ENUM.AGENT
  return {
    envData,
    appMode,
    isAdminMode,
    isGeneralAgentMode,
    isAgentMode
    // isMode,
    // version
  }
}
