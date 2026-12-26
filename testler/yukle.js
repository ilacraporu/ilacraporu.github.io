/* Kaynakları yap.py sırasıyla tek kapsamda yükler; tarayıcı gerekmez. */
const fs = require('fs'), path = require('path'), kok = path.join(__dirname, '../kaynak');
const sira = JSON.parse(fs.readFileSync(path.join(kok, 'sira.json'), 'utf8'));
module.exports = (adlar) => {
  const src = sira.motor.map(f => fs.readFileSync(path.join(kok, f), 'utf8')).join('\n');
  return new Function(src + `\nreturn{ayarla:v=>{S.v=v},${adlar.join(',')}}`)();
};
