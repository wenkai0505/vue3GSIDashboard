<template>
  <SubPage :action-label-i18n-key="route.params.id" />
  <div class="q-pa-md">
    <q-card class="q-pa-md">
      <q-table
        square
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="tableData"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #header="props">
          <q-tr :props="props">
            <q-th rowspan="2">{{ $t("table_header.commission_name") }}</q-th>
            <q-th rowspan="2">{{ $t("table_header.settlement_date") }}</q-th>
            <q-th rowspan="2">{{ $t("table_header.member_account") }}</q-th>
            <q-th rowspan="2">{{ $t("table_header.subordinate_members") }}</q-th>
            <q-th colspan="2" v-for="(item, index) in store.currencyList" :key="index">
              {{ CURRENCY_TYPE.Enums[item.value as CURRENCY_TYPE.Enums] }}
            </q-th>
          </q-tr>
          <q-tr>
            <template v-for="(currency, index) in store.currencyList" :key="index">
              <q-th>{{ $t("table_header.ratio") }}</q-th>
              <q-th>{{ $t("table_header.amount") }}</q-th>
            </template>
          </q-tr>
        </template>
        <template #body="props">
          <q-tr>
            <q-td key="name" :props="props">
              {{ props.row.name }}
            </q-td>
            <q-td key="billing_date" :props="props">
              {{ props.row.billing_date }}
            </q-td>
            <q-td key="account" :props="props">
              {{ props.row.account }}
            </q-td>
            <q-td key="next_level_count" :props="props">
              {{ props.row.next_level_count }}
            </q-td>
            <template v-for="(item, amountIndex) in props.row.amounts" :key="amountIndex">
              <q-td>
                {{ item.limit }}
              </q-td>
              <q-td>{{ item.amount }}</q-td>
            </template>
          </q-tr>
        </template>
        <template #no-data>
          <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
        </template>
      </q-table>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import SubPage from "layouts/SubPage/Index.vue"
  import { onMounted } from "vue"
  import { useRoute } from "vue-router"
  import { useI18n } from "vue-i18n"
  import { useSearch } from "@/hook/useSearch"
  import { GetAgentMemberCommissionSearchDetailList } from "@/api/agentMemberManagements"
  import { useQueryStore } from "@/stores/queryStore"
  import { CURRENCY_TYPE } from "@/utils/constants"

  const store = useQueryStore()
  const { t } = useI18n()
  const route = useRoute()

  let { search, tableData } = useSearch(GetAgentMemberCommissionSearchDetailList)
  onMounted(() => {
    const { account } = route.params
    const { start, end } = route.query
    let payload = {
      account,
      start,
      end
    }
    store.getCurrencyList()
    Promise.all([search(payload)])
  })
</script>

<style lang="scss" scoped>
  ::v-deep(.q-tab) {
    width: 8%;
    flex: 0 0 auto;
  }
  ::v-deep(.q-table--horizontal-separator thead th) {
    border-bottom-width: 1px !important;
    border-bottom-color: white;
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
