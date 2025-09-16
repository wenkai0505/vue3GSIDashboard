<template>
  <q-form class="form-seo" @submit="handleSubmit">
    <q-card class="q-pa-md bg-transparent" flat>
      <q-card-section class="form-seo-title">{{ $t("seo.seo_configuration") }}</q-card-section>
      <q-card-section class="form-seo-content">
        <template v-for="seoItem in form.seoList" :key="seoItem.type">
          <h3 class="form-text">{{ $t(SEO_CONFIG_TYPE.I18nKeys[seoItem.type]) }}</h3>
          <div class="form-value">
            <q-input
              v-model="seoItem.content"
              dense
              outlined
              class="form-input"
              :placeholder="$t(SEO_CONFIG_TYPE.I18nPlaceholder[seoItem.type])"
            ></q-input>
          </div>
        </template>
      </q-card-section>
      <q-card-section class="warning-content">
        <span class="warning-text"> {{ $t("seo.seo_configuration_reminder") }}</span>
      </q-card-section>

      <q-card-section class="flex items-center justify-center gap-4">
        <q-btn color="primary" class="submit-btn" type="submit" :loading="isLoading" :disable="!permission.edit">
          {{ $t("btn.save") }}
        </q-btn>
      </q-card-section>
      <q-separator class="my-4" />
    </q-card>
  </q-form>
</template>

<script setup lang="ts">
  import { ref, reactive, onMounted } from "vue"
  import { usePermission } from "@/hook/usePermission"
  import { useS3Upload } from "src/composables/useS3Upload"
  import { SEO_CONFIG_TYPE } from "src/utils/constants"

  type SEOItem = {
    type: SEO_CONFIG_TYPE.Enums
    content: string
  }

  type SEOForm = {
    seoList: SEOItem[]
  }

  const { permission } = usePermission()
  const { S3_STORAGE_CATEGORY, uploadSingleFile } = useS3Upload()
  const isLoading = ref(false)

  const form = reactive<SEOForm>({
    seoList: [
      {
        type: "title",
        content: "好吃網"
      },
      {
        type: "description",
        content: "專注介紹各種美食"
      },
      {
        type: "image",
        content: "https://fastly.picsum.photos/id/962/500/300.jpg?hmac=u0s-ZaVFueyCDUeuFxtPjwO7EmtjcCxcVGoZ6N7V9wU"
      }
    ]
  })

  const initSEOList = () => {
    form.seoList = Object.values(SEO_CONFIG_TYPE.Enums).map((type) => ({
      type,
      content: ""
    }))
  }

  const generateMetaString = (seoList: SEOItem[]): string => {
    const map = seoList.reduce((acc, item) => {
      acc[item.type] = item.content
      return acc
    }, {} as Record<string, string>)

    const title = map.title || ""
    const description = map.description || ""
    const image = map.image || ""

    return `
    <title>${title}</title>
    <!-- Primary Meta Tags -->
    <meta name="title" content="${title}">
    <meta name="description" content="${description}">

    <!-- Open Graph / Facebook -->
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">

    <!-- Twitter -->
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    `
  }

  const handleSubmit = async () => {
    const htmlContent = generateMetaString(form.seoList)
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" })
    const file = new File([blob], "custom_head_inject_extensions.html", {
      type: "text/html"
    })

    if (file) {
      // TODO: 上傳檔案到 S3
      return
      const { status, data, msg } = await uploadSingleFile({
        file,
        storage_category: S3_STORAGE_CATEGORY.Enums.site_verification
      })

      console.log("status", status)
      console.log("data", data)
      console.log("stamsgtus", msg)
    }

    // // 生成下載連結
    // const url = URL.createObjectURL(file)
    // const a = document.createElement("a")
    // a.href = url
    // a.download = file.name
    // document.body.appendChild(a)
    // a.click()
    // a.remove()
    // URL.revokeObjectURL(url) // 釋放資源
  }

  onMounted(() => {
    // initSEOList()
  })
</script>

<style scoped lang="scss">
  .form-seo {
    .form-seo-title {
      @apply p-0 text-xl font-bold;
    }
    .form-seo-content {
      @apply grid grid-cols-[auto_1fr] gap-4 items-center mb-0 px-0;

      .form-text {
        @apply text-base;
      }

      .form-value {
        @apply flex items-center;
        .form-input {
          width: 35.625rem;
          :deep(.q-field__control) {
            border-radius: 0.25rem;
            min-height: 2.25rem;

            :deep(.q-field__native) {
              min-height: 2.25rem;
            }
          }
          :deep(.q-field__append) {
            border-radius: 0.25rem;
            min-height: 2.25rem;
          }
          :deep(.q-field__bottom) {
            bottom: -1rem;
          }
        }
      }
    }
    .warning-content {
      @apply p-0;
      .warning-text {
        @apply text-base font-semibold align-middle;
        color: red;
      }
    }
    .submit-btn {
      width: 12rem;
      height: 2.875rem;
      font-size: 1rem;
      border-radius: 6px;
    }
  }
</style>
