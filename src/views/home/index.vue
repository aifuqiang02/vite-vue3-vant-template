<script setup lang="ts">
import { computed } from 'vue'
import { showToast } from 'vant'
import DefaultLayout from '@/layouts/default-layout.vue'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'

defineOptions({
  name: 'HomeView',
})

const appStore = useAppStore()
const authStore = useAuthStore()
const nextThemeLabel = computed(() => (appStore.isDark ? '切换浅色' : '切换深色'))

const quickEntries = [
  { title: '移动端路由骨架', value: 'Tab 导航 + 登录页 + 受保护页面' },
  { title: '请求与鉴权', value: 'axios、401 自动续期、权限按钮' },
  { title: '工程能力', value: 'lint、test、build、husky、CI' },
]

const toggleTheme = () => {
  appStore.setTheme(appStore.isDark ? 'light' : 'dark')
}

const handleToast = () => {
  showToast('Vant 移动端模板已经接入完成')
}
</script>

<template>
  <DefaultLayout
    title="移动端底座"
    description="适合作为 H5、企业微信、公众号或混合容器项目的起点。"
  >
    <van-notice-bar
      left-icon="volume-o"
      text="已接入 Vant 4，全局主题、登录态和权限路由可直接复用。"
    />

    <van-cell-group inset class="mobile-block">
      <van-cell
        v-for="entry in quickEntries"
        :key="entry.title"
        :title="entry.title"
        :value="entry.value"
      />
    </van-cell-group>

    <van-grid :column-num="2" :border="false" class="mobile-block">
      <van-grid-item icon="manager-o" text="登录页" to="/login" />
      <van-grid-item icon="apps-o" text="工作台" to="/dashboard" />
      <van-grid-item icon="shield-o" text="管理页" to="/admin" />
      <van-grid-item icon="chat-o" text="Toast 演示" @click="handleToast" />
    </van-grid>

    <van-card class="mobile-block" title="主题与登录状态" desc="保留了底座里的主题切换和权限体系。">
      <template #tags>
        <van-tag plain type="primary">{{
          authStore.isAuthenticated ? '已登录' : '未登录'
        }}</van-tag>
        <van-tag plain type="success">{{ authStore.roles.join(', ') || 'guest' }}</van-tag>
      </template>
      <template #footer>
        <van-space>
          <van-button size="small" type="primary" @click="toggleTheme">{{
            nextThemeLabel
          }}</van-button>
          <van-button size="small" plain to="/dashboard">进入工作台</van-button>
        </van-space>
      </template>
    </van-card>
  </DefaultLayout>
</template>
