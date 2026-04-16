<script setup lang="ts">
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits([`close`])
const assetBase = import.meta.env.BASE_URL
function onUpdate(val: boolean) {
  if (!val) {
    emit(`close`)
  }
}
</script>

<template>
  <Dialog :open="props.visible" @update:open="onUpdate">
    <DialogContent class="support-dialog">
      <DialogHeader>
        <DialogTitle>支持</DialogTitle>
      </DialogHeader>
      <div class="support-card">
        <div class="support-copy">
          <div class="wechat-title">
            微信搜一搜
          </div>
          <div class="wechat-keyword">
            CheersAI
          </div>
          <p class="wechat-desc">
            扫码关注微信公众号，获取产品动态、使用指引和内容排版案例。
          </p>
        </div>
        <div class="qrcode-shell">
          <img class="qrcode-img" :src="`${assetBase}wechat-support-qrcode.png`" alt="CheersAI 微信公众号二维码">
        </div>
      </div>
      <DialogFooter class="sm:justify-center">
        <Button @click="emit('close')">
          关闭
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<style scoped>
.support-dialog {
  max-width: 720px;
}

.support-card {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(220px, 260px);
  gap: 24px;
  align-items: center;
  padding: 12px 0 4px;
}

.support-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wechat-title {
  font-size: 28px;
  font-weight: 700;
  color: #16a34a;
}

.wechat-keyword {
  display: inline-flex;
  width: fit-content;
  padding: 12px 18px;
  border-radius: 16px;
  background: #f5f7fb;
  border: 1px solid #dce7ff;
  color: #0b1220;
  font-size: 30px;
  font-weight: 600;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}

.wechat-desc {
  margin: 0;
  color: #667085;
  line-height: 1.7;
  font-size: 14px;
}

.qrcode-shell {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  border-radius: 24px;
  background: linear-gradient(180deg, #eff4ff 0%, #ffffff 100%);
  border: 1px solid #dce7ff;
  box-shadow: 0 18px 40px rgba(18, 64, 210, 0.12);
}

.qrcode-img {
  width: 100%;
  max-width: 220px;
  border-radius: 18px;
}

@media (max-width: 768px) {
  .support-card {
    grid-template-columns: 1fr;
  }

  .wechat-title {
    font-size: 24px;
  }

  .wechat-keyword {
    font-size: 24px;
  }
}
</style>
