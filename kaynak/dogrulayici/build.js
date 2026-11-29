const fs=require('fs');
const d=JSON.parse(fs.readFileSync('/mnt/project-files/dogrulayici/resmi-alan-adlari.json','utf8'));
const t=fs.readFileSync(__dirname+'/template.html','utf8');
fs.writeFileSync('/mnt/project-files/dogrulayici/bu-site-resmi-mi.html', t.replace('__DATA__', JSON.stringify(d)));
