export enum Enums {
  /** 優惠通知 */
  DiscountNotification = 1,

  /** 中獎通知 */
  WinningNotification = 2
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.DiscountNotification]: "site_message_type.discount_notification",
  [Enums.WinningNotification]: "site_message_type.winning_notification"
}
