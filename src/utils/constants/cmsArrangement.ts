export enum Enums {
  /** 一列滑動 */
  SINGLE_COLUMN = 0,

  /** 多列 */
  MULTIPLE_COLUMNS
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.SINGLE_COLUMN]: "cms.single_column_slide",
  [Enums.MULTIPLE_COLUMNS]: "cms.multiple_columns"
}
