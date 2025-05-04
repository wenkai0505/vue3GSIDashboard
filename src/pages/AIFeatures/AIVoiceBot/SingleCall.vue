<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-between">
          <q-btn outline color="red" @click="batch_delete_mode = !batch_delete_mode">
            {{ $t("btn.batch_delete") }}
          </q-btn>
          <q-btn outline color="main-color" @click="openDetailDialog">
            {{ $t("btn.call") }}
            <q-icon class="q-ml-xs" size="xs" name="call" />
          </q-btn>
        </div>

        <q-table
          square
          hide-pagination
          :rows-per-page-options="[0]"
          :rows="tableData"
          :columns="tableColumn"
          row-key="id"
          table-header-class="bg-success"
          :selection="`${batch_delete_mode ? 'multiple' : 'none'}`"
        >
          <template #body="props">
            <q-tr>
              <!--語音助理-->
              <q-td key="voice_bot_name" :props="props">
                {{ props.row.voice_bot_name }}
              </q-td>
              <!--電話-->
              <q-td key="phone_number" :props="props">
                {{ props.row.phone_number }}
              </q-td>
              <!--撥出時間-->
              <q-td key="dial_out_time" :props="props">
                {{ props.row.dial_out_time }}
              </q-td>
              <!--意向標籤-->
              <q-td key="intend_status" :props="props">
                {{ props.row.intend_status }}
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini color="blue" v-if="props.row.zero_level_count > 0" @click="detailDialog = true">
                  {{ $t("btn.details") }}
                </q-btn>

                <q-btn flat fab-mini icon="delete" color="grey" @click="onDelete(props.row)">
                  <q-tooltip anchor="top middle" self="bottom middle">{{ $t("btn.remove") }}</q-tooltip>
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
  </div>

  <!-- 刪除彈窗 -->
  <!-- mainContent -->
  <dialog-comp v-model="deleteDialog" :configs="dialogConfigs.delete" :loading="deleteLoading">
    <template #mainContent>
      <div>{{ $t("common.sure_to_delete_commission") }}</div>
    </template>
  </dialog-comp>

  <!-- 撥出彈窗 -->
  <dialog-comp v-model="callDialog" :configs="dialogConfigs.call" max-width="500px" persistent>
    <template #mainContent>
      <AIVoiceBot name="AIVoiceBot" v-model="voice_bot" @update:model-value="console.log(voice_bot)" />
      <q-btn
        color="success"
        class="full-width full-height q-mt-sm q-mb-md"
        :loading="playSpinShow"
        icon="arrow_right"
        >{{ $t("btn.play") }}</q-btn
      >
      <div class="q-pa-md bg-grey-3 rounded-borders">
        <div class="col-12 row justify-between no-wrap q-gutter-xs q-mb-lg">
          <q-select
            class="col-3"
            dense
            outlined
            v-model="countryCode"
            :options="columnCountryCode?.values"
            :label="countryCodeLabel"
          />
          <q-input class="col-9" outlined dense v-model="phone_number" :label="$t('table_header.phone_number')" />
        </div>
        <div class="row justify-between items-center q-mb-lg">
          <span class="line col-5"></span>
          <span class="col-2 separatorText">{{ $t("common.or") }}</span>
          <span class="line col-5"></span>
        </div>
        <div class="q-px-xl">
          <div class="row justify-between items-center">
            <div class="phone_btn" v-for="(num, index) in 9" :key="index">{{ num }}</div>
            <div class="phone_btn">＊</div>
            <div class="phone_btn">0</div>
            <div class="phone_btn">＃</div>
          </div>
          <div class="phone_btn q-mx-auto bg-primary">
            <q-icon size="md" name="call" />
          </div>
        </div>
      </div>
    </template>
  </dialog-comp>

  <!-- 詳情彈窗 -->
  <dialog-comp v-model="detailDialog" :configs="dialogConfigs.detail" max-width="1000px" persistent>
    <template #mainContent>
      <div class="detail_content row">
        <div class="detail_content_left col-8 row">
          <!-- 音樂播放器 -->
          <audio ref="audio" src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" controls />
          <q-icon size="md" name="call" @click="getAudio" />
        </div>
        <q-separator vertical inset />
        <div class="detail_content_right col"></div>
      </div>
    </template>
  </dialog-comp>
</template>

