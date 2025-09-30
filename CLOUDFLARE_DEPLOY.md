# Cloudflare Pages 部署指南

這個專案配置了 Cloudflare Pages 部署，使用 `@cloudflare/next-on-pages` 將 Next.js 應用轉換為在 Cloudflare Workers 上運行。

## 檔案結構

- `wrangler.toml` - Cloudflare Workers/Pages 配置檔案
- `vercel.json` - Vercel 建置配置（同時也被 @cloudflare/next-on-pages 使用）
- `next.config.ts` - Next.js 配置

## 可用的 npm 腳本

### 標準 Next.js 腳本
```bash
npm run dev        # 本地開發伺服器
npm run build      # 建置應用程式
npm run start      # 啟動生產伺服器
npm run lint       # 執行代碼檢查
```

### Cloudflare Pages 腳本
```bash
npm run pages:build   # 建置並轉換為 Cloudflare Pages 格式
npm run pages:deploy  # 部署到 Cloudflare Pages
npm run pages:dev     # 在本地運行 Cloudflare Pages 模擬環境
```

### Cloudflare 認證
```bash
npm run cf:login      # 登入 Cloudflare 帳戶
npm run cf:whoami     # 檢查當前登入狀態
```

## 部署步驟

### 1. 首次設置
```bash
# 登入 Cloudflare 帳戶
npm run cf:login

# 建置應用程式
npm run pages:build
```

### 2. 部署到 Cloudflare Pages
```bash
# 部署到生產環境
npm run pages:deploy

# 或者使用 wrangler CLI 直接部署
npx wrangler pages deploy .vercel/output/static --project-name=gbpc-web
```

### 3. 本地開發測試
```bash
# 在 Cloudflare Pages 環境中本地測試
npm run pages:dev
```

## 環境變數設定

在 Cloudflare Pages 中設定環境變數：

1. 登入 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 前往 Pages > your-project > Settings > Environment variables
3. 添加你需要的環境變數

或者使用 `wrangler.toml` 中的 `[vars]` 區段。

## 自動部署

### GitHub Actions (建議)
在你的 GitHub repository 中設置 GitHub Actions 來自動部署：

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run pages:build
      - uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: gbpc-web
          directory: .vercel/output/static
```

### 直接 Git 整合
Cloudflare Pages 也支援直接從 GitHub repository 自動部署：

1. 在 Cloudflare Dashboard 中建立新的 Pages 專案
2. 連接你的 GitHub repository
3. 設定建置命令：`npm run pages:build`
4. 設定輸出目錄：`.vercel/output/static`

## 效能優化

此配置包含以下優化：

- **Cache Headers**: 靜態資源設定長期快取
- **Security Headers**: 包含 HSTS、X-Frame-Options 等安全標頭
- **Node.js 相容性**: 啟用 Node.js API 支援
- **圖片優化**: Next.js 圖片優化配置

## 故障排除

### 建置錯誤
如果遇到建置錯誤，請檢查：
1. Node.js 版本是否相容（建議 18+）
2. 所有依賴是否正確安裝
3. `next.config.ts` 配置是否正確

### 路由問題
如果頁面路由不正常：
1. 檢查 `vercel.json` 中的 rewrites 和 redirects
2. 確認 Next.js 應用路由配置正確

### 環境變數問題
確保敏感資訊：
1. 不要在 `wrangler.toml` 中直接寫入敏感資料
2. 使用 Cloudflare Dashboard 或 GitHub Secrets 設定

## 更多資源

- [Cloudflare Pages 文件](https://developers.cloudflare.com/pages/)
- [@cloudflare/next-on-pages 文件](https://github.com/cloudflare/next-on-pages)
- [Next.js 文件](https://nextjs.org/docs)
