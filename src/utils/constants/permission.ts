export const enum Enums {
  /*首頁*/

  A_M_HOME_MANAGEMENT = 3200000,

  A_F_HOME_SETTING = 3200100,
  A_A_HOME_SETTING_VIEW = 3200101,

  /** 帳號管理 */
  S_M_ACCOUNT_MANAGEMENT = 1010000,
  M_M_ACCOUNT_MANAGEMENT = 2010000,
  A_M_ACCOUNT_MANAGEMENT = 3010000,

  /** 管理者帳號管理 */
  S_F_BACKOFFICE_ACCOUNT = 1010100,
  M_F_BACKOFFICE_ACCOUNT = 2010100,
  A_F_BACKOFFICE_ACCOUNT = 3010100,

  /** 管理者帳號管理_VIEW */
  S_A_BACKOFFICE_ACCOUNT_VIEW = 1010101,
  M_A_BACKOFFICE_ACCOUNT_VIEW = 2010101,
  A_A_BACKOFFICE_ACCOUNT_VIEW = 3010101,

  /** 管理者帳號管理_EDIT */
  S_A_BACKOFFICE_ACCOUNT_EDIT = 1010102,
  M_A_BACKOFFICE_ACCOUNT_EDIT = 2010102,
  A_A_BACKOFFICE_ACCOUNT_EDIT = 3010102,

  /** 權限設定 */
  S_F_PERMISSION_SETTING = 1010200,
  M_F_PERMISSION_SETTING = 2010200,
  A_F_PERMISSION_SETTING = 3010200,

  /** 權限設定_VIEW */
  S_A_PERMISSION_SETTING_VIEW = 1010201,
  M_A_PERMISSION_SETTING_VIEW = 2010201,
  A_A_PERMISSION_SETTING_VIEW = 3010201,

  /** 權限設定_EDIT */
  S_A_PERMISSION_SETTING_EDIT = 1010202,
  M_A_PERMISSION_SETTING_EDIT = 2010202,
  A_A_PERMISSION_SETTING_EDIT = 3010202,

  /** 操作紀錄 */
  S_F_USER_ACTION_LOG = 1010300,
  M_F_USER_ACTION_LOG = 2010300,
  A_F_USER_ACTION_LOG = 3010300,

  /** 操作紀錄_VIEW */
  S_A_USER_ACTION_LOG_VIEW = 1010301,
  M_A_USER_ACTION_LOG_VIEW = 2010301,
  A_A_USER_ACTION_LOG_VIEW = 3010301,

  /** 操作紀錄_EDIT */
  S_A_USER_ACTION_LOG_EDIT = 1010302,
  M_A_USER_ACTION_LOG_EDIT = 2010302,
  A_A_USER_ACTION_LOG_EDIT = 3010302,

  /** 會員管理 */
  A_M_MEMBER_MANAGEMENT = 3100000,

  /** 會員列表 */
  A_F_MEMBER_LIST = 3100100,
  A_A_MEMBER_LIST_VIEW = 3100101,
  A_A_MEMBER_LIST_EDIT = 3100102,

  /** 會員層級 */
  A_F_MEMBER_LEVEL = 3100200,
  A_A_MEMBER_LEVEL_VIEW = 3100201,
  A_A_MEMBER_LEVEL_EDIT = 3100202,

  /** 會員額度調整 */
  A_F_MEMBER_QUOTA = 3100300,
  A_A_MEMBER_QUOTA_VIEW = 3100301,
  A_A_MEMBER_QUOTA_EDIT = 3100302,

  /** 會員標籤管理 */
  A_F_MEMBER_TAGS = 3100400,
  A_A_MEMBER_TAGS_VIEW = 3100401,
  A_A_MEMBER_TAGS_EDIT = 3100402,

  /** 禮金明細 */
  A_M_GIFT = 3150000,
  A_F_GIFT_DETAIL = 3150100,
  A_A_GIFT_DETAIL_VIEW = 3150101,
  A_A_GIFT_DETAIL_EDIT = 3150102,

  /** 出入款審核 */
  A_M_TRANSACTION_MANAGEMENT = 3110000,

  /** 會員存款 */
  A_F_DEPOSIT_VERIFY = 3110100,
  A_A_DEPOSIT_VERIFY_VIEW = 3110101,
  A_A_DEPOSIT_VERIFY_EDIT = 3110102,

  /** 會員出款 */
  A_F_WITHDRAWAL_VERIFY = 3110200,
  A_A_WITHDRAWAL_VERIFY_VIEW = 3110201,
  A_A_WITHDRAWAL_VERIFY_EDIT = 3110202,

  /** 佣金管理 */
  A_M_REBATE_MANAGEMENT = 3160000,

  /** 佣金設定 */
  A_F_REBATE_SETUP = 3160100,
  A_A_REBATE_SETUP_VIEW = 3160101,
  A_A_REBATE_SETUP_EDIT = 3160102,

  /** 佣金明細 */
  A_F_REBATE_DETAIL = 3160200,
  A_A_REBATE_DETAIL_VIEW = 3160201,
  A_A_REBATE_DETAIL_EDIT = 3160202,

  /** 優惠管理 */
  A_M_PROMOTION_MANAGEMENT = 3140000,

  /** 優惠設定 */
  A_F_PROMOTION_SETTINGS = 3140100,
  A_A_PROMOTION_SETTINGS_VIEW = 3140101,
  A_A_PROMOTION_SETTINGS_EDIT = 3140102,

  /** 優惠審核 */
  A_F_PROMOTION_VERIFY = 3140200,
  A_A_PROMOTION_VERIFY_VIEW = 3140201,
  A_A_PROMOTION_VERIFY_EDIT = 3140202,

  /** 會員代理 */
  A_M_AFFILIATE_MANAGEMENT = 3170000,

  /** 代理佣金設定 */
  A_F_AFFILIATE_SETUP = 3170100,
  A_A_AFFILIATE_SETUP_VIEW = 3170101,
  A_A_AFFILIATE_SETUP_EDIT = 3170102,

  /** 代理佣金明細 */
  A_F_AFFILIATE_DETAIL = 3170200,
  A_A_AFFILIATE_DETAIL_VIEW = 3170201,
  A_A_AFFILIATE_DETAIL_EDIT = 3170202,

  /** 代理佣金報表 */
  A_F_AFFILIATE_REPORT = 3170300,
  A_A_AFFILIATE_REPORT_VIEW = 3170301,
  A_A_AFFILIATE_REPORT_EDIT = 3170302,

  /** 系統設定 */
  M_M_SYSTEM_MANAGEMENT = 2090000,
  A_M_SYSTEM_MANAGEMENT = 3090000,

  /** 語系設定 */
  M_F_LOCALIZATION_SETTINGS = 2090100,
  M_A_LOCALIZATION_SETTINGS_VIEW = 2090101,
  M_A_LOCALIZATION_SETTINGS_EDIT = 2090102,
  A_F_LOCALIZATION_SETTINGS = 3090100,
  A_A_LOCALIZATION_SETTINGS_VIEW = 3090101,
  A_A_LOCALIZATION_SETTINGS_EDIT = 3090102,

  /** IP白名單設定 */
  M_F_IP_WHITELIST_SETTINGS = 2090200,
  M_A_IP_WHITELIST_SETTINGS_VIEW = 2090201,
  M_A_IP_WHITELIST_SETTINGS_EDIT = 2090202,
  A_F_IP_WHITELIST_SETTINGS = 3090200,
  A_A_IP_WHITELIST_SETTINGS_VIEW = 3090201,
  A_A_IP_WHITELIST_SETTINGS_EDIT = 3090202,

  /** 備註設置 */
  A_F_NOTE_SETTINGS = 3090300,
  A_A_NOTE_SETTINGS_VIEW = 3090301,
  A_A_NOTE_SETTINGS_EDIT = 3090302,

  /** 版型設定 */
  A_F_TEMPLATE_SETTINGS = 3090400,
  A_A_TEMPLATE_SETTINGS_VIEW = 3090401,
  A_A_TEMPLATE_SETTINGS_EDIT = 3090402,

  /** 網站設置 */
  A_M_WEBSITE_MANAGEMENT = 3120000,

  /** Banner設置 */
  A_F_BANNER_SETTINGS = 3120100,
  A_A_BANNER_SETTINGS_VIEW = 3120101,
  A_A_BANNER_SETTINGS_EDIT = 3120102,

  /** 產品入口圖設置 */
  A_F_PRODUCT_ENTRANCE_SETTINGS = 3120200,
  A_A_PRODUCT_ENTRANCE_SETTINGS_VIEW = 3120201,
  A_A_PRODUCT_ENTRANCE_SETTINGS_EDIT = 3120202,

  /** 網站設定 */
  A_F_WEB_SETTINGS = 3120600,
  A_A_WEB_SETTINGS_VIEW = 3120601,
  A_A_WEB_SETTINGS_EDIT = 3120602,

  /** 網站圖片設定 */
  A_F_WEBIMAGE_SETTINGS = 3120700,
  A_A_WEBIMAGE_SETTINGS_VIEW = 3120701,
  A_A_WEBIMAGE_SETTINGS_EDIT = 3120702,

  /** CMS設定 */
  A_F_CMS_SETTINGS = 3120800,
  A_A_CMS_SETTINGS_VIEW = 3120801,
  A_A_CMS_SETTINGS_EDIT = 3120802,

  /** seo相關設定 */
  A_M_WEBSITE_ANALYTICS_MANAGEMENT = 3120900,
  A_M_WEBSITE_ANALYTICS_VIEW = 3120901,
  A_M_WEBSITE_ANALYTICS_EDIT = 3120902,

  /** 產品熱門遊戲排序 */
  A_F_POPULAR_GAME_SORT = 3120300,
  A_A_POPULAR_GAME_SORT_VIEW = 3120301,
  A_A_POPULAR_GAME_SORT_EDIT = 3120302,

  /** 首頁熱門SLOTS設置 */
  A_F_HOME_POP_SLOT_SETTINGS = 3120400,
  A_A_HOME_POP_SLOT_SETTINGS_VIEW = 3120401,
  A_A_HOME_POP_SLOT_SETTINGS_EDIT = 3120402,

  /** 首頁動態列設置 */
  A_F_HOME_DYNAMIC_PANEL_SETTINGS = 3120500,
  A_A_HOME_DYNAMIC_PANEL_SETTINGS_VIEW = 3120501,
  A_A_HOME_DYNAMIC_PANEL_SETTINGS_EDIT = 3120502,

  /** 產品管理 */
  S_M_PRODUCT_MANAGEMENT = 1070000,
  M_M_PRODUCT_MANAGEMENT = 2070000,
  A_M_PRODUCT_MANAGEMENT = 3070000,

  /** 產品開關 */
  S_F_PRODUCT_SWITCH = 1070100,
  S_A_PRODUCT_SWITCH_VIEW = 1070101,
  S_A_PRODUCT_SWITCH_EDIT = 1070102,
  M_F_PRODUCT_SWITCH = 2070100,
  M_A_PRODUCT_SWITCH_VIEW = 2070101,
  M_A_PRODUCT_SWITCH_EDIT = 2070102,
  A_F_PRODUCT_SWITCH = 3070100,
  A_A_PRODUCT_SWITCH_VIEW = 3070101,
  A_A_PRODUCT_SWITCH_EDIT = 3070102,

  /** 遊戲入口設置 */
  S_F_GAME_ENTRANCE_SETTINGS = 1070200,
  S_A_GAME_ENTRANCE_SETTINGS_VIEW = 1070201,
  S_A_GAME_ENTRANCE_SETTINGS_EDIT = 1070202,
  A_F_GAME_ENTRANCE_SETTINGS = 3070200,
  A_A_GAME_ENTRANCE_SETTINGS_VIEW = 3070201,
  A_A_GAME_ENTRANCE_SETTINGS_EDIT = 3070202,

  /** 產品維護設置 */
  S_F_PRODUCT_MAINTENANCE_SETTINGS = 1070300,
  S_A_PRODUCT_MAINTENANCE_SETTINGS_VIEW = 1070301,
  S_A_PRODUCT_MAINTENANCE_SETTINGS_EDIT = 1070302,

  /** 總代管理 */
  S_M_MASTER_MANAGEMENT = 1060000,
  S_F_MASTER_MANAGEMENT = 1060100,
  S_A_MASTER_MANAGEMENT_VIEW = 1060101,
  S_A_MASTER_MANAGEMENT_EDIT = 1060102,

  /** 代理管理 */
  S_M_AGENT_MANAGEMENT = 1020000,
  M_M_AGENT_MANAGEMENT = 2020000,

  /** 代理營運管理 */
  S_F_AGENCY_OPERATIONS_MANAGEMENT = 1020100,
  S_A_AGENCY_OPERATIONS_MANAGEMENT_VIEW = 1020101,
  S_A_AGENCY_OPERATIONS_MANAGEMENT_EDIT = 1020102,

  /** 代理管理 */
  M_F_AGENCY_MANAGEMENT = 2020100,
  M_A_AGENCY_MANAGEMENT_VIEW = 2020101,
  M_A_AGENCY_MANAGEMENT_EDIT = 2020102,

  /** 金流管理 */
  S_M_PAYMENT_MANAGEMENT = 1080000,
  M_M_PAYMENT_MANAGEMENT = 2080000,
  A_M_PAYMENT_MANAGEMENT = 3080000,

  A_F_GATEWAY_CONNECTION = 3080300, // Function 金流商戶管理
  A_A_GATEWAY_CONNECTION_VIEW = 3080301, // Action 金流商戶管理_VIEW
  A_A_GATEWAY_CONNECTION_EDIT = 3080302, // Action 金流商戶管理_EDIT
  A_F_CRYPTO_EXCHANGE_SETTING = 3080400, // Function 虛擬貨幣出款匯率設定
  A_A_CRYPTO_EXCHANGE_SETTING_VIEW = 3080401, // Action 虛擬貨幣出款匯率設定_VIEW
  A_A_CRYPTO_EXCHANGE_SETTING_EDIT = 3080402, // Action 虛擬貨幣出款匯率設定_EDIT
  A_F_PAYMENT_TYPE_SETTING = 3080500, // Function 支付類型管理
  A_A_PAYMENT_TYPE_SETTING_VIEW = 3080501, // Action 支付類型管理_VIEW
  A_A_PAYMENT_TYPE_SETTING_EDIT = 3080502, // Action 支付類型管理_EDIT

  /** 金流功能 */
  S_F_CASH_FLOW = 1080100,
  S_A_CASH_FLOW_VIEW = 1080101,
  S_A_CASH_FLOW_EDIT = 1080102,
  M_F_CASH_FLOW = 2080100,
  M_A_CASH_FLOW_VIEW = 2080101,
  M_A_CASH_FLOW_EDIT = 2080102,
  A_F_CASH_FLOW = 3080100,
  A_A_CASH_FLOW_VIEW = 3080101,
  A_A_CASH_FLOW_EDIT = 3080102,

  /** 會員出款風控 */
  A_F_WITHDRAWAL_RISK = 3080200,
  A_A_WITHDRAWAL_RISK_VIEW = 3080201,
  A_A_WITHDRAWAL_RISK_EDIT = 3080202,

  /** 公告管理 */
  S_M_ANNOUCEMENT_MANAGEMENT = 1030000,
  M_M_ANNOUCEMENT_MANAGEMENT = 2030000,

  /** 公告管理功能 */
  S_F_ANNOUCEMENT_MANAGEMENT = 1030100,
  S_A_ANNOUCEMENT_MANAGEMENT_VIEW = 1030101,
  S_A_ANNOUCEMENT_MANAGEMENT_EDIT = 1030102,

  /** 最新公告功能 */
  M_F_NEWEST_ANNOUCEMENT = 2030100,
  M_A_NEWEST_ANNOUCEMENT_VIEW = 2030101,
  M_A_NEWEST_ANNOUCEMENT_EDIT = 2030102,

  /** 統計報表 */
  S_M_STATISTIC_REPORT = 1040000,
  M_M_STATISTIC_REPORT = 2040000,
  A_M_STATISTIC_REPORT = 3040000,

  /** 現金報表功能 */
  S_F_CASH_REPORT = 1040100,
  S_A_CASH_REPORT_VIEW = 1040101,
  S_A_CASH_REPORT_EDIT = 1040102,
  S_A_CASH_REPORT_EXPORT = 1040103,
  M_F_CASH_REPORT = 2040100,
  M_A_CASH_REPORT_VIEW = 2040101,
  M_A_CASH_REPORT_EDIT = 2040102,
  M_A_CASH_REPORT_EXPORT = 2040103,
  A_F_CASH_REPORT = 3040100,
  A_A_CASH_REPORT_VIEW = 3040101,
  A_A_CASH_REPORT_EDIT = 3040102,
  A_A_CASH_REPORT_EXPORT = 3040103,

  /** 產品投注報表功能 */
  S_F_PRODUCT_BET_REPORT = 1040200,
  S_A_PRODUCT_BET_REPORT_VIEW = 1040201,
  S_A_PRODUCT_BET_REPORT_EDIT = 1040202,
  S_A_PRODUCT_BET_REPORT_EXPORT = 1040203,
  M_F_PRODUCT_BET_REPORT = 2040200,
  M_A_PRODUCT_BET_REPORT_VIEW = 2040201,
  M_A_PRODUCT_BET_REPORT_EDIT = 2040202,
  M_A_PRODUCT_BET_REPORT_EXPORT = 2040203,
  A_F_PRODUCT_BET_REPORT = 3040500,
  A_A_PRODUCT_BET_REPORT_VIEW = 3040501,
  A_A_PRODUCT_BET_REPORT_EDIT = 3040502,
  A_A_PRODUCT_BET_REPORT_EXPORT = 3040503,

  /** 總代投注報表功能 */
  S_F_MASTER_BET_REPORT = 1040300,
  S_A_MASTER_BET_REPORT_VIEW = 1040301,
  S_A_MASTER_BET_REPORT_EDIT = 1040302,
  S_A_MASTER_BET_REPORT_EXPORT = 1040303,

  /** 代理投注報表功能 */
  M_F_AGENT_BET_REPORT = 2040300,
  M_A_AGENT_BET_REPORT_VIEW = 2040301,
  M_A_AGENT_BET_REPORT_EDIT = 2040302,
  M_A_AGENT_BET_REPORT_EXPORT = 2040303,

  /** 代理佣金報表功能 */
  M_F_AGENT_COMMISSION_REPORT = 2090300,
  M_A_AGENT_COMMISSION_REPORT_VIEW = 2090301,
  M_A_AGENT_COMMISSION_EDIT = 2090303,
  M_A_AGENT_COMMISSION_REPORT_EXPORT = 2090302,

  /** 用戶報表功能 */
  S_F_USER_REPORT = 1040400,
  S_A_USER_REPORT_VIEW = 1040401,
  S_A_USER_REPORT_EDIT = 1040402,
  S_A_USER_REPORT_EXPORT = 1040403,
  M_F_USER_REPORT = 2040400,
  M_A_USER_REPORT_VIEW = 2040401,
  M_A_USER_REPORT_EDIT = 2040402,
  M_A_USER_REPORT_EXPORT = 2040403,
  A_F_USER_REPORT = 3040800,
  A_A_USER_REPORT_VIEW = 3040801,
  A_A_USER_REPORT_EDIT = 3040802,
  A_A_USER_REPORT_EXPORT = 3040803,

  /** 存款紀錄查詢功能 */
  A_F_DEPOSIT_RECORD_INQUIRY = 3040200,
  A_A_DEPOSIT_RECORD_INQUIRY_VIEW = 3040201,
  A_A_DEPOSIT_RECORD_INQUIRY_EDIT = 3040202,
  A_A_DEPOSIT_RECORD_INQUIRY_EXPORT = 3040203,

  /** 出款紀錄查詢功能 */
  A_F_WITHDRAWAL_RECORD_INQUIRY = 3040300,
  A_A_WITHDRAWAL_RECORD_INQUIRY_VIEW = 3040301,
  A_A_WITHDRAWAL_RECORD_INQUIRY_EDIT = 3040302,
  A_A_WITHDRAWAL_RECORD_INQUIRY_EXPORT = 3040303,

  /** 帳變明細功能 */
  A_F_ACCOUNT_FLOW_REPORT = 3040400,
  A_A_ACCOUNT_FLOW_REPORT_VIEW = 3040401,
  A_A_ACCOUNT_FLOW_REPORT_EDIT = 3040402,
  A_A_ACCOUNT_FLOW_REPORT_EXPORT = 3040403,

  /** 投注報表功能 */
  A_F_BET_REPORT = 3040600,
  A_A_BET_REPORT_VIEW = 3040601,
  A_A_BET_REPORT_EDIT = 3040602,
  A_A_BET_REPORT_EXPORT = 3040603,

  /** 投注記錄查詢功能 */
  A_F_BET_RECORD_INQUIRY = 3040700,
  A_A_BET_RECORD_INQUIRY_VIEW = 3040701,
  A_A_BET_RECORD_INQUIRY_EDIT = 3040702,
  A_A_BET_RECORD_INQUIRY_EXPORT = 3040703,

  /** 會員投注報表功能 */
  A_F_MEMBER_BET_REPORT = 3040900,
  A_A_MEMBER_BET_REPORT_VIEW = 3040901,
  A_A_MEMBER_BET_REPORT_EDIT = 3040902,
  A_A_MEMBER_BET_REPORT_EXPORT = 3040903,

  /**每日綜合報表 */
  A_F_OVERVIEW_REPORT = 3041000, // Function 每日綜合報表
  A_A_OVERVIEW_REPORT_VIEW = 3041001, // Action 每日綜合報表_VIEW
  A_A_OVERVIEW_REPORT_EDIT = 3041002, // Action 每日綜合報表_EDIT
  A_A_OVERVIEW_REPORT_EXPORT = 3041003, // Action 每日綜合報表_EXPORT

  /**免費遊戲報表 */
  A_F_FREE_ROUND_REPORT = 3041200, // Function 每日綜合報表
  A_A_FREE_ROUND_REPORT_VIEW = 3041201, // Action 每日綜合報表_VIEW
  A_A_FREE_ROUND_REPORT_EDIT = 3041202, // Action 每日綜合報表_EDIT
  A_A_FREE_ROUND_REPORT_EXPORT = 3041203, // Action 每日綜合報表_EXPORT

  /** 訊息中心 */
  A_M_MESSAGE_CENTER = 3130000,
  A_F_NEWEST_ANNOUCEMENT = 3130100,
  A_A_NEWEST_ANNOUCEMENT_VIEW = 3130101,
  A_A_NEWEST_ANNOUCEMENT_EDIT = 3130102,
  A_F_MEMBER_ANNOUCEMENT = 3130200,
  A_A_MEMBER_ANNOUCEMENT_VIEW = 3130201,
  A_A_MEMBER_ANNOUCEMENT_EDIT = 3130202,
  A_F_MONITORING_SETTINGS = 3130300,
  A_A_MONITORING_SETTINGS_VIEW = 3130301,
  A_A_MONITORING_SETTINGS_EDIT = 3130302,
  A_F_NOTIFICATION_RECORD = 3130400,
  A_A_NOTIFICATION_RECORD_VIEW = 3130401,
  A_A_NOTIFICATION_RECORD_EDIT = 3130402,
  A_F_WARNING_SETTINGS = 3130500,
  A_A_WARNING_SETTINGS_VIEW = 3130501,
  A_A_WARNING_SETTINGS_EDIT = 3130502,
  /** 文檔下載 */
  S_M_FILE_MANAGEMENT = 1050000,
  S_F_DOCUMENT_DOWNLOAD = 1050100,
  S_A_DOCUMENT_DOWNLOAD_VIEW = 1050101,
  S_A_DOCUMENT_DOWNLOAD_EDIT = 1050102,
  M_M_FILE_MANAGEMENT = 2050000,
  M_F_DOCUMENT_DOWNLOAD = 2050100,
  M_A_DOCUMENT_DOWNLOAD_VIEW = 2050101,
  M_A_DOCUMENT_DOWNLOAD_EDIT = 2050102,
  A_M_FILE_MANAGEMENT = 3050000,
  A_F_DOCUMENT_DOWNLOAD = 3050100,
  A_A_DOCUMENT_DOWNLOAD_VIEW = 3050101,
  A_A_DOCUMENT_DOWNLOAD_EDIT = 3050102,

  A_M_COLLABORATION = 3180000, // Menu 合營代理
  A_F_COLLABORATION_SETTING = 3180100,
  A_A_COLLABORATION_SETTING_VIEW = 3180101, // Action 合營代理設定_VIEW
  A_A_COLLABORATION_SETTING_EDIT = 3180102, // Action 合營代理設定_EDIT
  A_F_COLLABORATION_SETTLEMENT = 3180200, // Fuction 合營代理審核
  A_A_COLLABORATION_SETTLEMENT_VIEW = 3180201, // Action 合營代理審核_VIEW
  A_A_COLLABORATION_SETTLEMENT_EDIT = 3180202, // Action 合營代理審核_EDIT
  A_F_COLLABORATION_SETTLEMENT_DETAIL = 3180300, // Fuction 合營代理明細
  A_A_COLLABORATION_SETTLEMENT_DETAIL_VIEW = 3180301, // Action 合營代理明細_VIEW

  A_M_REFERRAL_REBATE_MANAGEMENT = 3190000, // Menu 上級佣金管理
  A_F_REFERRAL_REBATE_SETUP = 3190100, // Function 上級佣金設定
  A_A_REFERRAL_REBATE_SETUP_VIEW = 3190101, // Action 上級佣金設定_VIEW
  A_A_REFERRAL_REBATE_SETUP_EDIT = 3190102, // Action 上級佣金設定_EDIT
  A_F_REFERRAL_REBATE_DETAIL = 3190200, // Function 上級佣金明細
  A_A_REFERRAL_REBATE_DETAIL_VIEW = 3190201, // Action 上級佣金明細_VIEW
  A_A_REFERRAL_REBATE_DETAIL_EDIT = 3190202, // Action 上級佣金明細_EDIT

  A_M_SHAREHOLDER_MANAGEMENT = 3220000, // Menu 股東盤佣金管理
  A_F_SHAREHOLDER_SETUP = 3220100, // Function 股東盤佣金設定
  A_A_SHAREHOLDER_SETUP_VIEW = 3220101, // Action 股東盤佣金設定_VIEW
  A_A_SHAREHOLDER_SETUP_EDIT = 3220102, // Action 股東盤佣金設定_EDIT
  A_F_SHAREHOLDER_DETAIL = 3220200, // Function 股東盤佣金明細
  A_A_SHAREHOLDER_DETAIL_VIEW = 3220201, // Action 股東盤佣金明細_VIEW
  A_A_SHAREHOLDER_DETAIL_EDIT = 3220202, // Action 股東盤佣金明細_EDIT
  A_F_SHAREHOLDER_PARTICIPANT = 3220300, // Function 股東盤參與者
  A_A_SHAREHOLDER_PARTICIPANT_VIEW = 3220301, // Action 股東盤參與者_VIEW
  A_A_SHAREHOLDER_PARTICIPANT_EDIT = 3220302, // Action 股東盤參與者_EDIT

  S_F_AURORA_OVERVIEW_REPORT = 1040500,
  S_A_AURORA_OVERVIEW_REPORT_VIEW = 1040501, // Action Aurora代理報表_VIEW
  S_A_AURORA_OVERVIEW_REPORT_EDIT = 1040502, // Action Aurora代理報表_EDIT
  S_A_AURORA_OVERVIEW_REPORT_EXPORT = 1040503, // Action Aurora代理報表_EXPORT

  S_M_AURORA_AGENT_MANAGEMENT = 1090000, // Menu AURORA代理管理
  S_F_AURORA_AGENT_MANAGEMENT = 1090100, // Function AURORA代理管理
  S_A_AURORA_AGENT_MANAGEMENT_VIEW = 1090101, // Action AURORA代理管理_VIEW
  S_A_AURORA_AGENT_MANAGEMENT_EDIT = 1090102, // Action AURORA代理管理_EDIT

  A_M_REFERRAL_SIGNUP_MANAGEMENT = 3240000, // Menu 推薦註冊管理
  A_F_REFERRAL_SIGNUP_SETTING = 3240100,
  A_A_REFERRAL_SIGNUP_SETTING_VIEW = 3240101,
  A_A_REFERRAL_SIGNUP_SETTING_EDIT = 3240102,
  A_F_REFERRAL_SIGNUP_DETAIL = 3240200,
  A_A_REFERRAL_SIGNUP_DETAIL_VIEW = 3240201,
  A_A_REFERRAL_SIGNUP_DETAIL_EDIT = 3240202,

  A_F_MEMBER_AGENT_QUOTA = 3100600, // Function 會員代理額度調整
  A_A_MEMBER_AGENT_QUOTA_VIEW = 3100601, // Action 會員代理額度調整_VIEW
  A_A_MEMBER_AGENT_QUOTA_EDIT = 3100602, // Action 會員代理額度調整_EDIT
  A_M_REFERRAL_WHEEL_MANAGEMENT = 3230000, // Menu 轉盤管理
  A_F_REFERRAL_WHEEL_SETTINGS = 3230100, // Function 轉盤設定
  A_A_REFERRAL_WHEEL_SETTINGS_VIEW = 3230101, // Action 轉盤設定_VIEW
  A_A_REFERRAL_WHEEL_SETTINGS_EDIT = 3230102, // Action 轉盤設定_EDIT

  A_M_FREE_ROUND_MANAGEMENT = 3250000, // Menu 免費旋轉管理
  A_F_FREE_ROUND_SETTING = 3250100, // Function 免費旋轉設定
  A_A_FREE_ROUND_SETTING_VIEW = 3250101, // Action 免費旋轉設定_VIEW
  A_A_FREE_ROUND_SETTING_EDIT = 3250102, // Action 免費旋轉設定_EDIT

  A_M_AI_MANAGEMENT = 3210000, //Menu AI管理
  A_F_AI_AGENT = 3210100, //Function AI AGENT設定
  A_A_AI_AGENT_VIEW = 3210101, //Action AI AGENT_VIEW設定
  A_A_AI_AGENT_EDIT = 3210102, //  Action AI AGENT_EDIT設定
  A_F_AI_VOICE_BOT = 3210200, // Function AI_VOICE_BOT設定
  A_A_AI_VOICE_BOT_VIEW = 3210201, // Action AI_VOICE_BOT設定_VIEW
  A_A_AI_VOICE_BOT_EDIT = 3210202, // Action AI_VOICE_BOT設定_EDIT
  A_F_AI_CRM = 3210300, // Function CRM設定
  A_A_AI_CRM_VIEW = 3210301, // Action AI_CRM設定_VIEW
  A_A_AI_CRM_EDIT = 3210302, //  Action AI_CRM設定_EDIT
  A_F_AI_KOL = 3210400, //  Function KOL設定
  A_A_AI_KOL_VIEW = 3210401, //  Action AI_KOL設定_VIEW
  A_A_AI_KOL_EDIT = 3210402, //  Action AI_KOL設定_EDIT
  A_F_AI_HELPER = 3210500, // Function,// AI_HELPER設定
  A_A_AI_HELPER_VIEW = 3210501, // Action AI_HELPER設定_VIEW
  A_A_AI_HELPER_EDIT = 3210502, // Action AI_HELPER設定_EDIT
  A_F_AI_ADS = 3210600, // Function AI_ADS設定
  A_A_AI_ADS_VIEW = 3210601, // Action AI_ADS設定_VIEW
  A_A_AI_ADS_EDIT = 3210602
}

