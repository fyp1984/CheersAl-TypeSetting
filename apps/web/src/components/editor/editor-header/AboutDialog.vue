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
    <DialogContent>
      <DialogHeader>
        <DialogTitle>关于</DialogTitle>
      </DialogHeader>
      <div class="text-center flex flex-col items-center gap-4 py-2">
        <img class="brand-logo" :src="`${assetBase}CheersAI-Logo.png`" alt="CheersAI">
        <div>
          <h3 class="text-xl font-semibold text-slate-950">
            CheersAI-TS
          </h3>
          <p class="text-sm text-slate-500 mt-2">
            面向内容团队的 Markdown 排版与发布工作台，聚焦公众号内容编辑、预览校验与发布前整理。
          </p>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          <span class="tag">Markdown</span>
          <span class="tag">公众号排版</span>
          <span class="tag">本地预览</span>
        </div>
      </div>
      <DialogFooter class="sm:justify-center">
        <Button @click="emit('close')">
          知道了
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<style scoped>
.brand-logo {
  width: 96px;
  height: 96px;
  border-radius: 28px;
  box-shadow: 0 18px 36px rgba(18, 64, 210, 0.16);
}

.tag {
  padding: 6px 12px;
  border-radius: 999px;
  background: #eff4ff;
  border: 1px solid #dce7ff;
  color: #1240d2;
  font-size: 12px;
}
</style>
