<template>
  <div class="q-pa-md">
    <q-table
      square
      hide-pagination
      :rows-per-page-options="[0]"
      :columns="tableColumn"
      :rows="tableData"
      row-key="id"
      class="q-mt-md"
    >
      <template #top>
        <q-btn outline color="main-color" @click="onAction">
          {{ $t("btn.add_banner") }}
          <q-icon class="q-ml-xs" size="xs" name="add_circle_outline" />
        </q-btn>
        <q-btn outline color="main-color q-ml-sm" @click="onShow">
          {{ $t("btn.placement_indication") }}
        </q-btn>
      </template>

      <template #body="props">
        <q-tr>
          <q-td key="id" :props="props">
            {{ props.row.id }}
            <q-icon name="menu" style="font-size: 1.5em" @click="props.expand = !props.expand" />
          </q-td>
          <q-td key="title">
            <q-input
              v-model="props.row.original_title"
              outlined
              :label="$t('common.home_page_new_banner_title')"
              readonly
            />
          </q-td>
          <q-td key="time" class="main-date-field">
            <q-input
              :model-value="`${props.row.original_date.from} - ${props.row.original_date.to}`"
              outlined
              :label="$t('table_header.display_time')"
              readonly
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.original_date" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <span v-if="props.row.launched" class="reminder-text">{{ $t("common.launched") }}</span>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row">
              <span class="uploader-language-code">EN</span>
              <q-uploader />
            </div>
          </q-td>
          <q-td key="actions">
            <q-btn color="red" :label="$t('common.delete')" />
          </q-td>
        </q-tr>
        <q-tr v-show="props.expand" :props="props">
          <q-td key="id" />
          <q-td key="title">
            <q-input v-model="props.row.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </q-td>
          <q-td key="time">
            <q-input
              :model-value="`${props.row.date.from} - ${props.row.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="props.row.date" range :no-unset="true">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row">
              <span class="uploader-language-code">EN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">CN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">TW</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">VN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">IN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">TH</span>
              <q-uploader />
            </div>
          </q-td>
          <q-td key="actions">
            <q-btn color="green" class="q-mr-xs" @click="onSave">{{ $t("btn.save") }}</q-btn>
          </q-td>
        </q-tr>
      </template>

      <template #top-row>
        <q-tr v-show="showNewBanner">
          <q-td key="id"> </q-td>
          <q-td key="title">
            <q-input v-model="newBannerForm.title" outlined :label="$t('common.home_page_new_banner_title')" />
          </q-td>
          <q-td key="time" class="main-date-field">
            <q-input
              :model-value="`${newBannerForm.date.from} - ${newBannerForm.date.to}`"
              outlined
              :label="$t('table_header.display_time')"
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="newBannerForm.date" range>
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Close" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </q-td>
          <q-td key="image_preview" class="image-preview_expanded_row">
            <div class="row">
              <span class="uploader-language-code">EN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">CN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">TW</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">VN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">IN</span>
              <q-uploader />
            </div>
            <div class="row">
              <span class="uploader-language-code">TH</span>
              <q-uploader />
            </div>
          </q-td>
          <q-td key="actions" class="actions-field">
            <q-btn outline color="row bg-primary text-white" class="row" @click="onSave(), onCancel()">
              {{ $t("btn.add") }}
            </q-btn>
            <q-btn outline color="main-color" class="row" @click="onCancel">
              {{ $t("btn.cancel") }}
            </q-btn>
          </q-td>
        </q-tr>
      </template>

      <template #no-data>
        <div class="full-width row flex-center q-gutter-sm">{{ $t("common.no_data") }}</div>
      </template>
    </q-table>
  </div>
  <vue-easy-lightbox :visible="showFullscreenImage" :imgs="Banner" :rotate-disabled="true" @hide="onHide" />
</template>

<script lang="ts" setup>
  import { computed, ref } from "vue"
  import { QTableProps } from "quasar"
  import { useI18n } from "vue-i18n"
  import Banner from "@/assets/images/common/mobile-home-banner.png"
  import VueEasyLightbox from "vue-easy-lightbox"
  import { useQuasar } from "quasar"

  const { t } = useI18n()

  const showNewBanner = ref(false)
  const newBannerForm = ref({
    title: "",
    date: { from: "", to: "" }
  })

  const tableColumn = computed<QTableProps["columns"]>(() => [
    { name: "id", label: t("table_header.sequence"), field: "id", sortable: true, align: "left" },
    { name: "title", label: t("table_header.title"), field: "title", sortable: false, align: "center" },
    {
      name: "time",
      label: t("table_header.display_time"),
      field: "time",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "image_preview",
      label: t("table_header.picture_preview"),
      field: "image_preview",
      sortable: false,
      align: "center",
      dataType: "date"
    },
    {
      name: "actions",
      label: t("table_header.actions"),
      field: "actions",
      sortable: false,
      align: "center"
    }
  ])

  const tableData = ref([
    {
      id: 1,
      title: "Home Banner 1",
      original_title: "Home Banner 1",
      date: { from: "2024/01/01", to: "2024/02/29" },
      original_date: { from: "2024/01/01", to: "2024/02/29" },
      launched: true
    },
    {
      id: 2,
      title: "Home Banner 2",
      original_title: "Home Banner 2",
      date: { from: "2024/02/01", to: "2024/02/29" },
      original_date: { from: "2024/02/01", to: "2024/02/29" },
      launched: true
    },
    {
      id: 2,
      title: "Home Banner 3",
      original_title: "Home Banner 3",
      date: { from: "2024/03/01", to: "2024/03/31" },
      original_date: { from: "2024/03/01", to: "2024/03/31" },
      launched: false
    }
  ])

  const showFullscreenImage = ref(false)
  const onShow = () => (showFullscreenImage.value = true)
  const onHide = () => (showFullscreenImage.value = false)

  const $q = useQuasar()
  const onSave = () => {
    $q.notify({
      type: "positive",
      message: t("message.success"),
      position: "top",
      timeout: 300
    })
  }

  const onAction = () => {
    showNewBanner.value = true
  }

  const onCancel = () => {
    newBannerForm.value = {
      title: "",
      date: { from: "", to: "" }
    }
    showNewBanner.value = false
  }
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";

  ::v-deep(.uploader-language-code) {
    margin: auto 10px;
  }

  ::v-deep(.image-preview_expanded_row > :not(:first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.q-uploader__list) {
    min-height: 30px;
  }

  ::v-deep(.actions-field > :not(first-child)) {
    margin-top: 10px;
  }

  ::v-deep(.image-preview_expanded_row > .row > .uploader-language-code) {
    width: 20px;
  }

  ::v-deep(.reminder-text) {
    float: left;
    color: red;
    margin-top: 2px;
  }

  .vel-modal {
    ::v-deep(.vel-img-wrapper) {
      cursor: grab !important;
      &:active {
        cursor: grabbing !important;
      }
    }
    ::v-deep(.vel-toolbar) {
      background-color: transparent;
      .toolbar-btn {
        background-color: transparent;
        .vel-icon {
          width: 40px;
          height: 40px;
        }
      }
      .toolbar-btn__resize {
        display: none;
      }
    }
    ::v-deep(.btn__close) {
      width: 33px;
      height: 33px;
      background-color: rgba($color: #fff, $alpha: 0.2);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 1;
      .vel-icon {
        width: 18px;
        height: 18px;
      }
    }
  }
</style>