<script lang="ts" setup>
  import { reactive, ref, computed, onMounted } from "vue"
  import { useI18n } from "vue-i18n"
  import { QTableProps, useQuasar } from "quasar"
  import { useRouter } from "vue-router"

  import { useCommon } from "@/hook/useCommon"
  import { useSearch } from "@/hook/useSearch"
  import { useDialog } from "src/hook/useDialog"
  import { REWARD_TYPE, CURRENCY_TYPE } from "@/utils/constants"
  import query, { IQueryConfig } from "@/components/query/common.vue"
  import { getAIVoiceBotList } from "@/api/AIVoiceBot"
  import type { GetAIVoiceBotList } from "@/api/request.type"
  import { useEnv } from "src/hook/useEnv"
  import { MEMBER_COLUMN_TYPE } from "src/utils/constants"
  import DialogComp from "@/components/dialogs/index.vue"
  import { IDialogConfig, DialogType } from "@/components/dialogs/types"
  import { useAgentCommissionStore } from "@/stores/agentCommissionStore"
  import AIVoiceBot from "@/components/query/selects/AIVoiceBot.vue"
  import { useMember } from "src/composables/useMember"
  const { columnCountryCode, handleGetMemberColumn } = useMember()

  import { usePermission } from "@/hook/usePermission"

  const { permission } = usePermission()

  const { t, locale } = useI18n()
  const agentCommissioStore = useAgentCommissionStore()

  const $q = useQuasar()
  const router = useRouter()
  const queryConfigs = reactive<IQueryConfig>({
    submitOnLoaded: true,
    allowSameSubmit: true,
    usePagination: true,
    useDatePicker: true,
    useIntendStatus: true,
    useEnableStatus: true,
    customDateTimeLabelI18nKey: "query_params.creation_time",
    useTimePicker: true
  })

  const batch_delete_mode = ref(false)

  const voice_bot = ref("")
  const countryCode = ref("")
  const phone_number = ref("")

  const audio = ref<HTMLAudioElement | null>(null)


  const playSpinShow = ref(false)

  let { search, tableData, totalSize } = useSearch(getAIVoiceBotList)
  const { genTimeFormat } = useCommon()

  const countryCodeLabel = computed(() => {
    // 若 columnCountryCode 或 lang 尚未載入，回傳空字串
    if (!columnCountryCode.value?.lang) return ""
    // 只允許特定 key
    return columnCountryCode.value.lang[locale.value as keyof typeof columnCountryCode.value.lang] ?? ""
  })

  async function onSubmit(queryForm: GetAIVoiceBotList) {
    console.log(queryForm)
    await search(queryForm)
  }

  const tableColumn = computed<QTableProps["columns"]>(() => [
    {
      name: "voice_bot_name",
      label: t("table_header.voice_bot_name"),
      field: "voice_bot_name",
      sortable: false,
      align: "center"
    },
    {
      name: "phone_number",
      label: t("table_header.phone_number"),
      field: "phone_number",
      sortable: false,
      align: "center"
    },

    {
      name: "dial_out_time",
      label: t("table_header.dial_out_time"),
      field: "dial_out_time",
      sortable: false,
      align: "center"
    },
    {
      name: "intend_status",
      label: t("table_header.intend_status"),
      field: "intend_status",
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
  ])
  const {
    dialog: deleteDialog,
    openDialog: openDeleteDialog,
    loading: deleteLoading,
    openLoading: openDeleteLoading,
    closeLoading: closeDeleteLoading
  } = useDialog()
  const dialogConfigs = reactive<{
    [key: string]: IDialogConfig
  }>({
    delete: {
      dialogLabelI18nKey: "common.delete",
      type: DialogType.EDIT,
      useActions: true,
      submitFunction: handleDelete
    },
    call: {
      dialogLabelI18nKey: "common.call",
      showLabelCloseBtn: true,
      type: DialogType.VIEW
      // submitFunction: handleCall
    },
    detail: {
      dialogLabelI18nKey: "common.call_details",
      showLabelCloseBtn: true,
      type: DialogType.VIEW
      // submitFunction: handleCall
    }
  })

  const { dialog: callDialog, openDialog: openCallDialog, closeLoading: closeCallLoading } = useDialog()

  const { dialog: detailDialog, openDialog: openDetailDialog, closeLoading: closeDetailLoading } = useDialog()

  const dialogDataId = ref(0)
  function onDelete(row: GetAIVoiceBotList) {
    dialogDataId.value = row.id
    openDeleteDialog(row)
  }
  async function handleDelete() {
    $q.notify({
      type: "positive",
      message: t("message.delete_success"),
      position: "top",
      timeout: 300
    })
  }

  // const updateEnable = async (row: { id: number; enabled: boolean }) => {
  //   let sendData = {
  //     id: row.id,
  //     enabled: row.enabled
  //   }
  //   const res = await updateAgentMemberCommissionSetting(sendData)
  //   if (res.code === 0) {
  //     $q.notify({
  //       type: "positive",
  //       message: t("message.edit_success"),
  //       position: "top",
  //       timeout: 300
  //     })
  //   }
  // }

  const getAudio = () => {
    console.log(audio.value)
    audio.value?.play()
  }

  onMounted(async () => {
    await handleGetMemberColumn(MEMBER_COLUMN_TYPE.Enums.REGISTER)
  })
</script>
<style lang="scss" scoped>
  :deep(.q-field__label) {
    &:after {
      content: " *";
      color: red;
    }
  }

  .line {
    height: 1px;
    background-color: #595959;
  }

  .separatorText {
    text-align: center;
    color: #595959;
  }

  .phone_btn {
    font-size: 30px;
    color: #fff;
    background: rgba(0, 0, 0, 0.4);
    width: 90px;
    height: 90px;
    border-radius: 50%;
    text-align: center;
    line-height: 90px;
    margin-bottom: 10px;
    user-select: none;
    cursor: pointer;
  }
</style>
