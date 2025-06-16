export enum Enums {
  /** 一列滑動 */
  SINGLE_COLUMN = 0,

  /** 多列 */
  MULTIPLE_COLUMNS = 1,

  /** 3列滑动 */
  COLUMNS_3 = 2
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.SINGLE_COLUMN]: "cms.single_column_slide",
  [Enums.MULTIPLE_COLUMNS]: "cms.multiple_columns",
  [Enums.COLUMNS_3]: "cms.column_3"
}
