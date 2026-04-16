const path = require('path');

class BuildProcessor {
  constructor(stats, options) {
    this.stats = stats;
    this.options = options;
    this.buildInfo = {
      outputDir: options.outputDir,
      urlHost: options.urlHost,
      urlPaths: [],
      hashFiles: []
    };
    
    this.process();
  }
  
  process() {
    const assets = this.stats.toJson().assetsByChunkName;
    
    for (const pageName in this.options.pages) {
      const page = this.options.pages[pageName];
      const pagePath = path.join(this.options.publicPath, pageName, `${pageName}.html`);
      this.buildInfo.urlPaths.push(pagePath);
    }
    
    this.options.hashFiles.forEach(filePath => {
      const fullPath = path.join(this.options.publicPath, filePath);
      this.buildInfo.hashFiles.push({ path: fullPath });
    });
  }
  
  getBuildInfo() {
    return this.buildInfo;
  }
}

module.exports = BuildProcessor;