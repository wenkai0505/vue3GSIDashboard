export enum Enums {
  /** head 區塊自訂代碼 */
  HEAD = "head",

  /**  body 起始區自訂代碼 */
  BODY_START = "body_start",

  /**  body 結尾區自訂代碼 */
  BODY_END = "body_end",

  /**  轉換追蹤事件代碼(首頁) */
  EVENT_HOMEPAGE = "event_homepage",

  /**  轉換追蹤事件代碼(存款) */
  EVENT_DEPOSIT = "event_deposit"
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.HEAD]: "seo.global",
  [Enums.BODY_START]: "seo.body_start",
  [Enums.BODY_END]: "seo.body_end",
  [Enums.EVENT_HOMEPAGE]: "seo.event_homepage",
  [Enums.EVENT_DEPOSIT]: "seo.event_deposit"
}

export const ShowItem: Record<Enums, boolean> = {
  [Enums.HEAD]: true,
  [Enums.BODY_START]: false,
  [Enums.BODY_END]: false,
  [Enums.EVENT_HOMEPAGE]: true,
  [Enums.EVENT_DEPOSIT]: true
}

export const ShowEnabled: Record<Enums, boolean> = {
  [Enums.HEAD]: false,
  [Enums.BODY_START]: false,
  [Enums.BODY_END]: false,
  [Enums.EVENT_HOMEPAGE]: true,
  [Enums.EVENT_DEPOSIT]: true
}

export const InputType: Record<Enums, string> = {
  [Enums.HEAD]: "textarea",
  [Enums.BODY_START]: "textarea",
  [Enums.BODY_END]: "textarea",
  [Enums.EVENT_HOMEPAGE]: "text",
  [Enums.EVENT_DEPOSIT]: "text"
}
