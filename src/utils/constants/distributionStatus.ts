export enum Enums {
  /** 啟用 */
  Distributed = 1,

  /** 停用 */
  NotDistributed,

  Reject
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.Distributed]: "distribution_type.distributed",
  [Enums.NotDistributed]: "distribution_type.not_distributed",
  [Enums.Reject]: "distribution_type.rejected"
}
