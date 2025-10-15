<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <q-table
          :rows="tableData"
          :columns="columns"
          :loading="spinShow"
          row-key="crypto_id"
          flat
          hide-pagination
          :rows-per-page-options="[0]"
        >
          <template v-slot:body-cell-rate="props">
            <q-td :props="props">
              <q-number
                v-model="props.row.rate"
                :options="rateOptions"
                dense
                square
                borderless
                class="edit-input"
                @blur="onRateBlur(props.row)"
              />
            </q-td>
          </template>
          <template v-slot:body-cell-enabled="props">
            <q-td :props="props">
              <q-toggle
                v-model="props.row.enabled"
                :color="props.row.enabled ? 'positive' : 'negative'"
                @update:model-value="onEnabledChange(props.row)"
              />
            </q-td>
          </template>
          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </query>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { useQuasar } from "quasar"
  import { useSearch } from "@/hook/useSearch"
  import { getCryptoExchangeRateList, setCryptoExchangeRate } from "@/api/paymentGateway"
  import type * as Response from "@/api/response.type"
  import type { QTableProps } from "quasar"
  import query, { IQueryConfig } from "@/components/query/common.vue"

  const { t } = useI18n()
  const $q = useQuasar()

  const queryConfigs = computed<IQueryConfig>(() => ({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: false
  }))

  const { search, spinShow, isSuccess, tableData, totalSize } = useSearch(getCryptoExchangeRateList)

  const rateOptions = {
    min: 0,
    minimumFractionDigits: "2",
    maximumFractionDigits: "2"
  }

  const columns = computed<QTableProps["columns"]>(() => [
    {
      name: "currency_name",
      label: t("table_header.currency"),
      field: "currency_name",
      align: "left"
    },
    {
      name: "crypto_name",
      label: t("table_header.crypto"),
      field: "crypto_name",
      align: "left"
    },
    {
      name: "rate",
      label: t("table_header.exchange_rate"),
      field: "rate",
      align: "left"
    },
    {
      name: "enabled",
      label: t("table_header.status"),
      field: "enabled",
      align: "left"
    }
  ])

  const onRateBlur = async (row: Response.CryptoExchangeRateItem) => {
    await saveCryptoExchangeRate(row)
  }

  const onEnabledChange = async (row: Response.CryptoExchangeRateItem) => {
    await saveCryptoExchangeRate(row)
  }

  const saveCryptoExchangeRate = async (row: Response.CryptoExchangeRateItem) => {
    try {
      await setCryptoExchangeRate({
        crypto_id: row.crypto_id,
        currency_id: row.currency_id,
        rate: row.rate,
        enabled: row.enabled
      })

      $q.notify({
        type: "positive",
        message: t("common.save_success"),
        position: "top"
      })
    } catch (error) {
      $q.notify({
        type: "negative",
        message: t("common.save_failed"),
        position: "top"
      })
    }
  }

  const onSubmit = () => {
    search()
  }
</script>

<style lang="scss" scoped>
  @import "@/css/subPage.scss";
  @import "@/css/form.scss";

  ::v-deep(.custom-hide) {
    display: none;
  }

  .q-table__card {
    border-radius: 0;
  }
</style>
