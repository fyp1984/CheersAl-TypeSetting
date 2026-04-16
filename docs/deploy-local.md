# Local Docker Deploy

## Build and Run

```bash
docker compose up --build -d
```

## Environment

- 默认端口：`8090`
- 默认运行模式：`production`
- 静态资源由 `nginx` 提供，根路径映射为 `/CheersAI-TS/`

## Access

- http://127.0.0.1:8090/CheersAI-TS/

## Verify

- 首页标题显示 `CheersAI-TS | 内容排版与发布工作台`
- 顶部 Logo 为 `CheersAI-Logo.png`
- 帮助菜单包含 `支持`、`版本说明`、`关于`
- About 弹窗不再显示原项目二维码、捐赠或外链
- `manifest.webmanifest` 与 `sw.js` 可以正常访问

## Quick Checks

```bash
curl -I http://127.0.0.1:8090/CheersAI-TS/
curl -I http://127.0.0.1:8090/CheersAI-TS/manifest.webmanifest
```
