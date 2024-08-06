import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { useRouterStore } from "src/stores/routerStore"
// import { ComponentInternalInstance, getCurrentInstance } from 'vue';
// import { Modal } from 'view-ui-plus';
import type { BaseResponse } from "@/api/response.type"
import needMockApi from "src/api/mock.api.list"
import { useEnv } from "src/hook/useEnv"
import { useTimeZoneStore } from "@/stores/timezoneStore"
import Vrouter from "../router" // 直接從路由引入路由對象
import { ERROR_CODE } from "@/utils/constants"

// 目前後端資料格式尚未修正為BaseResponse格式, 所以先開後門允許string
interface Error<T> {
  message: string
  status: number
  data: BaseResponse<T> | string
}

let responseErrorData: Error<object>

// const modalOut = () => {
//   (Modal as any).confirm({
//     title: '系统忙碌，請重新登入',
//     onOk: () => {
//       sessionStorage.removeItem('publicToken');
//       sessionStorage.removeItem('userData');
//       location.reload();
//     },
//   });
// };

let { envData, isAgentMode } = useEnv()
const timezoneStroe = useTimeZoneStore()

const { VITE_APP_BASE_API, VITE_APP_BASE_API_PATH, VITE_IS_MOCK, VITE_APP_MOCK_BASE_API_PATH } = envData()
const instance: AxiosInstance = axios.create({
  baseURL: `${VITE_APP_BASE_API}`,
  timeout: 30000,
  headers: {
    "Content-type": "application/json"
  }
})

// 使用Vue.config.globalProperties實例上的方法在proxy裡面可以找到
// 因此可以解決this.$Message 諸如此類問題
// const { proxy } = getCurrentInstance() as ComponentInternalInstance

instance.interceptors.request.use(
  (config) => {
    if (VITE_IS_MOCK && config.name && ~needMockApi.indexOf(config.name)) {
      config.baseURL = `http://${VITE_APP_MOCK_BASE_API_PATH}${config.fixedApiPath || VITE_APP_BASE_API_PATH}`
    } else {
      config.baseURL += `${config.fixedApiPath || VITE_APP_BASE_API_PATH}`
    }

    const { useFormData = false } = config
    if (useFormData) {
      config.headers["Content-Type"] = "multipart/form-data"
    }

    const { needToken = true } = config
    if (needToken) {
      const auth = `Bearer ${sessionStorage.getItem("publicToken")}`
      config.headers.Authorization = auth
    }

    const { needTimeZone = true } = config
    if (!needTimeZone || !isAgentMode) {
      return config
    }

    if (config.method === "get") {
      if (config.params instanceof URLSearchParams) {
        config.params.append("report_timezone_type", `${timezoneStroe.timeZone}`)
      } else {
        config.params = { ...config.params, report_timezone_type: timezoneStroe.timeZone }
      }
    } else {
      config.data = { ...config.data, report_timezone_type: timezoneStroe.timeZone }
    }

    return config
  },
  (error) => Promise.reject(error)
)

instance.interceptors.response.use(
  (response) => {
    switch (response.data.code) {
      case "400":
      case "401":
      case "402":
      case "403":
      case "404":
      case "405":
      case "406":
      case "407":
        ;(Vrouter as any).push({ name: "ErrorPage" })
        break
      case 901009:
        localStorage.clear()
        sessionStorage.clear()
        window.location.assign("https://www.myip.com/")
        break
      default:
        break
    }
    // const hasDisposition = response.request.getResponseHeader(
    //   'Content-Disposition'
    // );
    // if (hasDisposition && hasDisposition.indexOf("utf-8''") > -1) {
    //   const data = response.data;
    //   data.fileName = decodeURIComponent(
    //     hasDisposition.split("utf-8''")[1].split('.')[0]
    //   );
    //   return data;
    // }
    return response.data
  },
  (error) => {
    // const errorData = error.response;
    // if (errorData) modalOut();
    console.log("error")

    const { status, data } = error.response

    if (data) {
      const { code, msg } = data
      const { go } = useRouterStore()

      switch (code) {
        case 901005: // 暫時寫死，之後優化
          localStorage.removeItem("publicToken")
          localStorage.removeItem("tabData")
          localStorage.removeItem("userData")
          go("Login")
          break
        case ERROR_CODE.Enums.No_Token:
          sessionStorage.removeItem("publicToken")
          sessionStorage.removeItem("tabData")
          sessionStorage.removeItem("userData")
          go("Login")
          break
        default:
          return Promise.resolve(responseErrorData.data)
      }
      return
    }

    responseErrorData = {
      message: error.message,
      status,
      data
    }

    return Promise.resolve(responseErrorData.data)
  }
)

export const get = async function <T>(url: string, params: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.get(url, { ...config, params })
}

export const post = async function <T>(url: string, data: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.post(url, data, config)
}
export const put = async function <T>(url: string, data: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.put(url, data, config)
}

export const deleteData = async function <T>(
  url: string,
  data: any,
  config?: AxiosRequestConfig
): Promise<BaseResponse<T>> {
  return instance.delete(url, data)
}

export default instance
