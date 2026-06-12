<script setup lang="ts">
import DefaultLayout from '@/layouts/default-layout.vue'

defineOptions({
  name: 'AdminView',
})
</script>

<template>
  <DefaultLayout
    title="管理员专区"
    description="这里可以继续扩展移动端审核、运营面板、仪表卡片等功能。"
  >
    <van-empty image="search" description="当前是管理员示例页面">
      <van-button round type="primary" to="/dashboard">返回工作台</van-button>
    </van-empty>
  </DefaultLayout>
</template>
