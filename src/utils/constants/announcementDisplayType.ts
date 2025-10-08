export enum Enums {
  /** 全內容 */
  ALL_CONTENT = 1,

  /** 圖片 */
  IMAGES = 2,

  /** 跑馬燈 */
  MARQUEE = 3
}
// TODO
export const I18nKeys: Record<Enums, string> = {
  [Enums.ALL_CONTENT]: "display_object_type.active_message",
  [Enums.IMAGES]: "display_object_type.game_news",
  [Enums.MARQUEE]: "display_object_type.feature_update"
}
