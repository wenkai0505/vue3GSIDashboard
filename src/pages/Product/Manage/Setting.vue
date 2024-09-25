<template>
  <OnlyTitle backLabelI18nKey="btn.settings" :custom-back-func="router.back" />
  <div class="q-pa-md">
    <onlyPagination v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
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
              <!--  TODO: 排序  -->
              <q-td key="sequence" :props="props">
                <q-number
                  v-model="props.row.position"
                  :options="{
                    min: 1,
                    minimumFractionDigits: '0',
                    precision: '0',
                    nullValue: ''
                  }"
                  dense
                  outlined
                  class="sort-input"
                  @blur="handlePositionInput(props.row)"
                  placeholder=""
                />
              </q-td>
              <!--  產品代碼 -->
              <q-td key="product_code" :props="props">
                {{ props.row.code }}
              </q-td>
              <!--  產品名稱 -->
              <q-td key="product" :props="props">
                {{ props.row.name }}
              </q-td>
              <!--  產品類型 -->
              <q-td v-if="showProductType" key="product" :props="props">
                {{ $t(GAME_TYPE.I18nKeys[props.row.game_type as GAME_TYPE.Enums]) }}
              </q-td>
              <!--入口開關 -->
              <q-td key="status" :props="props">
                <q-toggle
                  v-model="props.row.status"
                  :disable="!permission.edit"
                  color="green"
                  :false-value="0"
                  :true-value="1"
                  @update:model-value="updateProductStatus($event, props.row.code)"
                />
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn
                  flat
                  fab-mini
                  color="blue"
                  :to="{
                    name: 'ProductManageGameSetting',
                    query: { game_type: props.row.game_type, product_code: props.row.code }
                  }"
                >
                  {{ $t("btn.game_settings") }}
                </q-btn>
                <q-btn flat fab-mini color="blue" @click="onEdit(props.row)">
                  {{ $t("btn.entrance_image") }}
                </q-btn>
              </q-td>
            </q-tr>
          </template>

          <!-- 查無資料 -->
          <template #no-data>
            <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
          </template>
        </q-table>
      </template>
    </onlyPagination>
    <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading">
      <template #mainContent>
        <!-- TODO: wait api -->
        <div>{{ dialogData.product }}</div>
      </template>
    </dialog-comp>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, computed } from "vue"
  import { useI18n } from "vue-i18n"
  import { useRoute, useRouter } from "vue-router"
  import { CustomQTableProps, useQuasar } from "quasar"
  import { useSearch } from "@/hook/useSearch"
  import onlyPagination, { IQueryConfig } from "@/components/query/onlyPagination.vue"
  import { getProductList, setProductStstus, setProductCustomImage, setProductPosition } from "@/api/product"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { usePermission } from "@/hook/usePermission"
  import { GAME_TYPE } from "src/utils/constants"
  import OnlyTitle from "src/layouts/SubPage/OnlyTitle.vue"

  import { useDialog } from "src/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"

  const { permission } = usePermission()
  const { t } = useI18n()
  const $q = useQuasar()
  const route = useRoute()
  const router = useRouter()

  const queryConfigs = computed<IQueryConfig>(() => {
    const baseConfig: IQueryConfig = {
      submitOnLoaded: true,
      allowSameSubmit: true,
      usePagination: true
    }
    return baseConfig
  })

  const { search, tableData, totalSize } = useSearch(getProductList)

  let catchQueryForm: Request.GetProductList
  async function onSubmit(queryForm: Request.GetProductList) {
    catchQueryForm = queryForm
    await search(queryForm)
  }

  const showProductType = computed(() => !!route.query.code)

  const tableColumn = computed<CustomQTableProps["columns"]>(() => {
    let result: CustomQTableProps["columns"] = [
      {
        name: "sequence",
        label: t("table_header.sequence"),
        field: "sequence",
        sortable: false,
        align: "center"
      },
      {
        name: "product_code",
        label: t("table_header.product_code"),
        field: "product_code",
        sortable: false,
        align: "center"
      },
      {
        name: "product",
        label: t("table_header.product"),
        field: "product",
        sortable: false,
        align: "center"
      }
    ]

    if (showProductType.value) {
      result.push({
        name: "product_type",
        label: t("table_header.product_type"),
        field: "product_type",
        sortable: false,
        align: "center"
      })
    }
    let lastColumn: CustomQTableProps["columns"] = [
      {
        name: "status",
        label: t("table_header.personnel_switch"),
        field: "status",
        sortable: false,
        align: "center"
      },
      {
        name: "actions",
        label: t("table_header.function"),
        field: "actions",
        sortable: false,
        align: "center"
      }
    ]

    result = result.concat(lastColumn)
    return result
  })

  const updateProductStatus = async (value: number, product_id: number) => {
    const payload: Request.SetProductStatus = {
      product_code: product_id,
      status: value === 1 ? true : false
    }
    $q.loading.show()
    try {
      const { code, msg } = await setProductStstus(payload)
      if (code === 0) {
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
          position: "top",
          timeout: 1000
        })
      } else {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }

    $q.loading.hide()
  }

  // TODO: sort
  const handlePositionInput = async (row: Response.ProductItem) => {
    console.log("handleSortInput", row)
    const position = row.position * 1
    $q.loading.show()
    try {
      const { code, msg } = await setProductPosition(row.id, { position })
      if (code === 0) {
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
          position: "top",
          timeout: 1000
        })
      } else {
        onSubmit(catchQueryForm)
        $q.notify({
          type: "negative",
          message: msg,
          position: "top",
          timeout: 1000
        })
      }
    } catch (error) {
      $q.loading.hide()
    }

    $q.loading.hide()
  }

  const dialogConfigs = reactive<{
    edit: IDialogConfig
  }>({
    edit: {
      dialogLabelI18nKey: "btn.entrance_image",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleRemove,
      showLabelCloseBtn: true
    }
  })

  const dialogData = reactive<{
    product: Response.ProductItem | null
  }>({
    product: null
  })

  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading,
    closeDialog: closeEdit
  } = useDialog()

  function onEdit(row: Response.ProductItem) {
    dialogData.product = row
    openEditDialog()
  }

  async function handleRemove() {
    openEditLoading()
    closeEditLoading()
    closeEdit()
    // TODO: wait api
    // const res = await deleteAdminAccount(dialogData.remove)
    // if (res.code === 0) {
    //   $q.notify({
    //     type: "positive",
    //     message: t("message.delete_success"),
    //     position: "top",
    //     timeout: 300
    //   })
    //   onSubmit(catchQueryForm)
    //   closeRemoveLoading()
    //   closeRemove()
    // } else {
    //   $q.notify({
    //     type: "negative",
    //     message: res.msg,
    //     position: "top",
    //     timeout: 1000
    //   })
    // }
  }
</script>
