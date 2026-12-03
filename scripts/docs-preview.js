const shelljs = require('shelljs');
// Run the mock service CLI(global install) command to build the documentation site
shelljs.exec('mock-service-cli -b /sculp-js -D ./docs-site/.vitepress/dist');
