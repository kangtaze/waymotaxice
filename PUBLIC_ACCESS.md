# 网站部署与访问指南

## 开发环境访问

### 本地访问
1. 启动开发服务器:
   ```bash
   pnpm dev
   ```
2. 在浏览器中访问: `http://localhost:3000`

### 同一网络下其他设备访问
1. 确保您的设备与开发机连接在同一网络
2. 启动开发服务器:
   ```bash
   pnpm dev
   ```
3. 在终端输出中找到类似以下内容:
   ```
   Local:   http://localhost:3000/
   Network: http://192.168.1.100:3000/
   ```
4. 在其他设备浏览器中输入网络地址(如`http://192.168.1.100:3000`)

## 生产环境部署指南

### 构建生产版本
1. 首先构建项目:
   ```bash
   pnpm build
   ```
2. 构建产物将生成在`dist/static`目录下

## 部署方案

### 方案一：第三方托管平台（推荐）

#### Vercel部署
1. 安装Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. 在项目根目录运行:
   ```bash
   vercel
   ```
3. 按照提示完成部署配置
4. 部署成功后，Vercel会提供一个URL，您可以绑定自定义域名：
   a. 在Vercel控制台中，进入项目设置 -> Domains
   b. 添加域名：www.waymotaxi.net
   c. 按照提示在您的DNS提供商处添加CNAME记录，将www.waymotaxi.net指向cname.vercel-dns.com
   d. 等待DNS生效（通常需要几分钟到几小时）
   e. 启用SSL证书以支持HTTPS访问

#### Netlify部署
1. 访问[Netlify](https://www.netlify.com/)并注册账号
2. 点击"New site from Git"
3. 连接您的Git仓库
4. 构建命令设置为: `pnpm build`
5. 发布目录设置为: `dist/static`
6. 点击"Deploy site"完成部署
7. 绑定自定义域名www.waymotaxi.net：
   a. 在Netlify控制台中，进入项目设置 -> Domain management
   b. 点击"Add custom domain"，输入www.waymotaxi.net
   c. 按照提示在您的DNS提供商处添加DNS记录：
      - 类型：CNAME
      - 主机：www
      - 值：your-site-name.netlify.app（替换为您的Netlify子域名）
   d. 等待DNS生效后，点击"Verify DNS configuration"
   e. 启用"HTTPS"选项以自动获取SSL证书

### 方案二：自托管服务器部署

#### 准备工作
1. 确保服务器已安装Node.js 20.x LTS和Nginx
2. 将构建产物`dist/static`目录上传到服务器

#### Nginx配置
1. 创建Nginx配置文件:
   ```bash
   sudo nano /etc/nginx/sites-available/your-domain.com
   ```
2. 添加以下配置:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;
       
       root /path/to/your/project/dist/static;
       index index.html;
       
       # 支持SPA路由
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       # 设置缓存控制
       location ~* \.(js|css|png|jpg|jpeg|gif|ico)$ {
           expires 30d;
           add_header Cache-Control "public, max-age=2592000";
       }
   }
   ```
3. 启用站点配置:
   ```bash
   sudo ln -s /etc/nginx/sites-available/your-domain.com /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

#### 使用PM2部署（如需Node.js服务）
1. 创建简单的服务器文件`server.js`:
   ```javascript
   const express = require('express');
   const path = require('path');
   const app = express();
   
   app.use(express.static(path.join(__dirname, 'dist/static')));
   
   app.get('*', (req, res) => {
     res.sendFile(path.join(__dirname, 'dist/static/index.html'));
   });
   
   const PORT = process.env.PORT || 3000;
   app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
   });
   ```
2. 使用PM2启动服务:
   ```bash
   pm2 start server.js --name "your-app-name"
   pm2 startup
   pm2 save
   ```

### 方案三：其他平台部署

#### GitHub Pages部署
1. 安装部署工具:
   ```bash
   npm install -g gh-pages
   ```
2. 添加部署脚本到package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist/static -b gh-pages"
   }
   ```
3. 执行部署:
   ```bash
   pnpm build && pnpm deploy
   ```

## 环境变量配置

## 自定义域名设置补充说明

### DNS配置通用步骤
1. 登录您的域名注册商或DNS提供商后台
2. 找到DNS管理页面
3. 添加以下记录：
   - 类型：CNAME
   - 主机：www
   - 值：根据您使用的托管平台填写（Vercel或Netlify提供的目标域名）
4. 保存设置并等待DNS生效（通常需要10分钟到24小时）

### 域名验证与SSL证书
- 大多数托管平台（如Vercel、Netlify）会自动为您的域名配置SSL证书
- 证书配置完成后，确保网站通过HTTPS访问以避免安全警告
- 建议启用HTTP到HTTPS的自动重定向

## 部署后访问设置

1. 创建`.env.production`文件设置生产环境变量:
   ```
   VITE_API_URL=https://api.your-domain.com
   VITE_APP_NAME=Your App Name
   ```
2. 构建时这些变量会自动注入到项目中

## 部署后访问设置

1. 在浏览器中输入您的域名或服务器IP地址访问网站
2. 首次访问可能需要等待DNS生效（通常几分钟到几小时）

## 常见部署与访问问题排查

### 部署问题

#### 构建失败
- 检查Node.js版本是否符合要求(18.0.0+)
- 确保所有依赖已安装: `pnpm install`
- 清理缓存后重试: `pnpm cache clean && pnpm build`

#### 部署后页面空白
- 检查服务器是否正确配置了SPA路由 fallback
- 查看浏览器控制台网络请求是否有404资源
- 确认构建产物路径是否正确

### 访问问题

#### 端口访问问题
- 确保防火墙已开放相应端口(生产环境通常是80/443)
- 检查是否有其他应用占用了相同端口

#### 跨域访问设置
- 开发环境中Vite已配置代理解决跨域问题
- 生产环境需在服务器端配置CORS策略

#### 路由访问问题
- 对于单页应用，确保服务器配置了SPA路由 fallback
- Nginx用户参考上方Nginx配置中的`try_files`指令

#### 浏览器缓存问题
- 开发环境: 使用Ctrl+Shift+R强制刷新
- 生产环境: 配置适当的缓存控制头或使用版本化文件名

### SSL/HTTPS问题
- 使用Let's Encrypt获取免费SSL证书: `sudo certbot --nginx -d your-domain.com`
- 确保所有资源使用HTTPS加载，避免混合内容警告

### 性能优化
- 启用Gzip/Brotli压缩: 在Nginx配置中添加`gzip on;`
- 配置适当的缓存策略
- 考虑使用CDN加速静态资源