<script setup lang="ts">
import { computed } from 'vue'
import DefaultLayout from '@/layouts/default-layout.vue'
import { useAuthStore } from '@/stores/auth'

defineOptions({
  name: 'DashboardView',
})

const authStore = useAuthStore()
const stats = computed(() => [
  { label: '当前角色', value: authStore.roles.join(', ') || 'guest' },
  { label: '访问权限', value: authStore.hasAnyRole(['admin']) ? '含管理权限' : '普通成员' },
  { label: '账号邮箱', value: authStore.profile?.email || '-' },
])

const handleSignOut = () => {
  authStore.signOut()
}
</script>

<template>
  <DefaultLayout title="移动工作台" description="这页偏向手机端信息展示，结构尽量短平快。">
    <van-grid :column-num="3" square class="mobile-block">
      <van-grid-item v-for="item in stats" :key="item.label">
        <template #text>
          <div class="mobile-stat__label">{{ item.label }}</div>
          <strong class="mobile-stat__value">{{ item.value }}</strong>
        </template>
      </van-grid-item>
    </van-grid>

    <van-cell-group inset class="mobile-block">
      <van-cell title="权限路由演示" label="admin 账号可进入管理页" is-link to="/admin" />
      <van-cell title="无权限页" label="editor 访问管理页会被拦截" is-link to="/forbidden" />
    </van-cell-group>

    <div class="mobile-actions">
      <van-button v-permission="['admin']" block type="success">仅管理员可见按钮</van-button>
      <van-button block plain type="primary" @click="handleSignOut">退出登录</van-button>
    </div>
  </DefaultLayout>
</template>
