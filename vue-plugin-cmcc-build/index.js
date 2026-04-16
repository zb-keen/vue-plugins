const path = require('path');
const fs = require('fs');

module.exports = (api, options) => {
  const defaultOptions = {
    outputDir: 'dist',
    publicPath: '/',
    pages: {},
    multiLanguage: false,
    languages: ['zh-CN'],
    urlHost: ['localhost'],
    hashFiles: []
  };
  
  const pluginOptions = { ...defaultOptions, ...options };
  
  api.chainWebpack((config) => {
    config.output
      .path(path.resolve(api.service.context, pluginOptions.outputDir))
      .publicPath(pluginOptions.publicPath);
    
    if (pluginOptions.hashFiles.length > 0) {
      config.output
        .filename('[name].[contenthash].js')
        .chunkFilename('[name].[contenthash].js');
    }
    
    config.plugin('cmcc-config-generator').use(require('webpack').Plugin, [{
      apply: (compiler) => {
        compiler.hooks.done.tap('CMCCConfigGenerator', (stats) => {
          const outputDir = path.resolve(api.service.context, pluginOptions.outputDir);
          const config = {
            url_host: pluginOptions.urlHost,
            url_path: Object.keys(pluginOptions.pages).map(pageName => {
              return path.join(pluginOptions.publicPath, pluginOptions.pages[pageName].filename || `${pageName}.html`);
            }),
            specify_hash_list: pluginOptions.hashFiles.map(filePath => {
              return { path: path.join(pluginOptions.publicPath, filePath) };
            })
          };
          
          const configPath = path.join(outputDir, 'config.json');
          fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
          console.log(`Generated config.json at ${configPath}`);
        });
      }
    }]);
  });
};