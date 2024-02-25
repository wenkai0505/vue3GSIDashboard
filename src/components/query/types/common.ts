import * as CONSTANTS from "@/utils/constants"

export type IQueryConfig = {
    /** 每個篩選器的class，便於設定欲佔的尺寸 (預設為: "col-12 col-sm-3 col-md-3 col-lg-2") */
    everyColumnsClass?: string;

    /** 首次進入頁面時是否自動查詢一次 */
    submitOnLoaded?: boolean;

    /** 相同篩選條件是否允許重複送出 */
    allowSameSubmit?: boolean;

    /** 是否啟用「重設」按鈕 */
    useReset?: boolean;

    /** 是否啟用「頁碼」 */
    usePagination?: boolean;

    /** 是否啟用「日期時間選擇器」 */
    useDatePicker?: boolean;

    /** 日期時間選擇器的 label 名稱(i18n key) */
    customDateTimeLabelI18nKey?: string;

    /** 是否啟用「會員帳號」 */
    useMemberAccount?: boolean;

    /** 是否啟用「IP」 */
    useIp?: boolean;

    /** 是否啟用「總代帳號」 */
    useGeneralAgentAccount?: boolean;

    /** 是否啟用「狀態」 */
    useStatus?: boolean;

    /** 是否啟用「存款方式」 */
    useDepositStatus?: boolean;

    /** 是否啟用「取款方式」 */
    useWithdrawStatus?: boolean;

    /** 是否啟用「凍結狀態」 */
    useMemberFrozenStatus?: boolean;

    /** 是否啟用「推薦人」 */
    useRecommender?: boolean;

    /** 是否啟用「會員標籤」 */
    useMemberTag?: boolean;

    /** 是否啟用「會員標籤類型」 */
    useMemberTagType?: boolean;

    /** 是否啟用「Email」 */
    useEmail?: boolean;

    /** 是否啟用「會員層級」 */
    useMemberLevel?: boolean;

    /** 是否啟用「存款編號」 */
    useDepositNumber?: boolean;

    /** 是否啟用「取款編號」 */
    useWithdrawNumber?: boolean;

    /** 是否啟用「幣別」 */
    useCurrency?: boolean;

    /** 是否啟用「產品」 */
    useProduct?: boolean;

    /** 是否啟用「產品類型」 */
    useProductType?: boolean;

    /** 是否啟用「日期類型」 */
    useDateType?: boolean;

    /** 是否啟用「調整類型」 */
    useQuotaType?: boolean;

    /** 是否啟用「單號」 */
    useOrderNumber?: boolean;

    /** 是否啟用「異動原因」 */
    useQuotaModifyReason?: boolean;

    /** 是否啟用「名稱」 */
    useName?: boolean;

    /** 是否啟用「手機」 */
    usePhone?: boolean;

    /** 是否啟用「權限等級」 */
    usePermissionLevel?: boolean;

    /** 是否啟用「頁面」 */
    usePagelog?: boolean;

    /** 是否啟用「關鍵字」 */
    useKeyword?: boolean;

    /** 是否啟用「帳號狀態」 */
    useAccountStatus?: boolean;

    /** 是否啟用「總代名稱」 */
    useMasterAgentName?: boolean;

    /** 是否啟用「總代」 */
    useGeneralAgent?: boolean;

    /** 是否啟用「代理」 */
    useAgent?: boolean;

    /** 是否啟用「前端狀態」 */
    useFrontendStatus?: boolean;

    /** 是否啟用「代理端狀態」 */
    useAgentStatus?: boolean;

    /** 是否啟用「遊戲名稱」 */
    useGameName?: boolean;

    /** 是否啟用「活動名稱」 */
    useEventName?: boolean;

    /** 是否啟用「活動類型」 */
    useEventType?: boolean;

    /** 是否啟用「派發狀態」 */
    useDistributionStatus?: boolean;

    /** 是否啟用「佣金群組」 */
    useCommissionGroup?: boolean;

    /** 是否啟用「派發方式」 */
    useRewardType?: boolean;

    /** 是否啟用「偵查類型」 */
    useMonitoringType?: boolean;

    /** 是否啟用「帳變類型」 */
    useAccountFlowType?: boolean;

    /** 是否啟用「交易編號」 */
    useTransactionNumber?: boolean;

    /** 是否啟用「站點營運」 */
    useSiteOperation?: boolean;

    /** 是否啟用「代理名稱」 */
    useAgentName?: boolean;

    /** 是否啟用「支付商名稱」 */
    usePayerName?: boolean;

    /** 是否啟用「金流類型」 */
    useFundMethod?: boolean;

    /** 是否啟用「服務」 */
    useService?: boolean;

    /** 是否啟用「代理」 */
    useAgents?: boolean;

    /** 是否啟用「傭金名稱」 */
    useCommissionName?: boolean;

    /** 是否啟用「支付類型」 */
    usePaymentType?: boolean;

    /** 是否啟用「存入狀態」 */
    useSaveStatus?: boolean;

    /** 是否啟用「首存」 */
    useFirstDeposit?: boolean;

    /** 是否啟用「存款時層級」 */
    useTierWhenDepositing?: boolean;

    /** 是否啟用「支付商」 */
    usePayer?: boolean;

    /** 是否啟用「操作人」 */
    useOperator?: boolean;

    /** 是否啟用「出款編號」 */
    useWithdrawalNumber?: boolean;

    /** 是否啟用「出款時層級」 */
    useTierWhenWithdrawal?: boolean;

    /** 是否啟用「帳號」 */
    useAccount?: boolean;

    /** 是否啟用「注單編號」 */
    useBetNumber?: boolean;

    [key: string]: boolean | string | undefined; // 添加索引签名
};

export type IQueryParams = {
  sort: string;
  sort_by: any; // 修改为any类型
  ip?: string;
  product_name?: string;
  product_type?: string;
  dateType: any[]; // 修改为any类型数组
  member_account?: string;
  general_agent_account?: string;
  status?: any; // 修改为any类型
  deposit_status?: any; // 修改为any类型
  withdraw_status?: any; // 修改为any类型
  account_flow_type?: any; // 修改为any类型
  member_frozen_status?: any; // 修改为any类型
  recommender?: string;
  member_tag?: number;
  member_tag_type?: number;
  email?: string;
  member_level?: number;
  deposit_number?: string;
  withdraw_number?: string;
  start?: number;
  end?: number;
  types?: number[];
  currency?: string;
  quotaType?: any; // 修改为any类型
  orderNumber?: string;
  quotaModifyReason?: any; // 修改为any类型
  name?: string;
  phone?: string;
  permission_level?: number;
  page_log_list?: any; // 修改为any类型
  keyword?: string;
  stop_or_enable?: number;
  account_status?: string;
  master_agent_name?: string;
  general_agent?: string;
  agent_account?: string;
  frontend_status?: number;
  agent_status?: number;
  product?: string;
  gameName?: string;
  eventName?: string;
  eventType?: any; // 修改为any类型
  distributionStatus?: any; // 修改为any类型
  monitoring_type?: string;
  reward_type?: number;
  transaction_number?: string;
  site_operation?: number;
  agent_name?: string;
  payer_name?: string;
  fund_method?: number;
  service?: number;
  agents?: number;
  commissionName?: string;
  payment_type?: number;
  save_status?: number;
  first_deposit?: number;
  tier_when_depositing?: number;
  payer?: number;
  operator?: number;
  withdrawal_number?: string;
  tier_when_withdrawal?: number;
  account?: string;
  bet_number?: string;
  commission_group?: number;

  [key: string]: string | number | any | undefined; // 添加字符串索引签名并使用any类型
};
