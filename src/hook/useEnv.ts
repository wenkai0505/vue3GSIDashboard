import { useEnvInfoStore } from "src/stores/envStore"

export function useEnv() {
  /*
    isMode 有以下三種狀態, 由於有三種狀態, 不可再用true/false去判斷
    總控: .env.tesing => admin
    總代: .env.agent => agent
    代理: .env.generalAgent => generalAgent
  */
  const getModeEnv = () => {
    let { envInfo } = useEnvInfoStore()
    //console.log(import.meta.env)
    switch (envInfo.mode) {
      case "agent":
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://staging.gsimw.com/api",
          VITE_APP_MODE: "agent",
          VITE_APP_SITE_VERSION: "0.0.0"
        }
      case "generalAgent":
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://staging.gsimw.com/api",
          VITE_APP_MODE: "generalAgent",
          VITE_APP_SITE_VERSION: "0.0.0"
        }
      case "admin":
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://staging.gsimw.com/api",
          VITE_APP_MODE: "admin",
          VITE_APP_SITE_VERSION: "0.0.0"
        }

      default:
        return {
          VITE_APP_TITLE: "Quasar Core",
          VITE_APP_BASE_API: "https://localhost:8080/api",
          VITE_APP_MODE: "admin",
          VITE_APP_SITE_VERSION: "0.0.0"
        }
    }
  }
  const envData = () => getModeEnv()
  // const version = () => process.env.VUE_APP_SITE_VERSION

  return {
    envData
    // isMode,
    // version
  }
}
