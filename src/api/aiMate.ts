// composables/useAiMateApi.ts
import { ref } from "vue"

// === 設定區 ===
// 在真實專案中，建議將 Key 放在 .env 檔案 (import.meta.env.VITE_API_KEY)
const API_KEY = "ak_am_Bn7hby4UzNABiRrDw1FqNT8xYSZPhqnH"
const API_SECRET = "vcTNhNuCbi6bPuRMkCZlpZE5lms65I9m"
const API_BASE_URL = "https://api.aimate.am/api/v1/ai-kol"

export function useAiMateApi() {
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const result = ref<any>(null)

  // --- 內部工具：加密與簽名 ---

  const bufferToHex = (buffer: ArrayBuffer): string => {
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  }

  /**
   * 產生 HMAC-SHA256 簽名
   * @param contentBody 對於 POST 是 JSON 字串，對於無參數 GET 是空字串
   */
  const generateSignature = async (contentBody: string) => {
    const timestamp = Math.floor(Date.now() / 1000).toString()

    // 簽名規則：Body內容 + 時間戳
    // 注意：Python 的 separators=(",", ":") 代表 JSON 無空格
    const message = contentBody + timestamp

    const encoder = new TextEncoder()
    const keyData = encoder.encode(API_SECRET)
    const msgData = encoder.encode(message)

    const cryptoKey = await window.crypto.subtle.importKey("raw", keyData, { name: "HMAC", hash: "SHA-256" }, false, [
      "sign"
    ])

    const signatureBuffer = await window.crypto.subtle.sign("HMAC", cryptoKey, msgData)

    return {
      signature: bufferToHex(signatureBuffer),
      timestamp
    }
  }

  // --- 功能 1: 建立 KOL (POST) ---

  const createKol = async (payload: Record<string, any>) => {
    isLoading.value = true
    error.value = null
    result.value = null // 清空舊資料

    try {
      const url = `${API_BASE_URL}/kols`

      // 1. 準備 Payload (POST 需要 Body)
      const bodyStr = JSON.stringify(payload)

      // 2. 產生簽名 (POST 簽署: JSON字串 + 時間戳)
      const { signature, timestamp } = await generateSignature(bodyStr)

      // 3. 發送請求
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": API_KEY,
          "X-Signature": signature,
          "X-Timestamp": timestamp
        },
        body: bodyStr
      })

      const resData = await response.json()

      if (!response.ok) {
        throw new Error(resData.message || `Create KOL Failed: ${response.status}`)
      }

      result.value = resData
      return resData
    } catch (err: any) {
      console.error("Create KOL Error:", err)
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  // --- 功能 2: 取得範例 (GET) ---

  const getExamples = async () => {
    isLoading.value = true
    error.value = null
    result.value = null

    try {
      const url = `${API_BASE_URL}/kols/examples`

      // 1. 準備 Payload (GET 無參數，Body 為空)
      const bodyStr = ""

      // 2. 產生簽名 (GET 簽署: 空字串 + 時間戳 = 純時間戳)
      const { signature, timestamp } = await generateSignature(bodyStr)

      // 3. 發送請求 (GET 不能帶 body)
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": API_KEY,
          "X-Signature": signature,
          "X-Timestamp": timestamp
        }
      })

      const resData = await response.json()

      if (!response.ok) {
        throw new Error(resData.message || `Get Examples Failed: ${response.status}`)
      }

      result.value = resData
      return resData
    } catch (err: any) {
      console.error("Get Examples Error:", err)
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    error,
    result,
    createKol,
    getExamples
  }
}
