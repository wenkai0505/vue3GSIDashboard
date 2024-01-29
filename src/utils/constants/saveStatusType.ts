export enum Enums {
  /** 成功 */
  Success = 1,

  /** 審核中 */
  UnderReview,

  /** 失敗 */
  Fail,

  /** 失敗-標籤阻擋 */
  FailedTagBlocking
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Success]: "save_status_type.success",
  [Enums.UnderReview]: "save_status_type.under_review",
  [Enums.Fail]: "save_status_type.fail",
  [Enums.FailedTagBlocking]: "save_status_type.failed_tag_blocking"
}
