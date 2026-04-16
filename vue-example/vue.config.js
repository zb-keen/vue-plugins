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
}