export const I18nKeys: Partial<Record<Enums, string>> = {
  [Enums.S_M_ACCOUNT_MANAGEMENT]: "permission_menu.account_management",
  [Enums.M_M_ACCOUNT_MANAGEMENT]: "permission_menu.account_management",
  [Enums.A_M_ACCOUNT_MANAGEMENT]: "permission_menu.account_management",
  [Enums.S_F_BACKOFFICE_ACCOUNT]: "permission_menu.backoffice_account",
  [Enums.M_F_BACKOFFICE_ACCOUNT]: "permission_menu.backoffice_account",
  [Enums.A_F_BACKOFFICE_ACCOUNT]: "permission_menu.backoffice_account",
  [Enums.S_F_PERMISSION_SETTING]: "permission_menu.permission_setting",
  [Enums.M_F_PERMISSION_SETTING]: "permission_menu.permission_setting",
  [Enums.A_F_PERMISSION_SETTING]: "permission_menu.permission_setting",
  [Enums.S_F_USER_ACTION_LOG]: "permission_menu.user_action_log",
  [Enums.M_F_USER_ACTION_LOG]: "permission_menu.user_action_log",
  [Enums.A_F_USER_ACTION_LOG]: "permission_menu.user_action_log",
  [Enums.A_M_MEMBER_MANAGEMENT]: "permission_menu.member_management",
  [Enums.A_F_MEMBER_LIST]: "permission_menu.member_list",
  [Enums.A_F_MEMBER_LEVEL]: "permission_menu.member_level",
  [Enums.A_F_MEMBER_QUOTA]: "permission_menu.member_quota",
  [Enums.A_F_MEMBER_TAGS]: "permission_menu.member_tags",
  [Enums.A_M_GIFT]: "permission_menu.gift",
  [Enums.A_F_GIFT_DETAIL]: "permission_menu.gift_detail",

  [Enums.A_M_TRANSACTION_MANAGEMENT]: "permission_menu.transaction_management",
  [Enums.A_F_DEPOSIT_VERIFY]: "permission_menu.deposit_verify",
  [Enums.A_F_WITHDRAWAL_VERIFY]: "permission_menu.withdrawal_verify",

  [Enums.A_M_REBATE_MANAGEMENT]: "permission_menu.rebate_management",
  [Enums.A_F_REBATE_SETUP]: "permission_menu.rebate_setup",
  [Enums.A_F_REBATE_DETAIL]: "permission_menu.rebate_detail",

  [Enums.A_M_PROMOTION_MANAGEMENT]: "permission_menu.promotion_management",
  [Enums.A_F_PROMOTION_SETTINGS]: "permission_menu.promotion_settings",
  [Enums.A_F_PROMOTION_VERIFY]: "permission_menu.promotion_verify",

  [Enums.A_M_AFFILIATE_MANAGEMENT]: "permission_menu.affiliate_management",
  [Enums.A_F_AFFILIATE_SETUP]: "permission_menu.affiliate_setup",
  [Enums.A_F_AFFILIATE_DETAIL]: "permission_menu.affiliate_detail",
  [Enums.A_F_AFFILIATE_REPORT]: "permission_menu.affiliate_report",

  [Enums.M_M_SYSTEM_MANAGEMENT]: "permission_menu.system_management",
  [Enums.A_M_SYSTEM_MANAGEMENT]: "permission_menu.system_management",
  [Enums.M_F_LOCALIZATION_SETTINGS]: "permission_menu.localization_settings",
  [Enums.A_F_LOCALIZATION_SETTINGS]: "permission_menu.localization_settings",
  [Enums.M_F_IP_WHITELIST_SETTINGS]: "permission_menu.ip_whitelist_settings",
  [Enums.A_F_IP_WHITELIST_SETTINGS]: "permission_menu.ip_whitelist_settings",
  [Enums.A_F_NOTE_SETTINGS]: "permission_menu.note_settings",
  [Enums.A_F_TEMPLATE_SETTINGS]: "permission_menu.template_settings",

  [Enums.A_M_WEBSITE_MANAGEMENT]: "permission_menu.website_management",
  [Enums.A_F_BANNER_SETTINGS]: "menu.banner_settings",
  [Enums.A_F_PRODUCT_ENTRANCE_SETTINGS]: "menu.product_entrance_picture_settings",
  [Enums.A_F_POPULAR_GAME_SORT]: "menu.popular_games_sort",
  [Enums.A_F_HOME_POP_SLOT_SETTINGS]: "menu.home_page_popular_slots_sorting",
  [Enums.A_F_HOME_DYNAMIC_PANEL_SETTINGS]: "menu.home_page_dynamic_column_settings",
  [Enums.A_F_WEB_SETTINGS]: "menu.website_settings",
  [Enums.A_F_WEBIMAGE_SETTINGS]: "menu.website_image_settings",
  [Enums.A_F_CMS_SETTINGS]: "menu.cms",
  [Enums.A_M_WEBSITE_ANALYTICS_MANAGEMENT]: "menu.tracking_code_configuration",

  [Enums.S_M_PRODUCT_MANAGEMENT]: "menu.product",
  [Enums.M_M_PRODUCT_MANAGEMENT]: "menu.product",
  [Enums.A_M_PRODUCT_MANAGEMENT]: "menu.product",
  [Enums.S_F_PRODUCT_SWITCH]: "menu.product",
  [Enums.M_F_PRODUCT_SWITCH]: "menu.product",
  [Enums.A_F_PRODUCT_SWITCH]: "menu.product",
  [Enums.S_F_GAME_ENTRANCE_SETTINGS]: "menu.game_entrance_settings",
  [Enums.A_F_GAME_ENTRANCE_SETTINGS]: "menu.game_entrance_settings",
  [Enums.S_F_PRODUCT_MAINTENANCE_SETTINGS]: "menu.game_entrance_settings",

  [Enums.S_M_MASTER_MANAGEMENT]: "menu.general_agency_management",
  [Enums.S_F_MASTER_MANAGEMENT]: "menu.general_agency_management",

  [Enums.S_M_AGENT_MANAGEMENT]: "menu.agency_management",
  [Enums.M_M_AGENT_MANAGEMENT]: "menu.agency_management",
  [Enums.S_F_AGENCY_OPERATIONS_MANAGEMENT]: "menu.agency_operations_management",
  [Enums.M_F_AGENCY_MANAGEMENT]: "menu.agency_operations_management",

  [Enums.S_M_PAYMENT_MANAGEMENT]: "menu.cash_flow",
  [Enums.M_M_PAYMENT_MANAGEMENT]: "menu.cash_flow",
  [Enums.A_M_PAYMENT_MANAGEMENT]: "menu.cash_flow",
  [Enums.S_F_CASH_FLOW]: "menu.cash_flow",
  [Enums.M_F_CASH_FLOW]: "menu.cash_flow",
  [Enums.A_F_CASH_FLOW]: "menu.cash_flow",
  [Enums.A_F_WITHDRAWAL_RISK]: "menu.risk_control_settings",

  [Enums.A_F_GATEWAY_CONNECTION]: "menu.cash_flow_merchant_management", // Function 金流商戶管理
  [Enums.A_A_GATEWAY_CONNECTION_VIEW]: "menu.cash_flow_merchant_management", // Action 金流商戶管理_VIEW
  [Enums.A_A_GATEWAY_CONNECTION_EDIT]: "menu.cash_flow_merchant_management", // Action 金流商戶管理_EDIT
  [Enums.A_F_CRYPTO_EXCHANGE_SETTING]: "menu.crypto_exchange_rate_settings", // Function 虛擬貨幣出款匯率設定
  [Enums.A_A_CRYPTO_EXCHANGE_SETTING_VIEW]: "menu.crypto_exchange_rate_settings", // Action 虛擬貨幣出款匯率設定_VIEW
  [Enums.A_A_CRYPTO_EXCHANGE_SETTING_EDIT]: "menu.crypto_exchange_rate_settings", // Action 虛擬貨幣出款匯率設定_EDIT
  [Enums.A_F_PAYMENT_TYPE_SETTING]: "menu.payment_type_management", // Function 支付類型管理
  [Enums.A_A_PAYMENT_TYPE_SETTING_VIEW]: "menu.payment_type_management", // Action 支付類型管理_VIEW
  [Enums.A_A_PAYMENT_TYPE_SETTING_EDIT]: "menu.payment_type_management", // Action 支付類型管理_EDIT

  [Enums.S_M_ANNOUCEMENT_MANAGEMENT]: "menu.announcement_management",
  [Enums.M_M_ANNOUCEMENT_MANAGEMENT]: "menu.announcement_management",
  [Enums.S_F_ANNOUCEMENT_MANAGEMENT]: "menu.announcement_management",
  [Enums.M_F_NEWEST_ANNOUCEMENT]: "menu.newest_announcement",

  [Enums.S_M_STATISTIC_REPORT]: "account_management.statistic_report",
  [Enums.M_M_STATISTIC_REPORT]: "account_management.statistic_report",
  [Enums.A_M_STATISTIC_REPORT]: "account_management.statistic_report",
  [Enums.S_F_CASH_REPORT]: "account_management.cash_report",
  [Enums.M_F_CASH_REPORT]: "account_management.cash_report",
  [Enums.A_F_CASH_REPORT]: "account_management.cash_report",
  [Enums.S_F_PRODUCT_BET_REPORT]: "account_management.product_bet_report",
  [Enums.M_F_PRODUCT_BET_REPORT]: "account_management.product_bet_report",
  [Enums.A_F_PRODUCT_BET_REPORT]: "account_management.product_bet_report",
  [Enums.S_F_MASTER_BET_REPORT]: "account_management.master_bet_report",
  [Enums.M_F_AGENT_BET_REPORT]: "account_management.agent_bet_report",
  [Enums.M_F_AGENT_COMMISSION_REPORT]: "menu.agent_commission_report",
  [Enums.S_F_USER_REPORT]: "account_management.user_report",
  [Enums.M_F_USER_REPORT]: "account_management.user_report",
  [Enums.A_F_USER_REPORT]: "account_management.user_report",
  [Enums.A_F_DEPOSIT_RECORD_INQUIRY]: "account_management.deposit_record_inquiry",
  [Enums.A_F_WITHDRAWAL_RECORD_INQUIRY]: "account_management.withdrawal_record_inquiry",
  [Enums.A_F_ACCOUNT_FLOW_REPORT]: "account_management.account_flow_report",
  [Enums.A_F_BET_REPORT]: "account_management.bet_report",
  [Enums.A_F_BET_RECORD_INQUIRY]: "account_management.bet_record_inquiry",
  [Enums.A_F_MEMBER_BET_REPORT]: "menu.member_bet_report",
  [Enums.A_F_OVERVIEW_REPORT]: "menu.daily_comprehensive_report",
  [Enums.A_F_FREE_ROUND_REPORT]: "menu.free_game",

  [Enums.A_M_MESSAGE_CENTER]: "menu.message_center",
  [Enums.A_F_NEWEST_ANNOUCEMENT]: "menu.newest_announcement",
  [Enums.A_F_MEMBER_ANNOUCEMENT]: "menu.announcement_center",
  [Enums.A_F_MONITORING_SETTINGS]: "menu.monitoring_settings",
  [Enums.A_F_NOTIFICATION_RECORD]: "menu.notification_record",
  [Enums.A_F_WARNING_SETTINGS]: "menu.alert_settings",

  [Enums.S_M_FILE_MANAGEMENT]: "account_management.file_management",
  [Enums.S_F_DOCUMENT_DOWNLOAD]: "account_management.file_management",
  [Enums.M_M_FILE_MANAGEMENT]: "account_management.file_management",
  [Enums.M_F_DOCUMENT_DOWNLOAD]: "account_management.file_management",
  [Enums.A_M_FILE_MANAGEMENT]: "account_management.file_management",
  [Enums.A_F_DOCUMENT_DOWNLOAD]: "account_management.file_management",

  [Enums.A_F_COLLABORATION_SETTING]: "menu.collaboration_setting",
  [Enums.A_F_COLLABORATION_SETTLEMENT]: "menu.collaboration_review",
  [Enums.A_F_COLLABORATION_SETTLEMENT_DETAIL]: "menu.collaboration_detail",
  [Enums.A_M_COLLABORATION]: "menu.collaboration_management",

  [Enums.A_M_REFERRAL_REBATE_MANAGEMENT]: "menu.referral_commission_management",
  [Enums.A_F_REFERRAL_REBATE_SETUP]: "menu.referral_commission_setup",
  [Enums.A_F_REFERRAL_REBATE_DETAIL]: "menu.referral_commission_detail",

  [Enums.A_M_HOME_MANAGEMENT]: "menu.home",
  [Enums.A_F_HOME_SETTING]: "menu.dashboard",

  [Enums.A_M_REFERRAL_SIGNUP_MANAGEMENT]: "menu.invitation_bonus",
  [Enums.A_F_REFERRAL_SIGNUP_SETTING]: "menu.invitation_bonus_settings",
  [Enums.A_F_REFERRAL_SIGNUP_DETAIL]: "menu.send_rewards_list",

  [Enums.A_F_MEMBER_AGENT_QUOTA]: "menu.agent_quota",
  [Enums.A_A_MEMBER_AGENT_QUOTA_VIEW]: "menu.agent_quota",
  [Enums.A_A_MEMBER_AGENT_QUOTA_EDIT]: "menu.agent_quota",
  [Enums.A_M_SHAREHOLDER_MANAGEMENT]: "menu.shareholder_proxy",
  [Enums.A_F_SHAREHOLDER_SETUP]: "menu.commission_rate_setting",
  [Enums.A_F_SHAREHOLDER_DETAIL]: "menu.commission_details",
  [Enums.A_F_SHAREHOLDER_PARTICIPANT]: "menu.account_settings",

  [Enums.A_M_REFERRAL_WHEEL_MANAGEMENT]: "menu.invitation_roulette",
  [Enums.A_F_REFERRAL_WHEEL_SETTINGS]: "menu.invitation_roulette",
  [Enums.A_A_REFERRAL_WHEEL_SETTINGS_VIEW]: "menu.invitation_roulette",
  [Enums.A_A_REFERRAL_WHEEL_SETTINGS_EDIT]: "menu.invitation_roulette",

  [Enums.A_M_FREE_ROUND_MANAGEMENT]: "menu.free_round",
  [Enums.A_F_FREE_ROUND_SETTING]: "menu.free_round",
  [Enums.A_A_FREE_ROUND_SETTING_VIEW]: "menu.free_round",
  [Enums.A_A_FREE_ROUND_SETTING_EDIT]: "menu.free_round",

  [Enums.A_M_AI_MANAGEMENT]: "menu.ai_features",
  [Enums.A_F_AI_VOICE_BOT]: "menu.ai_voice_bot",
  [Enums.A_F_AI_KOL]: "menu.ai_kol",
  [Enums.A_F_AI_ADS]: "menu.ads_marketing_service"
}
