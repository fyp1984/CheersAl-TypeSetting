<script setup lang="ts">
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits([`close`])
const assetBase = import.meta.env.BASE_URL
const sections = [
  {
    title: `产品定位`,
    items: [
      `CheersAI-TS 是面向内容团队的 Markdown 排版与发布工作台，聚焦公众号与内容渠道发布前的排版整理、预览校验与素材组织。`,
    ],
  },
  {
    title: `核心能力`,
    items: [
      `Markdown 编辑与实时预览`,
      `主题样式、标题层级与字体配置`,
      `图片上传、图床接入与内容导入`,
      `适配公众号场景的复制与导出能力`,
      `支持 Mermaid、PlantUML、KaTeX、信息图等增强表达`,
    ],
  },
  {
    title: `部署与使用`,
    items: [
      `本地开发可使用 pnpm install 与 pnpm web dev。`,
      `本地交付可通过 docker compose up --build -d 启动，访问 /CheersAI-TS/ 路径。`,
      `当前 UI 采用 CheersAI 品牌标识、设计 Token 与轻量 PWA 离线支持。`,
    ],
  },
  {
    title: `当前版本说明`,
    items: [
      `帮助菜单中的支持入口已改为微信公众号二维码展示。`,
      `README 已按当前产品能力重写，可作为交付说明与后续维护入口。`,
      `当前版本保留既有核心编辑逻辑，不对业务能力做破坏性调整。`,
    ],
  },
]

function onUpdate(val: boolean) {
  if (!val) {
    emit(`close`)
  }
}
</script>

<template>
  <Dialog :open="props.visible" @update:open="onUpdate">
    <DialogContent class="release-dialog">
      <DialogHeader>
        <DialogTitle>版本说明</DialogTitle>
      </DialogHeader>
      <div class="release-content">
        <div class="release-hero">
          <img class="brand-logo" :src="`${assetBase}CheersAI-Logo.png`" alt="CheersAI">
          <div>
            <h3>CheersAI-TS</h3>
            <p>内容排版与发布工作台</p>
          </div>
        </div>
        <section v-for="section in sections" :key="section.title" class="release-section">
          <h4>{{ section.title }}</h4>
          <ul>
            <li v-for="item in section.items" :key="item">
              {{ item }}
            </li>
          </ul>
        </section>
        <div class="release-source">
          本产品当前版本基于内部品牌化改造交付，底层能力源于开源软件
          <a href="https://md.doocs.org" target="_blank" rel="noreferrer">md.doocs.org</a>。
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
.release-dialog {
  max-width: 760px;
}

.release-content {
  max-height: min(70vh, 720px);
  overflow-y: auto;
  padding-right: 4px;
}

.release-hero {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.brand-logo {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  box-shadow: 0 18px 36px rgba(18, 64, 210, 0.14);
}

.release-hero h3 {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #0b1220;
}

.release-hero p {
  margin: 6px 0 0;
  color: #667085;
  font-size: 14px;
}

.release-section + .release-section {
  margin-top: 18px;
}

.release-section h4 {
  margin: 0 0 10px;
  color: #1240d2;
  font-size: 15px;
}

.release-section ul {
  margin: 0;
  padding-left: 18px;
  color: #2a3447;
  line-height: 1.7;
  font-size: 14px;
}

.release-source {
  margin-top: 20px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #eaecf0;
  color: #667085;
  font-size: 13px;
  line-height: 1.7;
}

.release-source a {
  color: #1240d2;
  text-decoration: none;
}
</style>
