<template>
  <SubPage :action-label-i18n-key="route.params.id" />
  <div class="q-pa-md">
    <q-card class="q-pa-md editLevelWrapper">
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="tableData"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <q-td key="member_account" :props="props">
              {{ props.row.commission_event_name }}
            </q-td>
            <q-td key="number_of_members_lower_level" :props="props">
              {{ props.row.number_of_members_lower_level }}
            </q-td>
            <q-td key="currency" :props="props">
              {{ props.row.currency }}
            </q-td>
            <q-td key="rebate_ratio" :props="props">
              {{ props.row.rebate_ratio }}
            </q-td>
            <q-td key="bet_amount_lower_level" :props="props">
              {{ props.row.bet_amount_lower_level }}
            </q-td>
            <q-td key="valid_bets_lower_level" :props="props">
              {{ props.row.valid_bets_lower_level }}
            </q-td>
            <q-td key="profit_and_loss_lower_level" :props="props">
              {{ props.row.profit_and_loss_lower_level }}
            </q-td>
            <q-td key="number_of_members_all" :props="props">
              {{ props.row.number_of_members_all }}
            </q-td>
            <q-td key="bet_amount_all" :props="props">
              {{ props.row.bet_amount_all }}
            </q-td>
            <q-td key="valid_bets_all" :props="props">
              {{ props.row.valid_bets_all }}
            </q-td>
            <q-td key="profit_and_loss_all" :props="props">
              {{ props.row.profit_and_loss_all }}
            </q-td>
          </q-tr>
        </template>

        <!-- 查無資料 -->
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>

        <!-- 本頁總計/搜尋結果總計 -->
        <template #bottom-row="props">
          <table-total-comp :columns="props.cols" :table-data="tableData" :total-data="tableTotal" />
        </template>
      </q-table>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import SubPage from "layouts/SubPage/Index.vue"
  import { onMounted, computed } from "vue"
  import { QTableProps } from "quasar"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { GetAgentMemberCommissionDetailDetail } from "@/api/agentMemberManagements"
  import tableTotalComp from "@/components/tableTotal/Index.vue"

  const { t } = useI18n()
  const route = useRoute()
  let { search, tableData, tableTotal } = useSearch(GetAgentMemberCommissionDetailDetail)
  onMounted(() => {
    Promise.all([search()])
  })

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "member_account",
      label: t("table_header.member_account"),
      field: "member_account",
      sortable: false,
      align: "center"
    },
    {
      name: "number_of_members_lower_level",
      label: t("table_header.number_of_members_lower_level"),
      field: "number_of_members_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "number_of_members_lower_level",
      label: t("table_header.number_of_members_lower_level"),
      field: "number_of_members_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "rebate_ratio",
      label: t("table_header.rebate_ratio"),
      field: "rebate_ratio",
      sortable: false,
      align: "center"
    },
    {
      name: "currency",
      label: t("table_header.currency"),
      field: "currency",
      sortable: true,
      align: "center"
    },
    {
      name: "bet_amount_lower_level",
      label: t("table_header.bet_amount_lower_level"),
      field: "bet_amount_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bets_lower_level",
      label: t("table_header.valid_bets_lower_level"),
      field: "valid_bets_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "profit_and_loss_lower_level",
      label: t("table_header.profit_and_loss_lower_level"),
      field: "profit_and_loss_lower_level",
      sortable: false,
      align: "center"
    },
    {
      name: "number_of_members_all",
      label: t("table_header.number_of_members_all"),
      field: "number_of_members_all",
      sortable: false,
      align: "center"
    },
    {
      name: "bet_amount_all",
      label: t("table_header.bet_amount_all"),
      field: "bet_amount_all",
      sortable: false,
      align: "center"
    },
    {
      name: "valid_bets_all",
      label: t("table_header.valid_bets_all"),
      field: "valid_bets_all",
      sortable: false,
      align: "center"
    },
    {
      name: "profit_and_loss_all",
      label: t("table_header.profit_and_loss_all"),
      field: "profit_and_loss_all",
      sortable: false,
      align: "center"
    }
  ])
</script>

<style lang="scss" scoped>
  ::v-deep(.q-tab) {
    width: 8%;
    flex: 0 0 auto;
  }

  .q-tab-panel {
    padding: 0 0 0 0;
  }

  :deep(.editLevelWrapper) {
    .label {
      line-height: 2.25rem;
    }

    .languageTabsWrapper {
      max-width: 30rem;

      .languageTab {
        flex: 0.5 1 auto;

        .languageTabItem {
          min-width: 1rem;
        }
      }
    }

    .avatarWrapper {
      flex: auto;

      .avatarImg {
        border-radius: 0.3125rem;
        font-size: 1.6875rem;
        width: 3.25rem;
        background: #eee;
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1/1;
      }

      .avatarTips {
        font-size: 0.75rem;
      }
    }
  }
  .q-align-center {
    align-items: center;
  }

  .q-radio-w {
    /*width: 45%;*/
  }
  .radio-group {
    display: flex;
    flex-direction: column;
  }

  .radio-group > div {
    display: flex;
    margin-bottom: 0.8em;
  }

  .d-flex {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }

  .direction {
    flex-direction: row !important;
    align-items: center !important;
  }

  .d-center {
    display: flex;
    justify-content: flex-start;
  }
  .audit-multiple-container {
    width: 50%;
    border: 1px solid #999;
    .q-btn {
      height: 40px;
      background-color: #f3f4ff;
    }
    .audit-multiple {
      border-left: 1px solid #999;
      border-right: 1px solid #999;
      ::v-deep(input.q-field__input) {
        text-align: center;
      }
    }
  }
</style>
