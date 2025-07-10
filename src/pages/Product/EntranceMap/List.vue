<template>
  <div class="q-pa-md">
    <query :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-start">
          <q-select
            v-model="selectedLanguage"
            :options="availableLanguages"
            outlined
            dense
            emit-value
            map-options
            color="primary"
            style="min-width: 4.6875rem"
            :option-label="(item) => LANGUAGE_TYPE.Labels[item as LANGUAGE_TYPE.Enums]"
            @update:model-value="updateLanguage"
          />
          <q-select
            v-model="selectedGameType"
            :options="dropdownData.list"
            outlined
            dense
            emit-value
            map-options
            color="primary"
            class="q-ml-md"
            style="min-width: 4.6875rem"
            :option-label="(item) => (item && item.label ? $t(`${item.label}`) : item.value)"
            @update:model-value="updateGameType"
          />
        </div>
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
              <!-- NO. -->
              <q-td key="position" :props="props" width="250px">
                <q-number
                  v-model="props.row.position"
                  :options="{
                    min: 1,
                    minimumFractionDigits: '0',
                    precision: '0',
                    nullValue: '',
                    separator: ''
                  }"
                  dense
                  outlined
                  class="sort-input"
                  @blur="handlePositionInput(props.row)"
                  placeholder=""
                />
              </q-td>
              <!--集成名稱-->
              <q-td key="integration_name" :props="props">
                {{ props.row.integration_name }}
              </q-td>
              <!--產品代碼-->
              <q-td key="product_code" :props="props">
                {{ props.row.product_code }}
              </q-td>
              <!--產品-->
              <q-td key="product_name" :props="props"> {{ props.row.product_name }} </q-td>
              <!--產品類別-->
              <q-td key="game_type" :props="props">
                {{ getGameLabel(props.row.game_type) }}
              </q-td>
              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn
                  v-if="isAgentMode"
                  flat
                  fab-mini
                  color="blue"
                  @click="onEdit(props.row)"
                  :disable="!permission.edit"
                >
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
    </query>
    <dialog-comp v-model="editDialog" :configs="dialogConfigs.edit" :loading="editLoading" max-width="34.25rem">
      <template #mainContent>
        <div class="custom-image-form row items-start">
          <!-- 左欄：語言選擇 -->
          <div class="column q-pr-md" style="width: 160px">
            <q-btn
              :label="$t('btn.apply_all_languages')"
              class="q-mb-sm lang-btn"
              :class="{ 'bg-main-color text-white': selectedImgLanguage === '' }"
              flat
              unelevated
              no-caps
              @click="onSelectLanguage('')"
            />
            <q-btn
              v-for="lang in availableLanguages"
              :key="lang"
              :label="LANGUAGE_TYPE.Labels[lang]"
              class="q-mb-sm lang-btn full-width"
              :class="{ 'bg-main-color text-white': selectedImgLanguage === lang }"
              flat
              unelevated
              no-caps
              @click="onSelectLanguage(lang)"
            />
          </div>

          <!-- 右欄：圖片設定 -->
          <div class="column col">
            <!-- 區塊標題 -->
            <div class="text-subtitle1 q-mb-md">TAB</div>

            <!-- TAB 圖片設定 -->
            <div class="custom-image-content q-mb-lg">
              <div class="row q-col-gutter-md">
                <div class="q-mr-lg">
                  <q-radio
                    v-model="dialogData.customImageForm.enable_tab_image"
                    :val="false"
                    :label="$t('common.default')"
                    class="items-center"
                  />
                </div>
                <div>
                  <q-radio
                    v-model="dialogData.customImageForm.enable_tab_image"
                    :val="true"
                    :label="$t('common.custom')"
                    class="items-center"
                  />
                  <PreviewImage
                    :parentImage="dialogData.customImageForm.tab_image_code"
                    :defaultImage="addProductCustomTabDefault()"
                    :aspectRatio="'162/54'"
                    @update:modelValue="($event) => (dialogData.customImageForm.tab_image_code = $event)"
                    imageToBase64
                    max-width="162px"
                  />
                  <div class="q-mt-xs">
                    {{ $t("edit_form.image_recommended_size", { width: "162", height: "54", unit: "px" }) }}
                  </div>
                  <div>{{ $t("edit_form.image_file_size", { limit: "200KB" }) }}</div>
                </div>
              </div>
            </div>
            <!-- 寬版 圖片設定 -->
            <div class="text-subtitle1 q-mb-md">{{ $t("common.square") }}</div>
            <div class="custom-image-content">
              <div class="row q-col-gutter-md">
                <div class="q-mr-lg">
                  <q-radio
                    v-model="dialogData.customImageForm.enable_square_image"
                    :val="false"
                    :label="$t('common.default')"
                    class="items-center"
                  />
                </div>
                <div>
                  <q-radio
                    v-model="dialogData.customImageForm.enable_square_image"
                    :val="true"
                    :label="$t('common.custom')"
                    class="items-center"
                  />
                  <PreviewImage
                    :parentImage="dialogData.customImageForm.square_image_code"
                    :defaultImage="addProductCustomSquareDefault()"
                    :aspectRatio="'165/139'"
                    @update:modelValue="($event) => (dialogData.customImageForm.square_image_code = $event)"
                    imageToBase64
                    max-width="165px"
                  />
                  <div class="q-mt-xs">
                    {{ $t("edit_form.image_recommended_size", { width: "500", height: "424", unit: "px" }) }}
                  </div>
                  <div>{{ $t("edit_form.image_file_size", { limit: "200KB" }) }}</div>
                </div>
              </div>
            </div>
            <!--長板-->
            <div class="text-subtitle1 q-mb-md">{{ $t("common.wide_version") }}</div>
            <div class="custom-image-content">
              <div class="row q-col-gutter-md">
                <div class="q-mr-lg">
                  <q-radio
                    v-model="dialogData.customImageForm.enable_wide_image"
                    :val="false"
                    :label="$t('common.default')"
                    class="items-center"
                  />
                </div>
                <div>
                  <q-radio
                    v-model="dialogData.customImageForm.enable_wide_image"
                    :val="true"
                    :label="$t('common.custom')"
                    class="items-center"
                  />
                  <PreviewImage
                    :parentImage="dialogData.customImageForm.wide_image_code"
                    :defaultImage="addProductCustomWideDefault()"
                    :aspectRatio="'222/95'"
                    @update:modelValue="($event) => (dialogData.customImageForm.wide_image_code = $event)"
                    imageToBase64
                    max-width="165px"
                  />
                  <div class="q-mt-xs">
                    {{ $t("edit_form.image_recommended_size", { width: "700", height: "300", unit: "px" }) }}
                  </div>
                  <div>{{ $t("edit_form.image_file_size", { limit: "200KB" }) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </dialog-comp>
  </div>
</template>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted, watch } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRoute, useRouter } from "vue-router"
  import { useQueryStore } from "src/stores/queryStore"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { useSearch } from "@/hook/useSearch"
  import { useEnv } from "src/hook/useEnv"
  import { useSiteStore } from "src/stores/siteStore"
  import { getGameTypes, updateGameType } from "@/api/gameType"
  import type * as Request from "@/api/request.type"
  import type * as Response from "@/api/response.type"
  import { usePermission } from "@/hook/usePermission"
  import { GAME_TYPE, LANGUAGE_TYPE } from "@/utils/constants"
  import PreviewImage from "@/components/forms/PreviewImage.vue"
  import { useDialog } from "src/hook/useDialog"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useLanguage } from "src/composables/useLanguage"
  import { useLanguageStore } from "src/stores/languageStore"
  import { useImage } from "@/hook/useImage"
  import { getEntranceMapList } from "@/api/productV2"

  const { addProductCustomTabDefault, addProductCustomSquareDefault, addProductCustomWideDefault } = useImage()

  const siteStore = useSiteStore()

  const { permission } = usePermission()
  const { t } = useI18n()
  const router = useRouter()
  const route = useRoute()
  const queryStore = useQueryStore()
  const { envData, isAgentMode } = useEnv()
  const { VITE_APP_BASE_API } = envData()
  const $q = useQuasar()

  const languageStore = useLanguageStore()

  const { availableLanguages } = useLanguage()
  const selectedLanguage = ref(languageStore.currentLanguage)
  const selectedGameType = ref(0)
  const selectedImgLanguage = ref("")
  const updateLanguage = (newLanguage: any) => {
    selectedLanguage.value = newLanguage
    onSubmit(catchQueryForm)
  }
  const updateGameType = (newType: any) => {
    selectedGameType.value = newType
    onSubmit(catchQueryForm)
  }

  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    useIntegration: true,
    useProductCode: true,
    useProductNames: true
  })

  const dropdownData = reactive<{
    list: {
      label: string
      value: number
    }[]
  }>({
    list: []
  })

  const tableColumn = computed<QTableProps["columns"]>(() => {
    const baseColumn: QTableProps["columns"] = [
      {
        name: "integration_name",
        label: t("query_params.gsc_name"),
        field: "integration_name",
        sortable: false,
        align: "center"
      },
      {
        name: "product_code",
        label: t("query_params.product_game_code"),
        field: "product_code",
        sortable: false,
        align: "center"
      },
      {
        name: "product_name",
        label: t("table_header.product"),
        field: "product_name",
        sortable: false,
        align: "center"
      },
      {
        name: "game_type",
        label: t("table_header.product_type"),
        field: "game_type",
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

    if (isAgentMode) {
      baseColumn.unshift({
        name: "position",
        label: t("table_header.id"),
        field: "position",
        sortable: false,
        align: "center"
      })
    }

    return baseColumn
  })

  const tableList = ref<Response.GetProductList>([])

  const { search, tableData, totalSize } = useSearch(getEntranceMapList)

  let catchQueryForm: Request.GetEntranceMapList
  async function onSubmit(queryForm: Request.GetEntranceMapList) {
    catchQueryForm = queryForm
    catchQueryForm.lan = selectedLanguage.value
    catchQueryForm.game_type = selectedGameType.value

    await search(queryForm)
    const searchResult = tableData.value as Response.GetProductList
    tableList.value = searchResult.map((e) => {
      e.origin_position = e.position
      return e
    })
  }

  const getGameLabel = computed(() => (gameType: GAME_TYPE.Enums) => {
    return t(GAME_TYPE.I18nKeys[gameType as keyof typeof GAME_TYPE.I18nKeys] || "common.unknow")
  })

  const handlePositionInput = async (row: Response.GameTypeItem) => {
    const position = row.position * 1
    if (position === row.origin_position) return

    $q.loading.show()
    try {
      const { search, status } = useSearch(updateGameType)
      const payload: Request.SetGameType = {
        game_type: `${row.game_type}`,
        position
      }
      await search(payload)
      if (status.value) {
        getGameTypeList()
        $q.notify({
          color: "green",
          message: t("message.edit_success"),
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
      submitFunction: handleEdit,
      showLabelCloseBtn: true
    }
  })
  interface CustomizeItem {
    language_code: string
    enable_tab_image: boolean
    enable_square_image: boolean
    enable_wide_image: boolean
    tab_image_code?: string
    square_image_code?: string
    wide_image_code?: string
  }
  const dialogData = reactive<{
    productId: number
    customImageForm: Request.SetGameTypeFormV2
    customize: CustomizeItem[]
  }>({
    productId: 0,
    customImageForm: {
      enable_tab_image: false,
      enable_square_image: false,
      enable_wide_image: false,
      tab_image_code: "",
      square_image_code: "",
      wide_image_code: ""
    },
    customize: [
      {
        language_code: "zh-tw",
        enable_tab_image: false,
        enable_square_image: false,
        enable_wide_image: false,
        tab_image_code: "",
        square_image_code: "https://api-devm-dev.gsiwl.com/uploads/agents/game/type/images/9_1_pc.png?v=1750754472",
        wide_image_code: ""
      },
      {
        language_code: "en",
        enable_tab_image: false,
        enable_square_image: false,
        enable_wide_image: false,
        tab_image_code: "https://api-devm-dev.gsiwl.com/uploads/agents/game/type/images/9_1_pc.png?v=1750754472",
        square_image_code: "",
        wide_image_code: ""
      }
    ]
  })

  function onSelectLanguage(lang: string) {
    selectedImgLanguage.value = lang

    if (lang === "") {
      // 全語系
      dialogData.customImageForm.enable_tab_image = false
      dialogData.customImageForm.enable_square_image = false
      dialogData.customImageForm.enable_wide_image = false
      dialogData.customImageForm.tab_image_code = ""
      dialogData.customImageForm.square_image_code = ""
      dialogData.customImageForm.wide_image_code = ""
    } else {
      const target = dialogData.customize.find((item) => item.language_code === lang)

      if (target) {
        dialogData.customImageForm.enable_tab_image = target.enable_tab_image
        dialogData.customImageForm.enable_square_image = target.enable_square_image
        dialogData.customImageForm.enable_wide_image = target.enable_wide_image
        dialogData.customImageForm.tab_image_code = target.tab_image_code
        dialogData.customImageForm.square_image_code = target.square_image_code
        dialogData.customImageForm.wide_image_code = target.wide_image_code
      } else {
        dialogData.customImageForm.enable_tab_image = false
        dialogData.customImageForm.enable_square_image = false
        dialogData.customImageForm.enable_wide_image = false
        dialogData.customImageForm.tab_image_code = ""
        dialogData.customImageForm.square_image_code = ""
        dialogData.customImageForm.wide_image_code = ""
      }
    }
  }
  watch(
    () => [
      dialogData.customImageForm.enable_tab_image,
      dialogData.customImageForm.enable_square_image,
      dialogData.customImageForm.enable_wide_image,
      dialogData.customImageForm.tab_image_code,
      dialogData.customImageForm.square_image_code,
      dialogData.customImageForm.wide_image_code,
      selectedImgLanguage.value
    ],
    () => {
      if (selectedImgLanguage.value === "") {
        /*// 🔥 全語系套用
        availableLanguages.value.forEach((lang) => {
          const target = dialogData.customize.find((item) => item.lang === lang)
          if (target) {
            target.enable_tab_image = dialogData.customImageForm.enable_tab_image
            target.enable_square_image = dialogData.customImageForm.enable_square_image
            target.enable_wide_image = dialogData.customImageForm.enable_wide_image
            target.tab_image_code = dialogData.customImageForm.tab_image_code
            target.square_image_code = dialogData.customImageForm.square_image_code
            target.wide_image_code = dialogData.customImageForm.wide_image_code
          } else {
            dialogData.customize.push({
              lang,
              enable_tab_image: dialogData.customImageForm.enable_tab_image,
              enable_square_image: dialogData.customImageForm.enable_square_image,
              enable_wide_image: dialogData.customImageForm.enable_wide_image,
              tab_image_code: dialogData.customImageForm.tab_image_code,
              square_image_code: dialogData.customImageForm.square_image_code,
              wide_image_code: dialogData.customImageForm.wide_image_code
            })
          }
        })*/
      } else {
        // 🔥 單一語系
        const target = dialogData.customize.find((item) => item.language_code === selectedImgLanguage.value)
        if (target) {
          target.enable_tab_image = dialogData.customImageForm.enable_tab_image
          target.enable_square_image = dialogData.customImageForm.enable_square_image
          target.enable_wide_image = dialogData.customImageForm.enable_wide_image
          target.tab_image_code = dialogData.customImageForm.tab_image_code
          target.square_image_code = dialogData.customImageForm.square_image_code
          target.wide_image_code = dialogData.customImageForm.wide_image_code
        } else {
          dialogData.customize.push({
            language_code: selectedImgLanguage.value,
            enable_tab_image: dialogData.customImageForm.enable_tab_image,
            enable_square_image: dialogData.customImageForm.enable_square_image,
            enable_wide_image: dialogData.customImageForm.enable_wide_image,
            tab_image_code: dialogData.customImageForm.tab_image_code,
            square_image_code: dialogData.customImageForm.square_image_code,
            wide_image_code: dialogData.customImageForm.wide_image_code
          })
        }
      }
    },
    { deep: true }
  )
  const {
    dialog: editDialog,
    openDialog: openEditDialog,
    loading: editLoading,
    openLoading: openEditLoading,
    closeLoading: closeEditLoading,
    closeDialog: closeEdit
  } = useDialog()

  function onEdit(row: Response.GameTypeItem) {
    dialogData.productId = row.agent_product_id
    selectedImgLanguage.value = ""
    /* dialogData.customImageForm.game_type = `${row.game_type}`
    dialogData.customImageForm.use_pc_image = row.use_pc_image ? 1 : 0
    dialogData.customImageForm.use_h5_image = row.use_h5_image ? 1 : 0
    dialogData.customImageForm.pc_image = row.pc_image.includes("uploads")
      ? `${VITE_APP_BASE_API}/${row.pc_image}?v=${row.updated_at}`
      : row.pc_image
    dialogData.customImageForm.h5_image = row.h5_image.includes("uploads")
      ? `${VITE_APP_BASE_API}/${row.h5_image}?v=${row.updated_at}`
      : row.h5_image
    dialogData.customImageForm.position = row.position*/

    openEditDialog()
  }

  async function handleEdit() {
    openEditLoading()
    const payload: Request.SetGameType = {
      game_type: dialogData.customImageForm.game_type,
      use_pc_image: dialogData.customImageForm.use_pc_image ? true : false,
      use_h5_image: dialogData.customImageForm.use_h5_image ? true : false
    }

    if (dialogData.customImageForm.pc_image.includes("data:image")) {
      payload.pc_image = dialogData.customImageForm.pc_image
    }
    if (dialogData.customImageForm.h5_image.includes("data:image")) {
      payload.h5_image = dialogData.customImageForm.h5_image
    }

    const { search, status } = useSearch(updateGameType)
    await search(payload)
    closeEditLoading()
    if (status.value) {
      $q.notify({
        type: "positive",
        message: t("message.edit_success"),
        position: "top",
        timeout: 300
      })
      onSubmit(catchQueryForm)
      closeEdit()
    }
  }

  onMounted(async () => {
    await queryStore.getGameTypeListV2()
    dropdownData.list = queryStore.gameTypeListV2.map((e) => {
      const label = t(GAME_TYPE.I18nKeys[e.value as keyof typeof GAME_TYPE.I18nKeys] || "common.unknow")
      const value = e.value as number
      return {
        label,
        value
      }
    })
    selectedGameType.value = dropdownData.list[0].value
    onSubmit(catchQueryForm)
  })
</script>

<style lang="scss" scoped>
  .sort-input {
    width: 4.6875rem;
    margin: 0 auto;

    :deep(.q-field__native) {
      .q-field__input {
        text-align: center;
      }
    }
  }

  .custom-image-form {
    display: flex;
    gap: 1.5rem;
    .custom-image-content {
      .title {
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1.25rem;
        padding-left: 0.625rem;
        margin-top: 1.25rem;
        margin-bottom: 0.625rem;
      }
      .custom-image-row {
        display: flex;
        justify-content: space-between;
        gap: 1.5rem;
        .custom-image-col {
          width: 30%;
        }
      }
    }
  }
</style>
