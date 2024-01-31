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
            <q-td key="account" :props="props">
              {{ props.row.account }}
            </q-td>
            <q-td key="MYR" :props="props">
              {{ props.row.MYR }}
            </q-td>
            <q-td key="USD" :props="props">
              {{ props.row.USD }}
            </q-td>
            <q-td key="THB" :props="props">
              {{ props.row.THB }}
            </q-td>
            <q-td key="BRL" :props="props">
              {{ props.row.BRL }}
            </q-td>
            <q-td key="VND" :props="props">
              {{ props.row.VND }}
            </q-td>
            <q-td key="RMB" :props="props">
              {{ props.row.RMB }}
            </q-td>
            <q-td key="JPN" :props="props">
              {{ props.row.JPN }}
            </q-td>
            <q-td key="PHP" :props="props">
              {{ props.row.PHP }}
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
  import { GetAgentMemberCommissionReportDetail } from "@/api/agentMemberManagements"
  import tableTotalComp from "@/components/tableTotal/Index.vue"

  const { t } = useI18n()
  const route = useRoute()
  let { search, tableData, tableTotal } = useSearch(GetAgentMemberCommissionReportDetail)
  onMounted(() => {
    Promise.all([search()])
  })

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "account",
      label: t("table_header.account"),
      field: "account",
      sortable: false,
      align: "center"
    },
    {
      name: "MYR",
      label: "MYR",
      field: "MYR",
      sortable: false,
      align: "center",
      totalColumn: "total_MYR"
    },
    {
      name: "USD",
      label: "USD",
      field: "USD",
      sortable: false,
      align: "center",
      totalColumn: "total_USD"
    },
    {
      name: "THB",
      label: "THB",
      field: "THB",
      sortable: false,
      align: "center",
      totalColumn: "total_THB"
    },
    {
      name: "BRL",
      label: "BRL",
      field: "BRL",
      sortable: false,
      align: "center",
      totalColumn: "total_BRL"
    },
    {
      name: "VND",
      label: "VND",
      field: "VND",
      sortable: false,
      align: "center",
      totalColumn: "total_VND"
    },
    {
      name: "RMB",
      label: "RMB",
      field: "RMB",
      sortable: false,
      align: "center",
      totalColumn: "total_RMB"
    },
    {
      name: "JPN",
      label: "JPN",
      field: "JPN",
      sortable: false,
      align: "center",
      totalColumn: "total_JPN"
    },
    {
      name: "PHP",
      label: "PHP",
      field: "PHP",
      sortable: false,
      align: "center",
      totalColumn: "total_PHP"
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
