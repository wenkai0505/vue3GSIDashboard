<template>
  <div class="q-pa-md">
    <query v-model:total="totalSize" :configs="queryConfigs" @query-update="onSubmit">
      <template #mainContent>
        <div class="row q-mb-md justify-end">
          <q-btn outline color="main-color" @click="openCallDialog">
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
                {{ genTimeFormat(props.row.dial_out_time, "yyyy-MM-dd HH:mm:ss", false) }}
              </q-td>
              <!--意向標籤-->
              <q-td key="intend_status" :props="props">
                {{ $t(getIntendStatusI18nKey(props.row.intend_status)) }}
              </q-td>

              <!-- 功能 -->
              <q-td key="actions" :props="props">
                <q-btn flat fab-mini color="blue" @click="detailDialog = true">
                  {{ $t("btn.details") }}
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
            class="col-3 required"
            dense
            outlined
            v-model="countryCode"
            :options="columnCountryCode?.values"
            :label="countryCodeLabel"
          />
          <q-input class="col-9 required" outlined dense v-model="phone_number" :label="$t('table_header.phone_number')" />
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
        <div class="detail_content_left col-8 row q-px-md">
          <!-- 音樂播放器 -->
          <audio
            ref="audio"
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
            preload="metadata"
            @timeupdate="updateTime"
          />
          <div id="controls" class="row items-center justify-between full-width q-mb-md">
            <q-btn :icon="isPlaying ? 'pause' : 'arrow_right'" color="primary" round @click="togglePlay"></q-btn>
            <div id="progressBar" @click="seek">
              <div id="progress" :style="{ width: progressPercentage + '%' }"></div>
            </div>
            <span class="text-primary" id="time">{{ formattedCurrentTime }} / {{ formattedDuration }}</span>
            <q-btn outline color="main-color" >
              {{ $t("btn.download") }}
            </q-btn>
          </div>
          <div class="bg-grey-3 q-px-lg q-py-md full-width rounded-borders">
            <div class="row items-center justify-end">
              <span class="text-weight-bold message">{{ $t("table_header.voice_bot_name") }}</span>
            </div>

          </div>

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
  import { INTEND_STATUS } from "@/utils/constants"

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

  const voice_bot = ref("")
  const countryCode = ref("")
  const phone_number = ref("")

  const getAudio = () => {
    console.log(audio.value)
    audio.value?.play()
  }
  const audio = ref<HTMLAudioElement | null>(null)
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)

  const formattedCurrentTime = computed(() => {
    return formatTime(currentTime.value)
  })
  const formattedDuration = computed(() => {
    return formatTime(duration.value)
  })
  const progressPercentage = computed(() => {
    return duration.value ? (currentTime.value / duration.value) * 100 : 0
  })
  const togglePlay = () => {
    if (isPlaying.value) {
      audio.value?.pause()
    } else {
      audio.value?.play()
    }
    isPlaying.value = !isPlaying.value
  }
  const updateTime = () => {
    currentTime.value = audio.value?.currentTime ?? 0
    duration.value = audio.value?.duration ?? 0
    if (currentTime.value === duration.value) {
      isPlaying.value = false
    }
  }
  const seek = (event: MouseEvent) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const clickPosition = event.clientX - rect.left
    const totalWidth = rect.width
    const percentage = clickPosition / totalWidth
    if (audio.value) {
      audio.value.currentTime = percentage * duration.value
    }
  }
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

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

  function getIntendStatusI18nKey(status: string | number): string {
    return INTEND_STATUS.I18nKeys[status as keyof typeof INTEND_STATUS.I18nKeys] || "common.unknow"
  }

  onMounted(async () => {
    await handleGetMemberColumn(MEMBER_COLUMN_TYPE.Enums.REGISTER)
  })
</script>
<style lang="scss" scoped>
  .required {
    :deep(.q-field__label) {
      &:after {
        content: " *";
        color: red;
      }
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

  #progressBar {
    width: 60%;
    height: 10px;
    background: #AAAAAA;
    cursor: pointer;
    border-radius: 5px;
  }
  #progress {
    height: 100%;
    background: #6332C4;
    width: 0;
    border-radius: 5px;
  }
  #controls {
    display: flex;
    align-items: center;
  }
  #time {
    margin: 0 10px;
  }
  .message {
    font-size: 14px;
    color: #333333;
    background: #F0FAFF;
    width: 400px;
    padding: 20px;
    border-radius: 10px;
  }

</style>
