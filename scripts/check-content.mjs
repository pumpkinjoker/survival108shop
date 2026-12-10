import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load as yaml } from 'js-yaml';

const root=process.cwd();
const postsDir=path.join(root,'src/content/posts');
const cms=yaml(fs.readFileSync(path.join(root,'.pages.yml'),'utf8'));
assert.equal(cms.media.input,'public/uploads');
assert.equal(cms.media.output,'/uploads');
const config=cms.content.find(c=>c.name==='posts');
const categories=config.fields.find(f=>f.name==='category').options.values.map(v=>v.value);
let count=0;
for(const file of fs.readdirSync(postsDir).filter(f=>f.endsWith('.md'))){
  const raw=fs.readFileSync(path.join(postsDir,file),'utf8');
  const front=raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(front,`${file}: frontmatter missing`);
  const data=yaml(front[1]);
  assert.equal(data.slug,file.slice(0,-3),`${file}: filename / slug mismatch`);
  assert.ok(categories.includes(data.category),`${file}: category not in CMS`);
  assert.ok(fs.existsSync(path.join(root,'public',data.cover)),`${file}: missing cover`);
  assert.ok(data.coverAlt?.length,`${file}: missing coverAlt`);
  if(!data.draft){
    const output=path.join(root,'dist/articles',data.slug,'index.html');
    assert.ok(fs.existsSync(output),`${file}: published route missing; run build first`);
    const html=fs.readFileSync(output,'utf8');
    assert.ok(html.includes(data.title),`${file}: title missing in output`);
    assert.ok(!html.includes('undefined'),`${file}: undefined output`);
    count++;
  }
}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
let links=0;
for(const file of walk(path.join(root,'dist')).filter(f=>f.endsWith('.html'))){
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[^" ]*)"/g)){
    const href=decodeURIComponent(match[1]);
    const local=path.join(root,'dist',href.endsWith('/')?`${href}index.html`:href);
    assert.ok(fs.existsSync(local),`${path.relative(root,file)}: broken local link ${href}`);
    links++;
  }
}
console.log(`Verified ${count} published articles, CMS field mapping, covers, and ${links} internal link/asset references.`);
