import { useQuasar } from "quasar"
import { useEnv } from "src/hook/useEnv"
import { ERROR_CODE } from "@/utils/constants"
import { getExportExcel } from "@/api/common"

export function useExport() {
  const $q = useQuasar()
  const { envData } = useEnv()
  const { VITE_APP_BASE_API } = envData()

  async function getExportPath(uuid: string) {
    const sendData = {
      uuid: uuid
    }
    const res = await getExportExcel(sendData)
    if (res?.code === 0) {
      const fileUrl =
        res.data.path.startsWith("http://") || res.data.path.startsWith("https://")
          ? res.data.path
          : `${VITE_APP_BASE_API}/${res.data.path}`
      const response = await fetch(fileUrl)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.style.display = "none"
      link.href = url
      // 從 URL 中提取檔案名稱
      const fileName = fileUrl.split("/").pop() || "download"
      link.setAttribute("download", fileName)
      document.body.appendChild(link)
      link.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(link)
    } else if (res?.code === ERROR_CODE.Enums.PROCESSING) {
      setTimeout(() => {
        getExportPath(uuid)
      }, 3000)
    } else {
      $q.notify({
        type: "negative",
        message: res.msg,
        position: "top",
        timeout: 300
      })
    }
  }

  return { getExportPath }
}
