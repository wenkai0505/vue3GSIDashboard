<template>
  <!-- 今日熱門產品 -->
  <q-card>
    <q-card-section class="q-pb-none">
      <div class="text-h5 text-grey-8 text-bold row">
        {{ datas && datas.label ? $t(datas.label) : $t("common.unknow") }}
        <q-space />
        <q-btn outline color="success" @click="onDetails()">
          {{ $t("btn.view_details") }}
          <q-icon class="q-ml-sm" size="xs" name="add" />
        </q-btn>
      </div>
    </q-card-section>

    <q-card-section class="q-pa-md">
      <q-table
        flat
        hide-pagination
        :rows-per-page-options="[0]"
        :rows="datas.list"
        :columns="tableColumn"
        row-key="id"
        table-header-class="bg-success"
      >
        <template #body="props">
          <q-tr>
            <!-- 產品 -->
            <q-td key="product" :props="props">
              {{ props.row.product }}
            </q-td>

            <!-- 投注人數 -->
            <q-td key="bettingCount" :props="props">
              {{ moneyFormat(props.row.bettingCount) }}
            </q-td>

            <!-- 有效投注 -->
            <q-td key="validCount" :props="props">
              {{ moneyFormat(props.row.validCount) }}
            </q-td>

            <!-- 盈虧 -->
            <q-td key="winlose" :props="props">
              {{ moneyFormat(props.row.winlose) }}
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { PropType, defineProps, reactive, computed, onMounted } from "vue"
  import { CustomQTableProps, CustomColumn } from "quasar"
  import { useI18n } from "vue-i18n"
  import { useRouter } from "vue-router"
  import { useCommon } from "@/hook/useCommon"

  interface IDatas {
    label: string
    list: {
      product: string
      bettingCount: number
      validCount: number
      winlose: number
    }[]
  }

  const { moneyFormat } = useCommon()
  const { t } = useI18n()

  const props = defineProps({
    datas: {
      type: Object as PropType<IDatas>,
      required: false,
      default: () => {
        return {
          label: "",
          list: []
        }
      }
    }
  })

  const tableColumn = computed<CustomQTableProps["columns"]>(() => [
    {
      name: "product",
      label: t("table_header.product"),
      field: "product",
      sortable: false,
      align: "center"
    },
    {
      name: "bettingCount",
      label: t("table_header.betting_count"),
      field: "bettingCount",
      sortable: false,
      align: "center"
    },
    {
      name: "validCount",
      label: t("table_header.validate_bet"),
      field: "validCount",
      sortable: false,
      align: "center"
    },
    {
      name: "winlose",
      label: t("table_header.winlose"),
      field: "winlose",
      sortable: false,
      align: "center"
    }
  ])

  onMounted(() => {})

  const router = useRouter()
  function onDetails() {
    router.push({
      name: "ProductBetReport"
    })
  }
</script>
