<script setup lang="ts">
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([`close`])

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
        <DialogTitle>支持说明</DialogTitle>
      </DialogHeader>
      <div class="text-center py-4 space-y-3">
        <p>当前内部版本已移除赞赏与捐赠入口。</p>
        <p class="text-sm text-muted-foreground">
          如需功能支持、UAT 配置或问题反馈，请通过内部工单或项目群联系产品与研发团队。
        </p>
      </div>
      <DialogFooter class="sm:justify-center">
        <Button @click="emit('close')">
          关闭
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
