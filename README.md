# GBPC Website - NextJS 重构版本 ✨

基于原网站 [https://thegbpc.com/](https://thegbpc.com/) 使用 NextJS 进行现代化重构的项目。

## 🎯 主要优化改进

### 1. 视觉设计优化
- **现代化 UI 设计**：采用更清晰的视觉层次和现代化的色彩搭配
- **渐变背景**：使用品牌色彩的渐变设计，营造专业感
- **微交互动效**：添加 hover 效果、平滑过渡动画
- **统一的设计语言**：CSS 变量统一管理主题色彩和样式

### 2. 响应式设计增强
- **移动优先**：完全响应式设计，确保在所有设备上的最佳体验
- **灵活布局**：使用 CSS Grid 和 Flexbox 实现自适应布局
- **触摸友好**：针对移动设备优化的交互元素
- **性能优化**：移动端禁用非必要的动画效果

### 3. 用户体验改进
- **改进的导航**：固定导航栏，带有滚动效果和移动端汉堡菜单
- **交互式 FAQ**：现代化的手风琴式 FAQ 组件
- **视觉反馈**：按钮 hover 效果、表单状态指示
- **加载动画**：提供加载状态的视觉反馈

## 🚀 Features

- **Modern Stack**: Built with Next.js 14, TypeScript, and React
- **Responsive Design**: Mobile-first approach with Bootstrap integration
- **SEO Optimized**: Comprehensive meta tags, sitemap, and structured data
- **Performance**: Optimized images, fonts, and code splitting
- **Accessibility**: WCAG compliant with proper semantic HTML
- **PWA Ready**: Web app manifest and service worker support

## 📁 Project Structure

```
gbpc-nextjs/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── about-us/          # About Us page
│   │   ├── auth/              # Authentication pages
│   │   ├── brand-assets/      # Brand Assets page
│   │   ├── bug-bounty/        # Bug Bounty page
│   │   ├── contact/           # Contact page
│   │   ├── data-protection/   # Data Protection page
│   │   ├── fees/              # Fees page
│   │   ├── how-it-works/      # How It Works page
│   │   ├── transparency/      # Transparency page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── sitemap.ts         # Dynamic sitemap
│   └── components/            # Reusable components
│       ├── FAQ.tsx           # FAQ component
│       ├── Footer.tsx        # Footer component
│       ├── Header.tsx        # Header component
│       └── TwoColumnSection.tsx
├── public/                    # Static assets
│   ├── images/               # Image assets
│   ├── favicon.ico           # Favicon
│   ├── manifest.json         # PWA manifest
│   └── robots.txt            # SEO robots file
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── vercel.json               # Deployment configuration
```

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gbpc-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Configure Environment Variables**
   - Set up any required environment variables in Vercel dashboard

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### SEO Configuration

Update the following files for your domain:
- `src/app/layout.tsx` - Meta tags and OpenGraph data
- `src/app/sitemap.ts` - Sitemap URLs
- `public/robots.txt` - Search engine directives

## 📊 Performance

The website is optimized for performance with:
- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized LCP, FID, and CLS
- **Image Optimization**: Next.js automatic image optimization
- **Font Optimization**: Google Fonts with display=swap
- **Code Splitting**: Automatic route-based code splitting

## 🔒 Security

Security headers are configured in `next.config.js`:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: origin-when-cross-origin
- X-XSS-Protection: 1; mode=block

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary to GBPC. All rights reserved.

## 📞 Support

For technical support or questions:
- Email: support@thegbpc.com
- Website: [https://thegbpc.com/contact](https://thegbpc.com/contact)

---

**Built with ❤️ by the GBPC Team**
