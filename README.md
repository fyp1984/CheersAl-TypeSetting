# CheersAI-TS

CheersAI-TS 是 CheersAI 面向内容团队的 Markdown 排版与发布工作台，用于完成内容草稿编辑、版式调整、素材插入、预览校验与发布前整理。

## 产品定位

- 面向公众号与内容渠道的排版编辑器
- 面向运营、内容和设计协作的统一工作台
- 保留 Markdown 编辑效率，同时补齐主题样式、预览和导出体验

## 核心能力

- Markdown 编辑与即时预览
- 主题样式、标题层级与字体配置
- 图片上传、图床接入与内容导入
- 公众号内容排版场景下的复制与导出
- Mermaid、PlantUML、KaTeX、信息图等增强表达能力

## 当前界面说明

- 顶部品牌名统一为 `CheersAI-TS`
- 帮助菜单包含 `支持`、`版本说明`、`关于`
- `支持` 页面展示微信公众号二维码
- `版本说明` 页面概述当前产品能力与交付边界

## 本地开发

```bash
pnpm install
pnpm web dev
```

默认访问地址：`http://localhost:5173/CheersAI-TS/`

## 本地验证

```bash
pnpm web build
pnpm test
```

## Docker 部署

```bash
docker compose up --build -d
```

默认访问地址：`http://127.0.0.1:8090/CheersAI-TS/`

## 交付边界

- 当前版本以 CheersAI 品牌化交付为准
- 不改动核心 Markdown 编辑、预览、导入、导出业务逻辑
- 已移除原项目推广、赞赏等显性入口

## 开源来源说明

当前产品版本源于开源软件 [md.doocs.org](https://md.doocs.org)，并在此基础上完成 CheersAI 的品牌、界面、部署与交付改造。
