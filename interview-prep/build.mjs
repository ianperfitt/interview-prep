import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
for (const module of ['data','app']) {
  writeFileSync(`dist/${module}.js`,stripTypeScriptTypes(readFileSync(`src/${module}.ts`,'utf8')).replace(/[ \t]+$/gm,''));
}

const curriculum=JSON.parse(readFileSync('curriculum-progress.json','utf8'));
if(curriculum.schemaVersion!==1) throw Error('Unsupported curriculum schema');
writeFileSync('dist/curriculum-progress.json',JSON.stringify(curriculum,null,2)+'\n');
