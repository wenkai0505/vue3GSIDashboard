export enum Enums {
  /** 遊戲消息 */
  GameNews = 0,

  /** 活動消息 */
  EventNews,

  /** 系統線路類 */
  SystemLineClass,

  /** 功能更新 */
  FeatureUpdates,

  /** 總代最新消息 */
  LatestNewsFromGeneralAgent
}

export const I18nKeys: Record<Enums | 0, string> = {
  [Enums.GameNews]: "announcement_type.game_news",
  [Enums.EventNews]: "announcement_type.event_news",
  [Enums.SystemLineClass]: "announcement_type.system_line_class",
  [Enums.FeatureUpdates]: "announcement_type.feature_updates",
  [Enums.LatestNewsFromGeneralAgent]: "announcement_type.latest_news_from_general_agent"
}
