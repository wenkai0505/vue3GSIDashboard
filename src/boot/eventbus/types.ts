import * as Response from "src/api/response.type"

export type Events = {
  /** 顯示/隱藏篩選器 */
  toggleVisibles: () => void

  /**
   * 控制Stepper元件的步驟
   * @param arrow (true: 下一步; false: 上一步)
   * @returns
   */
  nextPrevSteps: (arrow: boolean) => void

  /** AI銷售助手事件 */
  handleAIHelperEvent: (data: Response.AIHelperEvent) => void
}
