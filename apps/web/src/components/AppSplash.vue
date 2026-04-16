<script setup lang="ts">
const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 120)
})
</script>

<template>
  <transition name="fade">
    <div
      v-if="loading"
      class="loading"
    >
      <img class="brand-logo" src="/CheersAI-Logo.png" alt="CheersAI">
      <strong>CheersAI-TS 正在载入</strong>
      <span>内容排版与发布工作台</span>
    </div>
  </transition>
</template>

<style lang="less" scoped>
.loading {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 100vw;
  height: 100vh;
  font-size: 18px;
  background-color: hsl(var(--background));
}

.brand-logo {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  box-shadow: 0 18px 36px rgba(18, 64, 210, 0.16);
}

.loading span {
  color: #667085;
  font-size: 14px;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave {
  opacity: 1;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
</style>
