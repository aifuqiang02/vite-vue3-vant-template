<script setup lang="ts">
import DefaultLayout from '@/layouts/default-layout.vue'

defineOptions({
  name: 'NotFoundView',
})
</script>

<template>
  <DefaultLayout title="页面不存在" description="你访问的地址可能已经变更。">
    <van-result status="404" title="404" sub-title="请检查路由或返回首页。">
      <template #footer>
        <van-button round type="primary" to="/">返回首页</van-button>
      </template>
    </van-result>
  </DefaultLayout>
</template>
