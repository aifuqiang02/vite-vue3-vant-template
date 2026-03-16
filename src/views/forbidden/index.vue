<script setup lang="ts">
import DefaultLayout from '@/layouts/default-layout.vue'

defineOptions({
  name: 'ForbiddenView',
})
</script>

<template>
  <DefaultLayout title="无权限访问" description="当前账号没有访问该移动端页面的权限。">
    <van-result status="warning" title="没有权限" sub-title="请切换管理员账号或联系系统管理员。">
      <template #footer>
        <van-button round type="primary" to="/dashboard">回到工作台</van-button>
      </template>
    </van-result>
  </DefaultLayout>
</template>
