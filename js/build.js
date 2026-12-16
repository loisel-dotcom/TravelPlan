const fs = require('node:fs');
const config = {};
for (const field of ['apiKey','authDomain','databaseURL','projectId','appId']) {
  const key = 'FIREBASE_' + field.replace(/([a-z])([A-Z])/g,'$1_$2').toUpperCase();
  config[field] = process.env[key]?.trim();
  if (!config[field]) throw Error('설정 누락 ' + key);
}
if (new URL(config.databaseURL).protocol !== 'https:') throw Error('HTTPS 주소 필요');
for (const file of ['index.html','html/trips.html','css/site.css','js/trips.js','assets/coast.svg','assets/lake.svg','assets/village.svg']) {
  fs.mkdirSync(require('node:path').dirname('dist/' + file), {recursive:true});
  fs.copyFileSync(file,'dist/' + file);
}
fs.writeFileSync('dist/js/firebase-config.js','export default '+JSON.stringify(config)+';\n');
