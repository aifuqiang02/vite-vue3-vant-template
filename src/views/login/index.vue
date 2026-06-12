<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showFailToast, showSuccessToast } from 'vant'
import DefaultLayout from '@/layouts/default-layout.vue'
import { useAuthStore } from '@/stores/auth'

defineOptions({
  name: 'LoginView',
})

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()
const form = reactive({
  username: 'admin',
  password: '123456',
})
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''

  try {
    await authStore.signIn(form)
    showSuccessToast('登录成功')
    const redirect =
      typeof route.query.redirect === 'string' ? route.query.redirect : authStore.redirectAfterLogin
    await router.push(redirect)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '登录失败'
    showFailToast(errorMessage.value)
  }
}
</script>

<template>
  <DefaultLayout title="移动端登录" description="Mock 环境可直接用 admin 或 editor 登录。">
    <van-form class="mobile-block" @submit="handleSubmit">
      <van-cell-group inset>
        <van-field
          v-model="form.username"
          name="username"
          label="账号"
          placeholder="admin / editor"
        />
        <van-field
          v-model="form.password"
          name="password"
          label="密码"
          type="password"
          placeholder="至少 6 位"
        />
      </van-cell-group>

      <p v-if="errorMessage" class="mobile-feedback">{{ errorMessage }}</p>

      <div class="mobile-actions">
        <van-button round block type="primary" native-type="submit" :loading="authStore.loading">
          登录
        </van-button>
        <van-button round block plain to="/">返回首页</van-button>
      </div>
    </van-form>
  </DefaultLayout>
</template>
