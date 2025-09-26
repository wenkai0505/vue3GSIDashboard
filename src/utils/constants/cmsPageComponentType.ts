export enum Enums {
  /** 輪播圖 */
  SLIDER = 101,

  /** 標題文字 */
  TEXT = 102,

  /** 圖片 */
  IMAGE = 103,

  /** 遊戲入口 */
  GAME_ENTRANCE = 104
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.SLIDER]: "cms.slider",
  [Enums.TEXT]: "cms.text",
  [Enums.IMAGE]: "cms.image",
  [Enums.GAME_ENTRANCE]: "cms.game_entrance"
}

export const ImageName: Record<Enums, string> = {
  [Enums.SLIDER]: "slider",
  [Enums.TEXT]: "",
  [Enums.IMAGE]: "image",
  [Enums.GAME_ENTRANCE]: "game-entrance"
}
export const Label: Record<Enums, string> = {
  [Enums.SLIDER]: "",
  [Enums.TEXT]: "cms.title_text",
  [Enums.IMAGE]: "",
  [Enums.GAME_ENTRANCE]: ""
}
export const AltTag: Record<Enums, boolean> = {
  [Enums.SLIDER]: true,
  [Enums.TEXT]: false,
  [Enums.IMAGE]: true,
  [Enums.GAME_ENTRANCE]: false
}
export const OpeningMethod: Record<Enums, boolean> = {
  [Enums.SLIDER]: true,
  [Enums.TEXT]: false,
  [Enums.IMAGE]: true,
  [Enums.GAME_ENTRANCE]: false
}
export const UseFakeDialog: Record<Enums, boolean> = {
  [Enums.SLIDER]: false,
  [Enums.TEXT]: true,
  [Enums.IMAGE]: false,
  [Enums.GAME_ENTRANCE]: false
}
export const DialogWidth: Record<Enums, string> = {
  [Enums.SLIDER]: "58rem",
  [Enums.TEXT]: "",
  [Enums.IMAGE]: "58rem",
  [Enums.GAME_ENTRANCE]: "31.25rem"
}
