// composables/useAiMateApi.ts
import { ref } from "vue"
import type * as Response from "src/api/response.type"

export function useAIKol() {
  const API_KEY = "ak_am_Bn7hby4UzNABiRrDw1FqNT8xYSZPhqnH"
  const API_SECRET = "vcTNhNuCbi6bPuRMkCZlpZE5lms65I9m"

  const isLoading = ref(false)
  const kolsExamples = ref<Response.GetKolsExamples>([])
  const myKols = ref<Response.GetKolsExamples>([])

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

  const createKol = async (payload: Response.Kol) => {
    isLoading.value = true
    try {
      const url = `https://api.aimate.am/api/v1/ai-kol/kols`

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

      return resData
    } catch (err: any) {
      console.error("Create KOL Error:", err)
    } finally {
      isLoading.value = false
    }
  }

  // --- 功能 2: 取得範例 (GET) ---

  const getExamples = async () => {
    isLoading.value = true

    try {
      const url = `https://api.aimate.am/api/v1/ai-kol/kols/examples`
      // const url = `https://api.aimate.am/api/v1/ai-kol/kols`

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

      kolsExamples.value = resData
    } catch (err: any) {
      console.error("Get Examples Error:", err)
    } finally {
      isLoading.value = false
    }
  }

  // --- 功能 3: 取得我的kols (GET) ---

  const getMyKols = async () => {
    isLoading.value = true

    try {
      const url = `https://api.aimate.am/api/v1/ai-kol/kols`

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
        throw new Error(resData.message || `Get My Kols Failed: ${response.status}`)
      }

      myKols.value = resData
      return resData
    } catch (err: any) {
      console.error("Get My Kols Error:", err)
    } finally {
      isLoading.value = false
    }
  }

  // --- 功能 4: 新增貼文 (POST) ---
  const createKolPost = async (payload: Record<string, any>) => {
    isLoading.value = true
    try {
      const url = `https://api.aimate.am/api/v1/ai-kol/posts`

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
        throw new Error(resData.message || `Create KOL Post Failed: ${response.status}`)
      }

      return resData
    } catch (err: any) {
      console.error("Create KOL Post Error:", err)
    } finally {
      isLoading.value = false
    }
  }

  // --- 功能 5: 上傳圖片轉取得圖片url (POST) ---
  const uploadImageToGetUrl = async (payload: File) => {
    isLoading.value = true
    try {
      const url = `https://api.aimate.am/api/v1/ai-kol/upload/temp`

      // 1. 準備 Payload (POST 需要 Body)
      const formData = new FormData()
      formData.append("file", payload)

      // 2. 發送請求(此api不需要簽名)
      const response = await fetch(url, {
        method: "POST",
        body: formData
      })

      const resData = await response.json()

      if (!response.ok) {
        throw new Error(resData.message || `Create KOL Post Failed: ${response.status}`)
      }

      return resData
    } catch (err: any) {
      console.error("Create KOL Post Error:", err)
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    kolsExamples,
    myKols,
    getExamples,
    getMyKols,
    createKol,
    createKolPost,
    uploadImageToGetUrl
  }
}
