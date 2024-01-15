export enum Enums {
  /** 自動派發 */
  AutoDistribution = 1,

  /** 人工派發 */
  ManualDistribution
}

export const I18nKeys: Record<Enums | 0, string> = {
  /** 未定義(全部) */
  0: "common.all",
  [Enums.AutoDistribution]: "distribution_type.auto_distribution",
  [Enums.ManualDistribution]: "distribution_type.manual_distribution"
}
