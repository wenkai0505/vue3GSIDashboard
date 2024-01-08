export enum Enums {
  /** 開站相關 */
  WebsiteOpening = 1,

  /** 總代申請 */
  GeneralAgentApplication,

  /** 技術教學 */
  TechnologyTeaching,

  /** 客服指導 */
  CustomerService,

  /** API文件相關 */
  APIFile
}

export const I18nKeys: Record<Enums, string> = {
  [Enums.WebsiteOpening]: "download_type.website_opening",
  [Enums.GeneralAgentApplication]: "download_type.general_agent_application",
  [Enums.TechnologyTeaching]: "download_type.technology_teaching",
  [Enums.CustomerService]: "download_type.customer_service",
  [Enums.APIFile]: "download_type.api_file"
}
