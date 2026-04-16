const fs = require('fs');
const path = require('path');

class ConfigGenerator {
  constructor(buildInfo) {
    this.buildInfo = buildInfo;
  }
  
  generate() {
    const config = {
      url_host: this.buildInfo.urlHost,
      url_path: this.buildInfo.urlPaths,
      specify_hash_list: this.buildInfo.hashFiles
    };
    
    const outputPath = path.join(this.buildInfo.outputDir, 'config.json');
    fs.writeFileSync(outputPath, JSON.stringify(config, null, 2));
    console.log(`Generated config.json at ${outputPath}`);
  }
}

module.exports = ConfigGenerator;