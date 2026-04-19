# Vue Plugin for CMCC Offline Package Build

## 项目简介

这是一个Vue CLI插件，用于生成CMCC（中国移动）离线包所需的配置文件和文件结构。

## 目录结构

```
├── vue-plugin-cmcc-build/     # Vue CLI 插件
│   ├── index.js               # 插件入口文件
│   ├── lib/                   # 工具库
│   │   ├── buildProcessor.js  # 构建处理器
│   │   └── configGenerator.js # 配置文件生成器
│   └── package.json           # 插件配置文件
├── vue-example/               # 示例项目
│   ├── src/                   # 源代码
│   ├── public/                # 公共资源
│   ├── dist/                  # 构建输出（已忽略）
│   ├── package.json           # 项目配置
│   └── vue.config.js          # Vue配置文件
├── 执行效果说明.md            # 执行效果说明文档
└── README.md                  # 项目说明文档
```

## 安装和使用

### 1. 安装插件

```bash
npm install vue-plugin-cmcc-build --save-dev
```

### 2. 配置插件

在 `vue.config.js` 中配置插件：

```javascript
module.exports = {
  pluginOptions: {
    'cmcc-build': {
      outputDir: 'dist',
      publicPath: '/cmcc-app',
      pages: {
        index: {
          entry: 'src/main.js',
          template: 'public/index.html',
          filename: 'index.html'
        }
      },
      multiLanguage: false,
      languages: ['zh-CN'],
      urlHost: ['h.app.coc.10086.cn'],
      hashFiles: [
        'js/app.js',
        'css/app.css'
      ]
    }
  }
};
```

### 3. 构建项目

```bash
npm run build
```

构建完成后，会在 `dist` 目录中生成 `config.json` 配置文件。

## 推送代码到GitHub

由于环境限制，无法自动推送代码到GitHub。请按照以下步骤手动推送：

1. **克隆仓库**（如果尚未克隆）：
   ```bash
   git clone https://github.com/zb-keen/vue-plugins.git
   cd vue-plugins
   ```

2. **复制文件**：
   - 将本项目的所有文件复制到克隆的仓库目录中

3. **添加和提交**：
   ```bash
   git add .
   git commit -m "Add Vue plugin for CMCC offline package build"
   ```

4. **推送代码**：
   ```bash
   git push origin master
   ```

## 功能特性

- ✅ 自动生成 `config.json` 配置文件
- ✅ 支持生成带哈希值的资源文件
- ✅ 支持多语言配置
- ✅ 与Vue CLI无缝集成
- ✅ 提供完整的构建流程

## 技术栈

- Node.js
- Vue CLI
- Webpack

## 构建输出

构建完成后，会生成以下文件：

- `dist/config.json`：离线包配置文件
- `dist/index.html`：HTML主文件
- `dist/css/`：CSS文件目录
- `dist/js/`：JS文件目录

## 注意事项

- 确保 `publicPath` 配置正确，否则资源引用会出错
- 根据实际项目需求调整 `hashFiles` 数组
- 在不同环境下可能需要调整 `urlHost` 配置
