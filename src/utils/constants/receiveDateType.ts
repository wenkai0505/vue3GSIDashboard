export enum Enums {
  /**建立時間 */
  Created = 0,
  /** 派發時間 */
  Distribution = 1,
  /** 領取 */
  Collection = 2,
  /** 逾期 */
  Overdue = 3
}

export const I18nKeys: Record<Enums, string> = {
  /** 未定義(全部) */
  [Enums.Created]: "common.created_on",
  [Enums.Distribution]: "common.distribution_time",
  [Enums.Collection]: "common.collection_time",
  [Enums.Overdue]: "common.overdue_time"
}
