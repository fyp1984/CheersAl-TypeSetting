<script setup lang="ts">
const loading = ref(true)
const assetBase = import.meta.env.BASE_URL

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 420)
})
</script>

<template>
  <transition name="fade">
    <div
      v-if="loading"
      class="loading"
    >
      <img class="brand-logo" :src="`${assetBase}CheersAI-Logo.png`" alt="CheersAI">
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
  overflow: hidden;
  background: radial-gradient(circle at 20% 18%, rgba(43, 98, 240, 0.16), transparent 24%),
    radial-gradient(circle at 82% 30%, rgba(126, 166, 255, 0.16), transparent 26%),
    linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--background)) 60%, #ffffff 100%);
}

.brand-logo {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  box-shadow: 0 24px 52px rgba(18, 64, 210, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.72) inset;
  animation: logo-reveal 0.88s cubic-bezier(0.2, 0, 0, 1), logo-breathe 2.8s ease-in-out infinite 0.88s;
}

.loading strong {
  color: #0b1220;
  letter-spacing: 0.02em;
  animation: content-rise 0.6s ease-out 0.12s both;
}

.loading span {
  color: #667085;
  font-size: 14px;
  animation: content-rise 0.6s ease-out 0.22s both;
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

@keyframes logo-reveal {
  0% {
    opacity: 0;
    transform: scale(0.82) translateY(14px);
    filter: blur(14px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}

@keyframes logo-breathe {
  0%,
  100% {
    transform: translateY(0);
    box-shadow: 0 24px 52px rgba(18, 64, 210, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.72) inset;
  }
  50% {
    transform: translateY(-4px);
    box-shadow: 0 28px 64px rgba(18, 64, 210, 0.24), 0 0 0 1px rgba(255, 255, 255, 0.82) inset;
  }
}

@keyframes content-rise {
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
