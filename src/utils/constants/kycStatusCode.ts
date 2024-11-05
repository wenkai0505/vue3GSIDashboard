export enum Enums {
    REVIEWING = 1,
    VERIFIED = 2,
    REJECTED = 3,
    UNSUBMITTED = 4,
  }

export const I18nKeys: Record<Enums, string> = {
  [Enums.REVIEWING]: "member.kyc.status_pending",
  [Enums.VERIFIED]: "member.kyc.status_success",
  [Enums.REJECTED]: "member.kyc.status_failed",
  [Enums.UNSUBMITTED]: "member.kyc.UNSUBMITTED",
}