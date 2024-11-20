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
      const fileUrl = `${VITE_APP_BASE_API}/${res.data.path}`
      // 生成一個隱藏的 <a> 標籤
      const a = document.createElement("a")
      a.href = fileUrl
      a.style.display = "none"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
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
