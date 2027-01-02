import test from 'node:test';
import assert from 'node:assert/strict';
import {degreeCalendar,degreeTimeline,degreeGroups,groupReprints,gongshengKinds,gongshengStack} from '../assets/luli.js';
import {volumeCoverage,volumeRanges,bannerMembers,bannerURL,registrationParts,placeStem,citeBiography,openingPage,viewerURL} from '../assets/luli.js';
import {readFileSync} from 'node:fs';
import {degreeHistogram,degreePeople,reignBands,sourceGroups,bookLabel,zhouBranches,canonicalGeoKey,within,garrison} from '../assets/luli.js';
import {searchIndex,filterRows,selectPath,geoPath,comparePerson,yearCounts,registration,citation,byPerson,inSource,clanLookup} from '../assets/luli.js';

const corpus=JSON.parse(readFileSync(new URL('../data/qing-luli.json',import.meta.url)));
test('Jicheng openings preserve the two Qin counties and distinguish the Chen relatives',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const qin=row('jc-020-089'), uncle=row('jc-133-053'), pang=row('jc-146-093');
  for (const [r,kind,form] of [[qin,'原名','麗昌'],[qin,'一號','庚甫'],
      [uncle,'字','丙南'],[uncle,'一字','笠漁'],[pang,'字','縝庵']]){
    assert.ok(r.names.some(n=>n.kind===kind && n.form===form));
    assert.deepEqual(searchIndex([r],{includeKin:false})(form),[r]);
  }
  assert.deepEqual([qin.xian,uncle.xian,qin.birth_year],['金匱縣','無錫縣',1817]);
  assert.ok(qin.relations.some(k=>k.relation==='堂叔' && k.id===uncle.person_id));
  assert.ok(pang.relations.some(k=>k.name==='陳榮紹' && k.degrees.some(d=>d.degree==='進士' && d.year===1853)));
  assert.ok(!pang.relations.some(k=>k.name==='陳榮詔' && k.degrees.some(d=>d.year===1853)));
  const zuo=['jc-318-027','jc-405-395','gx1880n-003-483'].map(row);
  assert.equal(new Set(zuo.map(r=>r.person_id)).size,1);
  assert.deepEqual(zuo.map(r=>r.birth_year),[1847,1847,1853]);
});
test('genealogy readings preserve the dated qualification even with a title containing 疑',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  for (const [id,name,relation,degree,year] of [
    ['jc-015-107','王延鎬','父','副榜',1816],
    ['jc-003-035','謝鼎鎮','叔祖','舉人',1657],
    ['jc-369-257','湯輅','父','歲貢',1800],
    ['jc-416-231','湯輅','父','歲貢',1800],
    ['jc-417-327','湯輅','祖','歲貢',1800]
  ]) assert.ok(row(id).relations.some(k=>k.name===name && k.relation===relation &&
    k.degrees.some(d=>d.year===year && d.degree===degree)),id);
  assert.ok(row('jc-003-073').degrees.some(d=>d.year===1714 && d.degree==='副貢'));
  const xie=row('jc-003-035').relations.find(k=>k.name==='謝之炅');
  assert.deepEqual([xie.relation,xie.short_place,xie.degrees[0].year],['兄','永寧',1711]);
});
test('both Zhang brothers can be found by each maternal uncle on their shared page',()=>{
  const pair=['jc-071-343','jc-071-343-2'].map(id=>corpus.find(r=>r.id===id));
  assert.notEqual(pair[0].person_id,pair[1].person_id);
  const lookup=searchIndex(pair);
  for (const name of ['王其恆','王其慎']){
    assert.deepEqual(new Set(lookup(name)),new Set(pair));
    for(const r of pair){
      const kin=r.relations.filter(k=>k.name===name && k.relation==='母王氏之胞兄');
      assert.equal(kin.length,1);
      assert.deepEqual(kin[0].degrees.map(d=>d.year),name==='王其慎'?[1851,1859]:[1851]);
    }
  }
});
test('the 1822 cousin is a genuine mention, not an alias of the 1835 subject',()=>{
  const subject=corpus.filter(r=>r.person_id==='llp-11314');
  assert.ok(subject.some(r=>r.name==='呂佶孫'&&r.relations?.some(k=>k.relation==='堂兄弟'&&
    k.name==='呂佑孫'&&k.degrees.some(d=>d.year===1822))));
  assert.deepEqual(searchIndex(subject)('呂佑孫'),subject);
  assert.deepEqual(searchIndex(subject,{includeKin:false})('呂佑孫'),[]);
});
test('degree mentions preserve kin names, different registration counties and cross-witness links',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const lu=row('jc-058-033');
  assert.equal(lu.xian,'山陰縣');
  const father=lu.relations.find(r=>r.relation==='本生父' && r.name==='陸寶樞');
  assert.equal(father.id,row('dc1844-003-026').person_id);
  assert.equal(father.short_place,'仁和');
  assert.ok(father.degrees.some(d=>d.degree==='舉人' && d.year===1844));
  const zhu=row('jc-041-353').relations.find(r=>r.name==='朱乃恭');
  assert.equal(zhu.id,row('tz1868h-003-137').person_id);
  assert.equal(zhu.relation,'從堂兄');
  const wu=row('jc-008-165').relations.find(r=>r.name==='吳應寬');
  assert.equal(wu.id,row('jc-015-079').person_id);
  assert.ok(wu.degrees.some(d=>d.degree==='舉人' && d.year===1825));
});
test('the 1876 register separates adjacent owners and connects independently identified kin',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const owner=row('gx1876h-001-052');
  assert.equal(owner.label,'〔武昌〕阮佩蘭');
  assert.notEqual(owner.person_id,row('gx1876h-001-050').person_id);
  for(const [id,relation,year,degree] of [
    ['xf1859c-001-115','族兄',1859,'進士'],
    ['mj1861-003-032-4','族姪',1861,'拔貢']
  ]){
    assert.ok(owner.relations.some(r=>r.id===row(id).person_id && r.relation===relation &&
      r.degrees.some(d=>d.year===year && d.degree===degree)));
  }
  const lu=row('gx1876h-003-089');
  assert.equal(lu.label,'〔太倉〕陸寶忠');
  assert.equal(lu.person_id,row('jc-039-333').person_id);
  assert.equal(lu.same_as,'jc-039-333');
  for(const r of [lu,owner]) for(const field of ['volume','printed_first','printed_last']) assert.ok(!(field in r));
});
test('reviewed names and native places agree across their printed witnesses',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  for(const [jc,jz,name,pid] of [['jc-078-001','jz-019-297','趙鑾揚','llp-11014'],
                               ['jc-094-339','jz-023-475','徐堉','llp-11264'],
                               ['jc-110-237','jz-029-085','倪文焌','llp-11512'],
                               ['jc-354-117','jz-046-139','查乘漢','llp-15886']]){
    assert.equal(row(jz).same_as,jc);
    for(const id of [jc,jz]){
      assert.deepEqual([row(id).name,row(id).person_id],[name,pid]);
      assert.ok(!row(id).pending_review);
    }
  }
  assert.notEqual(row('jc-094-339').person_id,row('gx1877u-003-379').person_id);
  for(const id of ['jc-118-001','jz-030-561']){
    assert.deepEqual([row(id).name,row(id).person_id],['談長康','llp-11636']);
    assert.ok(!row(id).pending_review);
  }
  assert.equal(row('hxb1789-001-042-4').label,'〔宛平〕李烜');
  assert.notEqual(row('hxb1789-001-042-4').person_id,row('hxb1789-001-040-4').person_id);
  assert.equal(row('tgjn-003-051').label,'〔宛平〕葉祖咸');
  assert.equal(row('xf1856-001-031').label,'〔宛平〕翁延緒');
  assert.equal(row('dw1835-001-044-2').label,'〔宛平〕周法鏞');
  const ma=row('dw1835-001-044-3');
  assert.equal(ma.label,'〔宛平〕馬鏄');
  for(const name of ['馬鏄','馬鑄']) assert.deepEqual(searchIndex([ma])(name),[ma]);
  assert.equal(row('dc1844-002-032-2').label,'〔宛平〕劉輅');
  const qu=row('dc1844-002-040-6');
  assert.deepEqual([qu.label,qu.surname],['〔宛平〕瞿世榮','瞿']);
  assert.equal(row('jq1816-001-051-3').label,'〔宛平〕章誥');
  assert.equal(row('jz-094-485').label,'〔天津〕華學涑');
  assert.equal(row('jz-098-129').label,'〔天津〕華俊篪');
  assert.equal(row('jz-094-017').label,'〔天津〕趙毓煊');
  assert.equal(row('jz-097-353').label,'〔天津〕王廷棻');
  assert.notEqual(row('jz-097-353').person_id,row('hxb1789-004-076-3').person_id);
  assert.equal(row('jz-098-275').label,'〔天津〕石作棫');
  for(const id of ['jc-087-077','jz-021-575'])assert.equal(row(id).label,'〔定州〕王延綸');
  assert.equal(row('jz-021-575').same_as,'jc-087-077');
  assert.equal(row('jz-097-041').label,'〔欒城〕許式槤');
  assert.equal(row('mj1861-001-046-2').label,'〔定州〕楊植隰');
  assert.equal(row('bq1881-001-180').label,'〔定州〕張兆鏞');
  const huangShouYan=['jc-084-131','jc-281-027','jz-021-109'].map(row);
  for(const r of huangShouYan)assert.deepEqual([r.person_id,r.label],['llp-11108','〔山陰〕黃壽兖']);
  assert.equal(huangShouYan[2].same_as,huangShouYan[0].id);
  assert.equal(groupReprints(huangShouYan).length,2);
  const findHuang=searchIndex(huangShouYan);
  for(const name of ['黃壽兖','黃壽兗'])assert.deepEqual(findHuang(name),huangShouYan);
  const renCheng=['jc-268-383','jz-085-175','gx1880n-002-015'].map(row);
  for(const r of renCheng)assert.deepEqual([r.person_id,r.label],['llp-14484','〔會稽〕任塍']);
  assert.equal(renCheng[1].same_as,renCheng[0].id);
  assert.deepEqual(groupReprints(renCheng).map(r=>r.session_year).sort(),[1879,1880]);
  const heMao=['jc-271-157','jz-085-517'].map(row);
  for(const r of heMao)assert.deepEqual([r.person_id,r.label],['llp-14537','〔山陰〕何楙']);
  assert.equal(heMao[1].same_as,heMao[0].id);
  for(const [jc,jz,pid,label] of [
    ['jc-276-159','jz-086-517','llp-14617','〔山陰〕朱賡亮'],
    ['jc-277-117','jz-086-585','llp-14631','〔會稽〕沈元豫'],
    ['jc-085-337','jz-021-327','llp-11126','〔會稽〕章廷黻'],
    ['jc-278-109','jz-087-097','llp-14651','〔山陰〕單春泩'],
    ['jc-285-361','jz-088-447','llp-14780','〔山陰〕何壽章'],
    ['jc-288-231','jz-089-255','llp-14827','〔山陰〕金冶良'],
    ['jc-363-193','jz-047-513','llp-16044','〔會稽〕王崧年'],
    ['jc-393-325','jz-056-005','llp-16574','〔山陰〕杜寶𩆩'],
  ]){
    const pair=[row(jc),row(jz)];
    for(const r of pair)assert.deepEqual([r.person_id,r.label],[pid,label]);
    assert.equal(pair[1].same_as,jc);
    assert.deepEqual(searchIndex(pair)(pair[0].name),pair);
  }
  const zhangTingFu=['jc-277-219','jc-085-337','jz-021-327'].map(row);
  assert.equal(zhangTingFu[0].person_id,zhangTingFu[1].person_id);
  assert.equal(zhangTingFu[0].label,'〔會稽〕章廷黻');
  assert.deepEqual(groupReprints(zhangTingFu).map(r=>[r.session_year,r.birth_year]).sort(),[[1888,1850],[1898,1857]]);
  assert.equal(row('hxb1789-003-071').label,'〔渭南〕王松年');
  assert.equal(row('tgjn-002-062').label,'〔山陰〕沈賡揚');
  const shen=row('jz-098-475');
  assert.equal(shen.label,'〔天津〕沈士鑅');
  assert.equal(shen.same_as,'gx1880n-004-137');
  assert.equal(shen.person_id,row(shen.same_as).person_id);
  for(const [name,source,copies] of [
    ['曹寯瀛','jc-052-431',['jz-012-595','gx1883h-003-067']],
    ['嚴修','gx1883h-004-327',['jz-098-491']]
  ]){
    const records=corpus.filter(r=>r.name===name&&r.xian==='天津縣');
    assert.equal(records.length,1+copies.length);
    assert.equal(new Set(records.map(r=>r.person_id)).size,1);
    assert.equal(groupReprints(records).length,1);
    for(const id of copies)assert.equal(row(id).same_as,source);
  }
  const liPeng=row('jz-097-287');
  assert.equal(liPeng.label,'〔天津〕李鵬池');
  assert.deepEqual(searchIndex([liPeng])('李鳳池'),[liPeng]);
  const xin=row('dc1844-002-050');
  assert.deepEqual([xin.name,xin.preferred_name],['辛榞','辛家彥']);
  assert.equal(xin.person_id,row('jz-097-323').person_id);
  const xinRecords=[xin,row('jz-097-323')];
  const xinProfile=comparePerson(xinRecords,registration).info;
  assert.equal(xinProfile.title,'〔天津〕辛家彥');
  assert.deepEqual(xinProfile.names,[{kind:'原名',form:'榞'}]);
  const findXin=searchIndex(xinRecords);
  for(const query of ['辛家彥','辛榞','原名榞'])assert.deepEqual(findXin(query),xinRecords);
  assert.deepEqual(findXin('改名榞'),[]);
  for(const id of ['jc-174-001','jz-040-453','jn1885-001-097']){
    const r=row(id);
    assert.equal(r.name,'詹鼐');
    assert.equal(r.person_id,row('jc-174-001').person_id);
    assert.deepEqual([r.sheng,r.fu,r.zhou,r.ji],['江蘇','揚州府','高郵州','衛籍']);
    assert.doesNotMatch(JSON.stringify(r),/詹鼎|詹爾|丹陽/);
  }
  for(const id of ['jc-329-029','jz-001-015'])assert.deepEqual([row(id).name,row(id).ji],['劉唐劭','民籍']);
  const sun=row('jz-093-097');
  assert.deepEqual([sun.sheng,sun.fu,sun.xian],['山東','登州府','萊陽縣']);
  assert.equal(sun.xian,row('dg1822-001-035').xian);
  const li=row('jz-093-083');
  assert.deepEqual([li.label,li.sheng,li.zhou],['〔遵化〕李登螭','直隸','遵化州']);
  for(const id of ['dg1822-001-028','dg1822nlc-001-030']){
    assert.equal(li.person_id,row(id).person_id);
    assert.equal(li.zhou,row(id).zhou);
  }
  assert.doesNotMatch(JSON.stringify(li),/江蘇|廩膳生/);
  for(const id of ['jz-093-087','dg1822-001-030','dg1822nlc-001-032']){
    const lu=row(id);
    assert.equal(lu.person_id,row('jz-093-087').person_id);
    assert.deepEqual([lu.label,lu.sheng,lu.fu,lu.zhou],['〔德州〕呂崇修','山東','濟南府','德州']);
  }
  assert.doesNotMatch(JSON.stringify(row('jz-093-087')),/濟寧|廩膳生/);
  const cai=row('dg1822-001-031');
  for(const id of ['jz-093-089','dg1822nlc-001-033']){
    const copy=row(id);
    assert.equal(copy.person_id,cai.person_id);
    assert.equal(copy.same_as,cai.id);
    assert.deepEqual([copy.label,copy.sheng,copy.fu,copy.xian],['〔海康〕蔡寵','廣東','雷州府','海康縣']);
  }
  assert.deepEqual([cai.birth_year,cai.rank_text,cai.exam_ranks.find(r=>r.stage==='會試').position],[1775,'行一',52]);
  const zhang=row('dg1822-001-036');
  for(const id of ['jz-093-099','dg1822nlc-001-038']){
    const copy=row(id);
    assert.equal(copy.person_id,zhang.person_id);
    assert.equal(copy.same_as,zhang.id);
    assert.deepEqual([copy.label,copy.sheng,copy.fu,copy.xian],['〔永寧〕張際庚','河南','河南府','永寧縣']);
  }
  assert.deepEqual([zhang.birth_year,zhang.rank_text,zhang.exam_ranks.find(r=>r.stage==='會試').position],[1777,'行三',195]);
  const huang=row('dg1822-001-038');
  for(const id of ['jz-093-103','dg1822nlc-001-040']){
    const copy=row(id);
    assert.equal(copy.person_id,huang.person_id);
    assert.equal(copy.same_as,huang.id);
    assert.deepEqual([copy.label,copy.sheng,copy.fu,copy.xian],['〔都昌〕黃有華','江西','南康府','都昌縣']);
  }
  assert.deepEqual([huang.birth_year,huang.rank_text,huang.exam_ranks.find(r=>r.stage==='會試').position],[1777,'行二',49]);
  const daxing=row('dg1822-001-044');
  for(const id of ['jz-093-115','dg1822nlc-001-048']){
    const copy=row(id);
    assert.equal(copy.person_id,daxing.person_id);
    assert.equal(copy.same_as,daxing.id);
    assert.deepEqual([copy.label,copy.sheng,copy.fu,copy.xian],['〔大興〕陳廷杰','直隸','順天府','大興縣']);
  }
  const minxian=row('dw1835-001-186');
  assert.equal(minxian.name,daxing.name);
  assert.equal(minxian.xian,'閩縣');
  assert.notEqual(minxian.person_id,daxing.person_id);
  const changli=row('dg1822-001-054');
  for(const id of ['jz-093-135','dg1822nlc-001-056']){
    const copy=row(id);
    assert.equal(copy.person_id,changli.person_id);
    assert.equal(copy.same_as,changli.id);
    assert.deepEqual([copy.label,copy.sheng,copy.fu,copy.xian],['〔昌黎〕王煦','直隸','永平府','昌黎縣']);
  }
  const danyang=row('jc-410-191');
  assert.equal(danyang.name,changli.name);
  assert.notEqual(danyang.person_id,changli.person_id);
  assert.equal(row('jz-060-145').person_id,danyang.person_id);
  for(const r of [danyang,row('jz-060-145')])assert.equal(r.xian,'丹陽縣');
});
const titleOnly=new Set('dg1835c xf1859c tz1865h tz1868h tz1871h gx1876h gx1877u gx1883h gx1886u gx1895h dg1835h dg1844h gx1889h gx1890h bq1881 gx1880n'.split(' '));
const sharedLeaf=r=>r.id.split('-').slice(0,3).join('-');
test('downloaded registers cite only the book, preserving the proof id',()=>{
  for(const id of titleOnly){
    const subset=corpus.filter(r=>r.book_id===id);
    assert.ok(subset.length,id);
    assert.equal(volumeCoverage(subset)[0].people,byPerson(subset).size);
    for(const r of subset){
      assert.ok(!['volume','printed_first','printed_last','book_volumes','volume_reviewed','supplement_pages'].some(k=>k in r));
      assert.equal(citeBiography(r,()=>assert.fail('artificial page reference')),'');
      assert.doesNotMatch(JSON.stringify(r),/第[一二三四五六七八九十0-9]+冊影像\d+/u);
      assert.ok(r.banner||registration(r),r.id);
    }
  }
});
test('1889 register distinguishes shared pages, a fragment and later palace examinations',()=>{
  const rows=inSource(corpus,'gx1889h');
  assert.equal(byPerson(rows).size,258);
  assert.equal(new Set(rows.map(sharedLeaf)).size,257);
  assert.deepEqual(rows.filter(r=>sharedLeaf(r)==='gx1889h-002-243').map(r=>r.name),['高樹','高枏']);
  assert.ok(rows.every(r=>r.session_year===1889&&r.exam_type==='會試'&&(r.sheng||r.banner)));
  const z=rows.find(r=>r.id==='gx1889h-002-218');
  assert.equal(garrison(rows.find(r=>r.name==='葆平')),'西安');
  assert.equal(z.name,'鄭籛');
  assert.equal(z.printed_last,undefined);
  assert.ok(z.exam_ranks.some(t=>t.stage==='會試'&&t.position===143));
  for(const [name,year] of [['董康',1890],['袁用賓',1891],['王雲清',1892],['招翰昭',1894]]){
    const r=rows.find(r=>r.name===name);
    assert.ok(r.palace_absence);
    assert.ok(r.degrees.some(d=>d.degree==='進士'&&d.year===year));
  }
  for(const [name,xian] of [['喻兆蕃','萍鄉縣'],['錢駿祥','嘉興縣'],['鄭籛','閩縣']]){
    const p=corpus.filter(r=>r.person_id===rows.find(t=>t.name===name).person_id);
    assert.ok(p.length>=3&&p.every(r=>r.xian===xian));
  }
});
test('1844 metropolitan register has its own locators and links to prior provincial witnesses',()=>{
  const rows=inSource(corpus,'dg1844h');
  assert.equal(rows.length,222);
  assert.equal(byPerson(rows).size,217);
  assert.ok(rows.every(r=>r.session_year===1844&&r.exam_type==='會試'&&(r.sheng||r.banner)));
  assert.equal(rows.find(r=>r.name==='魏源').person_id,corpus.find(r=>r.id==='jc-094-289').person_id);
  const z=rows.find(r=>r.name==='趙元模');
  assert.ok(z && !('volume' in z));
  assert.equal(rows.find(r=>r.name==='蔡廷蘭').ting,'澎湖廳');
  assert.match(corpus.find(r=>r.id==='jc-066-071').palace_absence,/八旗奉直宦浙同鄉錄.*壽椿本人欄/);
});
test('Harvard 1835 and the Zhejiang directory keep shared openings, multiple places and service dates distinct',()=>{
  const exam=inSource(corpus,'dg1835h'), officials=inSource(corpus,'bq1881');
  assert.equal(exam.length,256);
  const qi=exam.find(r=>r.name==='戚維禮');
  assert.equal(qi.supplement_pages,undefined);
  assert.equal(citeBiography(qi,(_,d)=>d.first),'');
  assert.equal(exam.find(r=>r.name==='英淳').printed_last,undefined);
  assert.equal(exam.find(r=>r.name==='張緒').supplement_pages,undefined);
  assert.equal(byPerson(exam).size,254);
  assert.equal(new Set(exam.map(sharedLeaf)).size,255);
  assert.ok(exam.every(r=>r.session_year===1835&&r.exam_type==='會試'));
  assert.equal(officials.length,156);
  assert.equal(inSource(officials,'tongguan').length,156);
  assert.ok([...exam,...officials].every(r=>r.banner||r.sheng));
  const at=n=>officials.find(r=>r.id==='bq1881-001-'+n);
  assert.equal(at(150).name,'尹溎');
  assert.equal(at(332).xian,'大興縣');
  assert.equal(at(332).places[0].district,'長洲縣');
  assert.equal(at(336).places[0].role,'寄籍');
  assert.equal(at(268).person_id,corpus.find(r=>r.id==='jc-066-071').person_id);
  assert.deepEqual(at(268).degrees.map(d=>d.year).sort(),[1885,1892]);
  assert.equal(garrison(at(160)),'杭州');
  assert.equal(garrison(at(288)),'廣州');
});
test('Harvard metropolitan register and dated family evidence stay separate from review notes',()=>{
  const people=byPerson(corpus);
  const gx=corpus.filter(r=>r.book_id==='gx1890h');
  assert.equal(new Set(gx.map(r=>r.person_id)).size,233);
  assert.equal(new Set(gx.map(sharedLeaf)).size,232);
  assert.deepEqual(gx.filter(r=>sharedLeaf(r)==='gx1890h-001-318').map(r=>r.name),['陳寶瑨','陳寶璐']);
  for(const r of gx){
    assert.ok(r.banner||registration(r));
    assert.equal(r.session_year,1890);
    assert.ok(r.exam_ranks.some(t=>t.stage==='會試'&&t.position&&!t.witness_volume&&!t.page));
  }
  for(const [n,y] of [['李華芬',1892],['林檉藩',1894]]){
    const r=gx.find(r=>r.name===n);
    assert.ok(r.degrees.some(d=>d.degree==='進士'&&d.year===y));
    assert.ok(r.palace_absence);
  }
  const withKin=corpus.filter(r=>r.relations);
  assert.ok(withKin.some(r=>r.relations.length>3));
  assert.equal(withKin.length,new Set(withKin.map(r=>r.person_id)).size);
  for(const row of withKin)for(const k of row.relations){
    assert.ok(Object.keys(k).every(key=>['name','relation','degrees','id','short_place','posthumous'].includes(key)));
    if(k.short_place)assert.doesNotMatch(k.short_place,/旗|佐領|管領|□|待核/);
    assert.ok(k.name&&k.relation&&k.degrees.length&&!/[□？?]|待核/.test(k.name+k.relation));
    if(k.id)assert.ok(people.has(k.id)&&k.id!==row.person_id);
    for(const d of k.degrees){
      assert.deepEqual(Object.keys(d).sort(),['degree','year']);
      assert.ok(Number.isInteger(d.year)&&d.degree);
    }
  }
});
test('Gongsheng joins the five filters, deduplicates people, and stacks only selected kinds',()=>{
  const a={person_id:'a',degrees:[{degree:'拔貢',year:1849},{degree:'副貢',year:1846}]};
  const b={person_id:'b',degrees:[{degree:'優貢',year:1849},{degree:'恩貢',year:1849}]};
  const c={person_id:'c',degrees:[{degree:'歲貢',year:null}]};
  const chart=degreeHistogram([a,a,b,c,{person_id:'other'}]);
  assert.deepEqual([...degreePeople(chart,0,['貢生'])].sort(),['a','b','c']);
  assert.deepEqual([...degreePeople(chart,1846,['貢生'])],['a']);
  const group=chart.years.get(1849);
  assert.deepEqual(gongshengStack(group),{total:2,segments:[{kind:'拔貢',count:1},{kind:'優貢',count:1}]});
  assert.deepEqual(gongshengStack(group,['恩貢']),{total:1,segments:[{kind:'恩貢',count:1}]});
  assert.equal(gongshengStack(group,[]).total,0);
  assert.deepEqual(degreeTimeline([a]).map(d=>d.degree),['副貢','拔貢']);
  const all=degreeHistogram(corpus);
  assert.deepEqual(degreePeople(all,0,['貢生']),degreePeople(all,0,gongshengKinds));
  for(const [year,group] of all.years){
    const stack=gongshengStack(group);
    assert.equal(stack.total,degreePeople(all,year,['貢生']).size);
    assert.equal(stack.segments.reduce((n,s)=>n+s.count,0),stack.total);
  }
});
test('only a documented absence excludes a presumed pass at a metropolitan session',()=>{
  const pending={book_id:'jc',person_id:'x',exam_type:'會試',session_year:1844};
  const absent={...pending,palace_absence:'甲辰會試乙巳補殿試'};
  const palace={person_id:'x',degrees:[{degree:'進士',year:1845}]};
  assert.equal(degreeHistogram([pending]).totals.進士,1);
  assert.equal(degreeHistogram([pending]).totals.未殿試,0);
  assert.equal(degreeTimeline([pending])[0].exam,'進士（殿試待核）');
  assert.equal(degreeHistogram([pending,palace]).totals.未殿試,0);
  assert.equal(degreeHistogram([absent,pending]).totals.進士,0);
  const chart=degreeHistogram([absent,absent,palace]);
  assert.equal(chart.years.get(1844).進士.size,0);
  assert.equal(chart.years.get(1844).未殿試.size,1);
  assert.equal(chart.years.get(1845).進士.size,1);
  assert.equal(degreePeople(chart,0,['進士','未殿試']).size,1);
  const people=byPerson(corpus);
  assert.equal(degreeHistogram(inSource(corpus,'jc'),people).others.size,0);
  const person=id=>people.get(corpus.find(r=>r.id===id).person_id);
  assert.deepEqual(degreeTimeline(person('jc-013-259')).slice(-2).map(d=>[d.year,d.degree]),[[1844,'未殿試'],[1845,'進士']]);
  assert.deepEqual(degreeTimeline(person('jc-066-071')).slice(-2).map(d=>[d.year,d.degree]),[[1889,'未殿試'],[1892,'進士']]);
  assert.deepEqual(degreeTimeline(person('jc-088-139')).slice(-2).map(d=>[d.year,d.degree]),[[1898,'未殿試'],[1903,'進士']]);
  assert.equal(corpus.find(r=>r.id==='jz-022-187').name,'吳黼藻');
  const shan=person('cd1802-001-048');
  assert.ok(shan.some(r=>r.palace_absence?.includes('未殿試卒')));
  assert.deepEqual(degreeTimeline(shan).filter(d=>d.year===1802).map(d=>d.degree),['未殿試']);
  for(const id of ['jc-083-095','jc-084-001'])assert.equal(degreeTimeline(person(id)).at(-1).year,1898);
  for(const [id,n,a,b] of [['jc-053-241','高祚昌',1882,1883],['jc-081-083','王照',1891,1894]]){
    const rows=person(id);
    assert.ok(rows.every(r=>r.name===n));
    assert.equal(groupReprints(rows).length,n==='高祚昌'?2:1);
    assert.deepEqual(degreeTimeline(rows).map(d=>d.year),[a,b]);
  }
  const military=degreeTimeline(person('jc-092-001')).at(-1);
  assert.equal(military.degree,'武進士');
  assert.equal(military.rank,'殿試一甲第1名');
});
test('corrected Jicheng headings retain both editions and distinct examinations',()=>{
  const lookup=searchIndex(corpus.filter(r=>!titleOnly.has(r.book_id)),{includeKin:false});
  for(const name of '嚴辰 胥瑞瑢 唐啟蔭 潘自彊 劉溎年 王榮琯 蔣啟勛 李瓘輝 曹秉濬 黃紹薪 文澂 李銘霍 夏子鐊 張建勲 黃中瓚 歐陽烜 施錫衞 慕榮榦 張文璿 歐陽銜 羅德綍 胡喬年 沈鎔經 何粹然 陸廷黻 張礽杰 石成峯 屈傳珩 春溥 李士瓚 孫浤澤 俞冠羣 孫贊清 傅譽蓀 嚴家讓 江澍畇 何式璜 沈恩棨 夏銜'.split(' ')){
    const hits=lookup(name==='春溥'?'春溥 盛京':name);
    assert.equal(new Set(hits.map(r=>r.person_id)).size,1,name);
    assert.ok(hits.every(r=>r.name===name),name);
    assert.equal(groupReprints(hits).length,['潘自彊','黃紹薪','陸廷黻','張礽杰','李士瓚','沈恩棨','嚴家讓'].includes(name)?2:1,name);
    assert.deepEqual(new Set(hits.map(r=>r.book_id)),new Set(['胡喬年','屈傳珩','孫浤澤','嚴家讓'].includes(name)?['jc']:['jc','jz']),name);
  }
  for(const misread of '殷辰 晉瑞璋 胥瑞璐 唐啓隆 潘自強 潘自疆 劉桂年 劉湘年 王榮琦 王榮瑄 李璿輝 李璀輝 曹秉濟 黃紹新 文徵 李銘震 夏子錫 黃中璜 歐陽炬 歐陽垣 施錫衢 慕榮幹 張文瑢 歐陽衍 羅德緯 胡喬午 沈銘經 何梓然 陸廷徽 張乃杰 張初杰 石成章 屈傳衡 春濤 李士璜 李士璋 孫浩澤 孫寶清 傅霽藻 傅舉索 殷家讓 江澍昀 何式瑛 沈恩榮 沈恩棠 夏衡'.split(' ')) assert.equal(lookup(misread).length,0,misread);
  assert.equal(lookup('蔣啟勛 天門').length,2);
  for(const spelling of ['施錫衞','施錫衛','施锡卫']){
    assert.deepEqual(lookup(spelling).map(r=>r.id),['jc-028-223','jz-005-305']);
  }
  assert.equal(lookup('蔣啟勛 大興').length,0);
  assert.deepEqual(lookup('石成峰').map(r=>r.name),['石成峯','石成峯']);
  assert.equal(lookup('俞冠群')[0].name,'俞冠羣');
  for(const [name,place] of [['孫贊清','江蘇 通州'],['傅譽蓀','湖北 崇陽'],['嚴家讓','含山'],['江澍畇','旌德']]){
    assert.equal(lookup(name+' '+place,name==='江澍畇'?'原籍':'all').length,2,name);
  }
  assert.deepEqual(degreeTimeline(lookup('陸廷黻')).map(x=>[x.degree,x.year]),[['副貢',1864],['舉人',1867],['進士',1871]]);
  for(const spelling of ['陳啟泰','陳啓泰']){
    const rows=lookup(spelling);
    assert.deepEqual(new Set(rows.map(r=>r.person_id)),new Set(['llp-10212','llp-83348']));
    assert.ok(rows.every(r=>r.name==='陳啟泰'));
    assert.deepEqual(lookup(spelling+' 長沙').map(r=>r.id),['jc-029-001','jz-005-381']);
    assert.deepEqual(lookup(spelling+' 婺川').map(r=>r.id),['hxb1789-004-077-3']);
  }
  assert.equal(lookup('文澂').filter(r=>r.label==='〔費莫〕文澂'&&r.command?.officer==='吉順').length,2);
});
test('Anqing corrections keep orthographic variants and exclude misreadings',()=>{
  const lookup=searchIndex(corpus);
  for(const [spelling,name] of [['徐飚','徐飈'],['陳衍庻','陳衍庶'],['吳崇矩','吳崇榘']]){
    const hits=lookup(spelling);
    assert.deepEqual(hits.map(r=>r.id),lookup(name).map(r=>r.id));
    assert.equal(new Set(hits.map(r=>r.person_id)).size,1);
    assert.ok(hits.every(r=>r.name===name));
  }
  for(const wrong of ['張望','張笙','陳衍庚','徐聰','徐颺','楊洽鑒'])
    assert.ok(!lookup(wrong).some(r=>['llp-12306','llp-12499','llp-12774','llp-12800'].includes(r.person_id)));
  assert.deepEqual(degreeTimeline(lookup('楊洛鑒')).map(e=>[e.degree,e.year]),[['副貢',1882],['舉人',1888]]);
  assert.equal(lookup('王璠 衛籍').length,2);
  assert.equal(lookup('吳望曾 寧國府 涇縣').length,2);
  assert.equal(lookup('吳望曾 懷寧').length,0);
});
test('a degree match restores all witnesses and keeps palace and metropolitan years distinct',()=>{
  const people=byPerson(corpus),calendar=degreeCalendar(corpus);
  const lu=corpus.find(r=>r.name==='盧炳濤'&&r.book_id==='cd1802');
  assert.equal(degreeGroups([lu],people,false)[0][1].length,1);
  const rows=degreeGroups([lu],people,true)[0][1];
  assert.equal(rows.length,6);
  assert.equal(rows.find(r=>r.id==='jq1802-001-025').same_as,lu.id);
  assert.equal(groupReprints(rows).length,4);
  const events=degreeTimeline(rows,calendar);
  assert.deepEqual(events.map(e=>e.year),[1801,1801,1802]);
  assert.equal(events[1].exam,'浙江鄉試舉人');
  assert.equal(events[1].title,'嘉慶六年(1801)辛酉科');
  assert.equal(events[2].title,'嘉慶七年(1802)壬戌科');
  assert.deepEqual(events[2].more,['會試第117名','殿試二甲第62名','朝考第51名']);
  const shen=degreeTimeline(people.get(corpus.find(r=>r.name==='沈我皆').person_id),calendar).at(-1);
  assert.equal(shen.year,1826);
  assert.deepEqual(shen.more,['1822年會試第94名','殿試二甲第67名']);
  assert.equal(shen.assignments[0].assignment.wording,'欽點即用知縣');
  assert.equal(degreeTimeline(people.get('llp-10893'),calendar).at(-1).year,1892);
});
test('kin and cross-register identities preserve source names and dated qualifications',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  assert.equal(row('dc1844-003-070-5').person_id,row('jc-015-409').person_id);
  assert.equal(row('dc1844-003-070-5').name,'鄒子律');
  assert.equal(row('jc-015-409').name,'鄒溥霖');
  assert.equal(row('gx1880n-003-483').person_id,row('jc-318-027').person_id);
  assert.equal(row('gx1880n-003-483').assignment.wording,'欽點翰林院庶吉士');
  const brother=row('jc-135-361').relations.find(k=>k.name==='潘遵祁');
  assert.equal(brother.relation,'胞兄');
  assert.equal(brother.id,row('jc-099-045').person_id);
  assert.deepEqual(row('dc1844-002-016-5').relations.find(k=>k.name==='張淳').degrees,[{year:1771,degree:'武舉人'}]);
  for(const [id,term,name,degree,year] of [
    ['dc1844-003-066-3','父','蔣夢樓','舉人',1840],
    ['dc1844-003-068-6','子','姚暹','進士',1863],
    ['dc1844-003-069-2','曾祖','張應圻','舉人',1747],
    ['dc1844-003-069-2','父','張祈亮','舉人',1801],
  ]){
    const record=row(id);
    const relative=record.relations.find(k=>k.name===name && k.relation===term);
    assert.deepEqual(relative.degrees,[{year,degree}]);
    assert.deepEqual(searchIndex([record])(name),[record]);
  }
});
test('register assignments quote only sourced wording, after the three exam stages',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const yuan=row('kx1682-001-070-2');
  assert.equal(yuan.name,'袁拱');
  assert.deepEqual(yuan.assignment,{wording:'欽授翰林院庶吉士',locator:'影像70（本人欄）'});
  assert.equal(yuan.exam_ranks.find(r=>r.stage==='殿試').label,'殿試三甲第39名');
  assert.equal(row('gx1876h-001-018').assignment.wording,'欽點戶部即補郎中');
  assert.equal(row('gx1880n-001-060').assignment.wording,'欽點即用知縣籤分貴州');
  assert.equal(row('gx1889h-003-467').assignment.wording,'欽點翰林院庶吉士');
  assert.deepEqual(row('jz-097-323').assignment,{wording:'欽點翰林院庶吉士',locator:'頁336（履歷末）'});
  assert.deepEqual(row('jc-007-127').assignment,{wording:'欽點刑部主事',locator:'頁136（履歷末）'});
  for(const r of corpus.filter(r=>r.assignment)){
    assert.deepEqual(Object.keys(r.assignment).sort(),['locator','wording']);
    assert.match(r.assignment.wording,/^[\p{Script=Han}]+$/u);
    if(r.book_id==='jc'||r.book_id==='jz'){
      const exam=r.exam_ranks.find(x=>x.stage==='朝考'&&!x.supplement)??r.exam_ranks.find(x=>x.stage==='殿試'&&!x.supplement)
        ??r.exam_ranks.find(x=>x.stage==='會試'&&/^殿試[一二三]甲/.test(x.note))
        ??r.exam_ranks.find(x=>x.stage==='會試'&&!x.supplement&&x.witness_volume===r.volume&&x.year
          &&/^欽[點授]/.test(r.assignment.wording)
          &&r.exam_ranks.some(y=>y.stage==='殿試'&&y.supplement&&y.year===x.year));
      assert.ok(exam,r.id);
      assert.ok(exam.page>=r.printed_first&&exam.page<=r.printed_last);
      assert.equal(r.assignment.locator,'頁'+exam.page+'（履歷末）');
      continue;
    }
    if(['dg1835c','bq1881'].includes(r.book_id)){
      assert.equal(r.assignment.locator,'本人欄');
      assert.ok(!('printed_first' in r || 'printed_last' in r || 'volume' in r));
      continue;
    }
    if(['dg1835h','dg1844h','xf1859c','tz1865h','tz1868h','tz1871h','gx1876h','gx1877u','gx1880n','gx1886u','gx1889h'].includes(r.book_id)){
      assert.equal(r.assignment.locator,'末頁');
      assert.ok(!('printed_first' in r || 'printed_last' in r || 'volume' in r));
      continue;
    }
    assert.ok(['kx1682','xf1856','cd1802','jq1819','dg1822','dw1835'].includes(r.book_id),r.id);
    assert.equal(r.assignment.locator,r.book_id==='xf1856'?'影像'+r.printed_last+'（末頁）':'影像'+r.printed_first+'（本人欄）');
  }
  assert.equal(corpus.find(r=>r.id==='xf1859c-003-079').assignment.wording,'欽點翰林院庶吉士');
  assert.equal(corpus.find(r=>r.id==='tz1865h-002-083').assignment.wording,'欽點即用知縣籤分湖北');
  const ling=row('tz1868h-004-341');
  assert.equal(ling.person_id,row('jc-249-117').person_id);
  assert.equal(ling.assignment.wording,'欽點主事吏部文選司兼驗封司行走');
  assert.deepEqual(ling.exam_ranks.map(r=>[r.stage,r.position]),[['會試',97],['殿試',80],['朝考',75]]);
  assert.equal(row('jc-031-097').exam_ranks.find(r=>r.stage==='鄉試').position,104);
  assert.equal(row('jc-015-079').person_id,row('jc-235-153').person_id);
  assert.equal(corpus.find(r=>r.id==='tz1871h-003-415').assignment.wording,'欽點主事');
  assert.equal(corpus.find(r=>r.id==='dg1835c-002-004').assignment.wording,'翰林院庶吉士授編修');
  const zhang=corpus.find(r=>r.id==='bq1881-001-142');
  assert.equal(zhang.assignment.wording,'欽點翰林院庶吉士');
  assert.deepEqual(zhang.degrees.map(d=>[d.degree,d.year]),[['舉人',1889],['進士',1894]]);
  assert.equal(corpus.find(r=>r.id==='dg1835h-003-129').assignment.wording,'欽點翰林院庶吉士');
  assert.equal(corpus.find(r=>r.id==='dg1844h-003-121').assignment.wording,'欽點翰林院庶吉士');
  assert.equal(corpus.find(r=>r.id==='dg1844h-003-181').assignment.wording,'欽點翰林院編修');
  assert.equal(corpus.find(r=>r.id==='cd1802-001-038-2').assignment.wording,'改補蒲州府學教授');
  const li=corpus.find(r=>r.id==='jc-025-107');
  const luo=corpus.find(r=>r.id==='jc-030-235');
  assert.equal(luo.assignment.wording,'欽點內閣中書');
  assert.equal(luo.exam_ranks[0].note,'殿試三甲、朝考入選');
  assert.ok(luo.degrees.some(d=>d.degree==='進士'&&d.year===1868));
  assert.equal(li.assignment.wording,'欽點即用知縣');
  assert.ok(!li.exam_ranks.some(x=>x.stage==='朝考'));
  const liu=corpus.find(r=>r.id==='xf1856-002-069');
  const he=corpus.filter(r=>r.name==='何聲灝');
  assert.equal(new Set(he.map(r=>r.person_id)).size,1);
  assert.equal(groupReprints(he).length,4);
  assert.equal(he.filter(r=>r.book_id==='gx1890h').length,1);
  assert.deepEqual(degreeTimeline(he).map(e=>e.year),[1885,1890]);
  assert.equal(he.find(r=>r.hanlin).assignment.wording,'欽點翰林院庶吉士');
  const zhao=corpus.find(r=>r.id==='jc-066-305');
  assert.equal(zhao.name,'趙繼泰');
  assert.equal(zhao.assignment.wording,'欽點主事籤分刑部');
  assert.deepEqual(degreeTimeline([zhao]).at(-1).more,['會試第267名','殿試二甲第102名','朝考一等第51名']);
  assert.equal(liu.printed_last,70);
  assert.equal(liu.assignment.wording,'欽點翰林院庶吉士');
  assert.deepEqual(degreeTimeline([liu]).at(-1).more,['會試第85名','殿試二甲第61名','朝考一等第14名']);
  assert.equal(corpus.find(r=>r.id==='xf1856-002-077').assignment,undefined);
  assert.ok(filterRows(corpus,{},'欽點主事籤分戶部').hits.some(r=>r.name==='毛繡虎'));
  assert.equal(corpus.find(r=>r.id==='xf1856-003-083').assignment.wording,'欽點翰林院修撰');
  assert.equal(corpus.find(r=>r.id==='xf1856-004-062').assignment.wording,'欽授翰林院編修');
  assert.equal(degreeHistogram([{...liu,degrees:[]}]).totals.進士,1);
});
test('the two editions agree on the distinct surnames of 朱福基 and 宋培之',()=>{
  const rows=corpus.filter(r=>['llp-10158','llp-11284'].includes(r.person_id));
  for(const name of ['朱福基','宋培之']){
    const result=filterRows(rows,{surname:name[0]});
    assert.deepEqual(result.hits.map(r=>r.name),name==='朱福基'?[name,name,name]:[name,name]);
    assert.deepEqual(Object.fromEntries(result.options.surname),{宋:1,朱:1});
  }
});
test('a teaching post on the same opening is not a second school',()=>{
  const chen=corpus.find(r=>r.id==='jz-091-012');
  assert.deepEqual(chen.schools,[{kind:'學籍',names:['錢塘縣學'],wording:'浙江錢塘縣學廩生'}]);
  assert.equal(filterRows([chen],{schoolRegister:'衢州府學'}).hits.length,0);
  assert.equal(filterRows([chen],{schoolRegister:'錢塘縣學'}).hits.length,1);
  assert.equal(filterRows([chen],{school:'錢塘縣學'}).hits.length,0);
});
test('opening schools distinguish attendance from registration, taking exams and teaching',()=>{
  const sample=corpus.filter(r=>['jc-090-461','jz-023-001','jc-267-305','jc-277-167','jc-279-177','jz-087-215',
    'jc-279-201','jc-330-099','jz-098-525','jc-399-195','jz-057-127'].includes(r.id));
  const all=filterRows(sample,{});
  assert.equal(all.studied,6);
  assert.equal(all.registered,5);
  const counts=new Map(all.options.school);
  assert.equal(counts.get('紫陽書院'),4);
  assert.equal(counts.get('詁經精舍'),2);
  assert.equal(counts.get('嶽麓書院'),1);
  assert.equal(counts.get('城南書院'),1);
  assert.equal(counts.has('浙江高等學堂'),false);
  assert.equal(new Map(all.options.schoolRegister).get('金華府學'),2);
  assert.deepEqual(new Set(filterRows(sample,{school:'詁經精舍'}).hits.map(x=>x.name)),new Set(['陸懋勳','王爲榦']));
  const both=filterRows(sample,{school:['詁經精舍','紫陽書院'],schoolRegister:['金華府學']});
  assert.deepEqual(both.hits.map(r=>r.id),['jc-267-305','jc-399-195','jz-057-127']);
  assert.equal(new Map(both.options.school).get('詁經精舍'),0);
  assert.equal(filterRows(sample,{school:'紫陽書院',year:['1888']}).hits.length,0);
  assert.deepEqual(filterRows(sample,{school:'紫陽書院',surname:'陸'}).hits.map(r=>r.id),['jc-279-201']);
  assert.equal(byPerson(filterRows(sample,{school:['嶽麓書院','城南書院']}).hits).size,1);
  assert.deepEqual(new Set(searchIndex(sample)('诂经精舍').map(r=>r.name)),new Set(['陸懋勳','王爲榦']));
});
test('brothers sharing a printed column have separate IDs and the same physical citation',()=>{
  const first={id:'test-004-057-3',volume:4,printed_first:57,printed_last:57,locator_kind:'scan',scan_part:'column'};
  const brother={...first,id:'test-004-057-5',scan_column:3};
  const number=(_,v)=>v.n;
  assert.equal(citeBiography(first,number),3);
  assert.equal(citeBiography(brother,number),3);
});
test('the 1850 audience and the 1861 register retain distinct sessions and individual degree evidence',()=>{
  const bg=inSource(corpus,'bg1850'),mj=inSource(corpus,'mj1861');
  assert.equal(byPerson(bg).size,186);
  assert.ok(bg.every(r=>r.session_year===1850&&r.exam_type==='朝考'));
  assert.equal(degreeHistogram(bg).years.get(1849).拔貢.size,186);
  assert.equal(byPerson(mj).size,878);
  assert.ok(mj.every(r=>r.session_year===1861&&r.exam_type==='拔貢'));
  assert.equal(degreeHistogram(mj).years.get(1861).拔貢.size,878);
  const cohort=degreeHistogram(mj,byPerson(corpus)).years.get(1861);
  assert.equal(cohort.拔貢.size,878);
  const yu=searchIndex(mj)('于觀霖');
  assert.deepEqual(yu.map(r=>r.name),['于瑞霖']);
  assert.deepEqual(degreeTimeline(yu).map(d=>[d.degree,d.year]),[['拔貢',1861],['舉人',1864],['進士',1877]]);
  assert.equal(cohort.優貢.size,0);
  for(const name of ['嚴其琛','姜利仁','李鐵林','榮慶'])
    assert.ok(cohort.拔貢.has(mj.find(r=>r.name===name).person_id));
  assert.equal(mj.find(r=>r.name==='榮慶').person_id,corpus.find(r=>r.id==='jc-381-199').person_id);
  const wei=corpus.filter(r=>r.person_id==='llp-10190');
  assert.deepEqual([...new Set(wei.map(r=>r.name))],['韋業祥']);
  assert.deepEqual(degreeTimeline(wei).map(d=>[d.degree,d.year]),[['拔貢',1861],['舉人',1864],['進士',1865]]);
  assert.equal(degreeHistogram(wei).totals.翰林,1);
  assert.equal(degreeHistogram(mj).totals.優貢,0);
  for(const [x,y,column] of [['林品桂','林品南',4],['葉大湜','葉大烠',1],['黨吉新','黨銘新',3]]){
    const [a,b]=[x,y].map(name=>mj.find(r=>r.name===name));
    assert.notEqual(a.person_id,b.person_id);
    assert.equal(a.volume,b.volume);
    assert.equal(a.printed_first,b.printed_first);
    for(const r of [a,b])assert.equal(citeBiography(r,(_,v)=>v.n),column);
  }
  const zhang=['jc-215-269','jz-075-213','mj1861-004-006-2'].map(id=>corpus.find(r=>r.id===id));
  assert.equal(byPerson(zhang).size,1);
  assert.ok(zhang.every(r=>r.name==='張金銘'&&r.zhou==='膠州'));
  assert.equal(corpus.find(r=>r.id==='jz-046-131').name,'張延緒');
});
test('the histogram counts each person once per degree across witnesses and skips undated or conflicting results',()=>{
  const r={person_id:'one',exam_type:'會試',session_year:1814};
  const a={...r,degrees:[{degree:'進士',year:1817},{degree:'舉人',year:1810}]};
  const b={person_id:'two',degrees:[{degree:'舉人',year:1817}]};
  const pending={...r,person_id:'three'};
  const chart=degreeHistogram([r,b,pending],byPerson([r,a,a,b,pending]));
  assert.deepEqual([...chart.years.keys()],[1810,1817]);
  assert.deepEqual(Object.keys(chart.years.get(1817)),['進士','翰林','未殿試','舉人','拔貢','優貢','副貢','歲貢','恩貢','武進士','武舉人']);
  assert.deepEqual(chart.totals,{進士:1,翰林:0,舉人:2,拔貢:0,優貢:0,副貢:0,歲貢:0,恩貢:0,武進士:0,武舉人:0,未殿試:0});
  assert.equal(chart.dated,2);
  assert.equal(degreeHistogram([a,{...r,degrees:[{degree:'進士',year:1814}]}]).totals.進士,0);
  const people=byPerson(corpus);
  const zhang=degreeHistogram(corpus.filter(r=>r.id==='jz-009-069'),people);
  assert.deepEqual([...zhang.years.keys()],[1810,1817]);
  assert.equal(searchIndex(corpus)('張悙訓 1817進士')[0].id,'jc-005-299');
  const late=corpus.filter(r=>r.book_id==='dg1822'&&r.name==='沈我皆');
  assert.equal(degreeHistogram(late,people).years.get(1826).進士.size,1);
});
test('Hanlin is a sourced subset of each Jinshi cohort, including Shujishi and direct appointments',()=>{
  const chart=degreeHistogram(corpus);
  const hanlin=degreePeople(chart,0,['翰林']);
  assert.equal(hanlin.size,chart.totals.翰林);
  assert.ok(hanlin.size>600);
  assert.equal(degreePeople(chart,0,['進士','翰林']).size,chart.totals.進士);
  for(const year of chart.years.values())for(const id of year.翰林)assert.ok(year.進士.has(id));
  for(const row of corpus.filter(r=>r.hanlin)){
    assert.deepEqual(Object.keys(row.hanlin).sort(),['basis','route']);
    assert.ok(['一甲直授','庶吉士'].includes(row.hanlin.route));
    assert.match(row.hanlin.basis,/^《.+》.+/u);
    assert.ok(row.degrees.some(d=>d.degree==='進士'));
  }
  const person=corpus.filter(r=>r.person_id==='llp-10275');
  const copy=person.find(r=>r.id==='jz-006-205');
  assert.equal(degreeHistogram([copy],byPerson(person)).years.get(1868).翰林.size,1);
  assert.equal(searchIndex(person)('張人駿 庶吉士').length,person.length);
  assert.equal(degreePeople(chart,1892,['翰林']).has('llp-10893'),true);
  assert.equal(corpus.find(r=>r.id==='jc-008-329').hanlin.route,'一甲直授');
  const a={person_id:'one',hanlin:{route:'庶吉士'},degrees:[{degree:'進士',year:1817}]};
  assert.equal(degreeHistogram([a,a]).totals.翰林,1);
  assert.equal(degreeHistogram([a,{...a,degrees:[{degree:'進士',year:1820}]}]).totals.翰林,0);
});
test('degree filters accept any checked degree, deduplicate people, and scope the degree to its own year',()=>{
  const a={person_id:'a',degrees:[{degree:'舉人',year:1810},{degree:'進士',year:1817}]};
  const chart=degreeHistogram([a,a,
    {person_id:'b',degrees:[{degree:'舉人',year:1817}]},
    {person_id:'c',degrees:[{degree:'拔貢',year:1817}]},
    {person_id:'d',degrees:[{degree:'優貢',year:1810}]},
    {person_id:'e'}
  ]);
  const ids=(year,...kinds)=>[...degreePeople(chart,year,kinds)].sort();
  assert.deepEqual(ids(0,'進士','舉人'),['a','b']);
  assert.deepEqual(ids(1817,'舉人'),['b']);
  assert.deepEqual(ids(1817,'進士','舉人'),['a','b']);
  assert.deepEqual(ids(0,'拔貢','優貢'),['c','d']);
  assert.deepEqual(ids(1810,'進士','拔貢'),[]);
  assert.deepEqual(ids(1810),['a','d']);
  assert.deepEqual(ids(0,'其他'),['e']);
  assert.deepEqual(ids(0,'其他','進士'),['a','e']);
  assert.deepEqual(ids(1817,'其他','進士'),['a']);
  assert.deepEqual(ids(1817,'其他'),[]);
});
test('confirmed undated qualifications filter by person without borrowing a register year',()=>{
  const a={person_id:'A',session_year:1735,degrees:[{degree:'拔貢',year:null,basis:'寅卯'}]};
  const b={person_id:'B',degrees:[{degree:'武舉人',year:1861}]};
  const chart=degreeHistogram([a,a,b]);
  assert.equal(chart.dated,1);
  assert.equal(chart.others.size,0);
  assert.equal(chart.totals.拔貢,1);
  assert.equal(chart.totals.舉人,0);
  assert.deepEqual([...degreePeople(chart,0,['拔貢'])],['A']);
  assert.equal(degreePeople(chart,1735,['拔貢']).size,0);
  assert.equal(degreeTimeline([a])[0].title,'科年未詳');
  const c={person_id:'A',degrees:[{degree:'拔貢',year:1734}]};
  assert.equal(degreeHistogram([a,c]).totals.拔貢,1);
  assert.deepEqual(degreeTimeline([a,c]).map(e=>e.year),[1734]);
});
test('officials with dated degrees in other sources are excluded from Others',()=>{
  const officials=inSource(corpus,'tongguan').filter(r=>r.book_id!=='bq1881');
  const chart=degreeHistogram(officials,byPerson(corpus));
  const dated=degreePeople(chart,0,[]);
  const others=degreePeople(chart,0,['其他']);
  assert.ok(others.size && dated.size);
  assert.equal(others.size+dated.size,byPerson(officials).size);
  for(const id of others)assert.ok(!dated.has(id));
  for(const year of chart.years.keys())assert.equal(degreePeople(chart,year,['其他']).size,0);
});
test('register titles use the session of the book, independent of individual degree dates',()=>{
  const groups=sourceGroups([...corpus].reverse());
  const labels=new Map(groups.flatMap(g=>g.books.map(b=>[b.id,b.label])));
  for(const r of corpus){
    const label=bookLabel(r);
    assert.equal(label,labels.get(r.book_id));
    if(r.book_id==='bq1881'){
      assert.equal(label,'1881（序） 《八旗奉直宦浙同鄉錄》');
      assert.equal(r.session_year,undefined);
    }else if(r.book_id==='tgjn'){
      assert.equal(label,'1867–1868（據任職推定） 《江南江寧同官錄》');
      assert.equal(r.session_year,undefined);
    }else if(r.locator_kind==='scan'){
      const years=r.book_id==='yz1735'?'1734–1735':r.book_id.match(/\d{4}/)[0];
      assert.equal(label,years+' 《'+r.book+'》'+(r.book_id==='dg1835h'?'（哈佛大學藏本）':''));
    }else assert.equal(label,'《'+r.book+'》');
  }
  const earlier=corpus.find(r=>r.book_id==='cd1802'&&r.session_year===1799);
  assert.match(bookLabel(earlier),/^1802 《重訂/);
  assert.equal(sourceGroups([earlier])[0].books[0].year,1802);
  assert.match(labels.get('bg1850'),/^1850 .*朝考/);
});
test('register groups preserve separate book and person counts',()=>{
  const groups=sourceGroups(corpus);
  assert.deepEqual(groups.slice(0,4).map(g=>g.id),['','huishi','xiangshi','other']);
  const example={book_id:'tgjn',book:'江南江寧同官錄',locator_kind:'scan',person_id:'test'};
  assert.deepEqual(inSource([example],'tongguan'),[example]);
  assert.equal(inSource([example],'other').length,0);
  assert.equal(degreeHistogram([example]).years.size,0);
  for(const {id,books,people} of groups.slice(1)){
    const matches=inSource(corpus,id);
    assert.deepEqual(new Set(books.map(b=>b.id)),new Set(matches.map(r=>r.book_id)));
    assert.equal(people.size,byPerson(matches).size);
    assert.ok(matches.every(r=>r.locator_kind==='scan'));
  }
  assert.ok(inSource(corpus,'huishi').every(r=>r.exam_type==='會試'));
  assert.ok(inSource(corpus,'xiangshi').every(r=>r.exam_type==='鄉試'));
  const row={person_id:'A',degrees:[{degree:'拔貢',year:1789},{degree:'優貢',year:1788}]};
  const chart=degreeHistogram([row,row]);
  assert.equal(chart.dated,1);
  assert.deepEqual(chart.totals,{進士:0,翰林:0,舉人:0,拔貢:1,優貢:1,副貢:0,歲貢:0,恩貢:0,武進士:0,武舉人:0,未殿試:0});
});
test('the 1856 register separates the exam session from later and disputed degrees',()=>{
  const source=inSource(corpus,'xf1856');
  assert.ok(inSource(corpus,'huishi').some(r=>r.book_id==='xf1856'));
  assert.equal(byPerson(source).size,193);
  const kong=corpus.filter(r=>r.person_id==='llp-20015');
  assert.equal(kong.length,3);
  assert.ok(kong.every(r=>r.name==='孔憲瑴'));
  assert.equal(searchIndex(kong)('孔憲穀','all').length,0);
  assert.equal(kong.find(r=>r.book_id==='xf1856').xian,'曲阜縣');
  assert.equal(degreeHistogram(kong).years.get(1856).進士.size,1);
  assert.deepEqual([...new Set(source.map(r=>r.volume))],[1,2,3,4]);
  const names=new Map(source.map(r=>[r.name,r]));
  for(const name of ['孫樹','武士選','劉自立']){
    const r=names.get(name);
    assert.equal(r.session_year,1856);
    assert.equal(r.degrees.find(d=>d.degree==='進士').year,1859);
  }
  assert.ok(names.get('萬培因').pending_review);
  assert.ok(!names.get('萬培因').degrees?.some(d=>d.degree==='進士'));
  assert.equal(names.get('鍾孟鴻').sheng,'廣東');
  assert.equal(names.get('王日烜').person_id,corpus.find(r=>r.id==='jc-020-061').person_id);
  assert.equal(searchIndex(source)('王日垣').length,0);
});
test('appointment and tribute registers count people and preserve selection categories',()=>{
  const teaching=inSource(corpus,'hjx1820'),gz=inSource(corpus,'gz1849'),gd=inSource(corpus,'gd1897');
  assert.deepEqual([teaching,gz,gd].map(arr=>byPerson(arr).size),[85,76,105]);
  assert.equal(teaching.filter(r=>r.name==='劉懋榮').length,1);
  assert.equal(gz.filter(r=>r.exam_type==='備拔').length,3);
  assert.equal(degreeHistogram(gz).totals.優貢,2);
  assert.equal(degreeHistogram(gz).totals.拔貢,73);
  assert.equal(degreeHistogram(gd).totals.拔貢,105);
  assert.equal(gd.find(r=>r.name==='謝朝欽').person_id,corpus.find(r=>r.id==='jc-408-035').person_id);
});
test('places and degree evidence are attached to the correct witnesses',()=>{
  const index=new Map(corpus.map(r=>[r.id,r]));
  const missing=corpus.filter(r=>!r.banner&&!registration(r));
  assert.deepEqual(missing.map(r=>r.id).sort(),['hjx1820-001-073','hxb1789-001-028-2','hxb1789-001-030-3','hxb1789-001-052-2']);
  for(const r of missing) {
    assert.ok(r.pending_review);
    if(r.id==='hjx1820-001-073') assert.equal(r.name,'胡元煐');
    else assert.equal(r.exam_district,'直隸');
  }
  assert.equal(index.get('jz-095-589').banner,'鑲紅旗滿洲');
  assert.equal(index.get('jz-091-128').fu,'銅仁府');
  assert.equal(index.get('jz-091-128').xian,undefined);
  for(const id of ['jc-094-385','jz-023-487'])assert.equal(registration(index.get(id)),'直隸河間府景州民籍');
  for(const id of ['jc-134-031','jz-032-003'])assert.equal(registration(index.get(id)),'安徽寧國府涇縣民籍');
  assert.equal(registration(index.get('jz-032-075')),'江蘇松江府婁縣民籍');
  const wang=['jc-129-307','jz-030-477'].map(id=>index.get(id));
  assert.ok(wang.every(r=>r.xian==='金壇縣'));
  assert.equal(byPerson(filterRows(wang,{scope:'寄籍'},'河間縣').hits).size,1);
  for(const [a,b] of [['jc-110-311','jc-326-353'],['jc-226-049-2','jc-225-377']]){
    assert.notEqual(index.get(a).person_id,index.get(b).person_id);
  }
  const seen=new Map();
  for(const r of corpus) for(const d of r.degrees||[]){
    assert.deepEqual(Object.keys(d).sort(),d.palace?['basis','degree','palace','year']:['basis','degree','year']);
    if(d.palace){
      assert.ok(['進士','武進士'].includes(d.degree));
      assert.match(d.palace,/^殿試[一二三]甲第[1-9]\d*名$/u);
    }
    assert.ok(['舉人','進士','拔貢','優貢','歲貢','副貢','恩貢','武進士','武舉人'].includes(d.degree)&&
      (d.year===null||Number.isInteger(d.year))&&d.basis);
    if(d.year===null||d.degree==='副貢')continue;
    const key=r.person_id+d.degree;
    if(seen.has(key)) assert.equal(d.year,seen.get(key));
    seen.set(key,d.year);
  }
  for(const [id,session,year] of [['jc-004-305',1801,1802],['jc-005-299',1814,1817],['jc-011-167',1840,1841],
    ['jc-012-419',1844,1845],['jc-013-259',1844,1845],['jc-014-353',1847,1850]]){
    const r=index.get(id);
    assert.equal(r.session_year,session);
    assert.equal(r.degrees.find(d=>d.degree==='進士').year,year);
    assert.equal(r.exam_ranks.find(d=>d.stage==='殿試').year,year);
  }
  assert.deepEqual(index.get('jc-358-293').degrees.map(d=>d.degree),['副貢']);
  assert.deepEqual(index.get('jz-091-363').degrees.map(d=>[d.degree,d.year]),[['舉人',1738],['進士',1739]]);
  assert.deepEqual(index.get('jz-092-237').degrees.map(d=>d.degree),['副貢']);
  const twice=degreeHistogram([index.get('jc-014-209')]);
  assert.equal(twice.totals.副貢,1);
  for(const year of [1832,1834])assert.equal(twice.years.get(year).副貢.size,1);
  const fu=['jc-075-441','jc-121-051','jc-090-223'].map(id=>index.get(id));
  assert.equal(byPerson(fu).size,3);
  assert.deepEqual(fu.map(r=>[r.name,r.degrees.find(d=>d.degree==='進士').year]),
    [['傅增淯',1892],['傅增湘',1898],['傅增濬',1904]]);
  assert.notEqual(index.get('jc-043-351').person_id,index.get('jc-220-221').person_id);
  for(const r of corpus){
    assert.ok(!r.zhou?.endsWith('州州'));
    const j=seen.get(r.person_id+'進士'),x=seen.get(r.person_id+'舉人');
    if(j&&x)assert.ok(j>=x,r.name);
    if(r.id==='dg1835c-002-072'){
      // The later register records a deferred court examination after the palace rank.
      assert.equal(r.person_id,index.get('jc-008-273').person_id);
      assert.equal(r.session_year,1835);
      assert.match(r.assignment.wording,/乙未科補應朝考/);
      assert.equal(j,1832);
      assert.deepEqual(r.exam_ranks.filter(x=>['會試','殿試'].includes(x.stage))
        .map(x=>[x.stage,x.year,x.position]),[['會試',1832,61],['殿試',1832,90]]);
    }else if(j&&r.exam_type==='會試'&&r.session_year)assert.ok(j>=r.session_year,r.name);
  }
});
test('Huibian indexes surviving openings and keeps each printed witness separate',()=>{
  const group=inSource(corpus,'jz'),lookup=searchIndex(group);
  assert.equal(new Set(group.map(r=>r.volume)).size,100);
  assert.equal(new Set(group.map(r=>openingPage(r))).size,8016);
  assert.equal(group.length,8084);
  assert.ok(group.every(r=>r.book_volumes===100&&!r.volume_reviewed));
  assert.equal(lookup('張曰銜 仁和')[0].id,'jz-003-119');
  assert.equal(lookup('張日衡').length,0);
  assert.equal(lookup('王崇本 商籍')[0].id,'jz-091-147');
  assert.equal(lookup('陸慶勳 上海')[0].ji,undefined);
  assert.deepEqual(geoPath(lookup('楊世祚')[0]),['四川','敘永直隸廳','永寧縣']);
  const shared=group.filter(r=>r.id.startsWith('jz-008-247'));
  assert.equal(byPerson(shared).size,2);
  assert.equal(new Set(shared.map(r=>openingPage(r))).size,1);
  assert.equal(byPerson(searchIndex(corpus)('周燮鼎 武陵')).size,1);
  assert.equal(lookup('王祖詢')[0].printed_first,320);
  assert.ok(group.every(r=>r.volume!==91||r.printed_last<=592));
});
test('a correction refers to a specific witness even on a shared page',()=>{
  const r=corpus.find(r=>r.id==='jz-008-247-2');
  assert.match(openingPage(r,true),/jz\/008\/247-s\.webp$/);
  assert.equal(viewerURL(r),'https://liuyao12.github.io/qing-luli/?id=jz-008-247-2');
  assert.equal(openingPage(r,true),'https://liuyao12.github.io/qing-luli/jz/008/247-s.webp');
  assert.equal(viewerURL(corpus.find(r=>r.book_id==='dg1822')),'https://liuyao12.github.io/qing-luli/?id=dg1822-001-025');
  assert.equal(openingPage({...r,id:'../unrelated'}),'');
  assert.match(openingPage(corpus.find(r=>r.book_id==='dg1822')),/dg1822\/001\/025.webp$/);
});
test('register openings retain column and side IDs, without exposing private rosters',()=>{
  for(const r of corpus.filter(r=>r.locator_kind==='scan')){
    assert.ok(r.book_id);
    if(titleOnly.has(r.book_id)){
      assert.equal(r.volume,undefined);
    }
    const path=r.id.replace(/^([a-z0-9]+)-(\d+)-/,'$1/$2/');
    for(const small of [true,false]){
      assert.equal(openingPage(r,small),(titleOnly.has(r.book_id)?'https://raw.githubusercontent.com/liuyao12/qing-luli/register-proofs/owner/':'https://liuyao12.github.io/qing-luli/owner/')+path+(small?'-s':'')+'.webp');
    }
  }
  for(const book_id of ['dg1832','dg1840','unpublished']){
    assert.equal(openingPage({book_id,id:book_id+'-001-001'}),'');
  }
});
test('陸慶勳 has an explicit county and registration on the final exam page',()=>{
  const lu=searchIndex(corpus)('陆庆勋 上海县 顺天乡试第152名')[0];
  assert.equal(lu.id,'jc-094-113');
  assert.equal(registration(lu,true),'江蘇松江府上海縣民籍');
  assert.deepEqual(geoPath(lu),['江蘇','松江府','上海縣']);
  assert.deepEqual([lu.printed_last,lu.exam_ranks[0].page,lu.session_year],[117,117,1816]);
  assert.match(lu.group_basis,/上海縣附監生民籍/);
});
test('banner identities preserve distinct witnesses and separate namesakes and brothers',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const tong=['jc-083-257','jc-192-201'].map(get);
  assert.equal(tong[0].person_id,tong[1].person_id);
  assert.ok(tong.every(r=>r.banner==='京口鑲黃旗蒙古' && !r.xian));
  assert.equal(new Map(filterRows(tong,{}).options.ji).get('旗籍'),1);
  assert.equal(new Set(['jc-052-279','jc-093-125','jc-381-199'].map(id=>get(id).person_id)).size,3);
  assert.equal(get('jc-099-001-2').person_id,get('jc-017-109').person_id);
  assert.notEqual(get('jc-099-001-2').person_id,get('jc-099-001').person_id);
  assert.equal(get('jc-179-365').fu,'常州府');
  assert.equal(get('jc-179-365').person_id,get('jc-386-383').person_id);
  const huang=[get('jc-057-073'),get('jc-267-045')];
  assert.equal(byPerson(huang).size,1);
  assert.equal(new Map(filterRows(huang,{}).options.ji).get('民籍'),1);
});
test('preliminary native places distinguish counties, prefectures and banner postings',()=>{
  const lookup=searchIndex(corpus);
  const jiang=lookup('蒋敬时 富阳').find(r=>r.id==='jc-285-213');
  assert.equal(registration(jiang),'浙江杭州府富陽縣民籍');
  assert.deepEqual(geoPath(jiang),['浙江','杭州府','富陽縣']);
  const rui=lookup('瑞恒 正藍旗蒙古').find(r=>r.id==='jc-292-295');
  assert.deepEqual(geoPath(rui),['旗籍','八旗蒙古','正藍旗']);
  assert.equal(garrison(rui),'杭州');
  assert.equal(filterRows([rui],{sheng:'浙江'}).hits.length,0);
  const zhang=lookup('張元善 吉安府').find(r=>r.id==='jc-415-135');
  assert.deepEqual(geoPath(zhang),['江西','吉安府']);
  assert.equal(zhang.pending_review,true);
  assert.equal(lookup('管志馨 江西吉安府安福縣')[0].id,'jc-415-173');
  assert.equal(lookup('鄧渭璜 黃岡')[0].id,'jc-026-107');
});
test('catalogued heads retain the source and district, with separate preliminary facets',()=>{
  const lookup=searchIndex(corpus);
  assert.equal(lookup('張曰銜 仁和')[0].volume,18);
  assert.equal(lookup('吳望屺 江南鄉試')[0].exam_ranks[0].position,218);
  assert.equal(lookup('劉有科 順天鄉試 廣西賀縣')[0].short_place,'賀縣');
  assert.equal(lookup('江廷珏 安徽霍邱縣')[0].volume,191);
  const brothers=corpus.filter(r=>r.id.startsWith('jc-018-021'));
  assert.equal(byPerson(brothers).size,2);
  assert.deepEqual(citation(brothers[0]),citation(brothers[1]));
  assert.equal(byPerson(lookup('王治 三原縣').filter(r=>r.name==='王治')).size,1);
  assert.equal(filterRows(brothers,{ji:['未載']}).hits.length,0);
  assert.equal(filterRows(brothers,{ji:['民籍'],year:'1852'}).hits.length,2);
  assert.equal(filterRows(brothers,{year:'pending'}).hits.length,0);
  assert.match(brothers[0].group_basis,/第45頁科份載民籍/);
  assert.match(brothers[1].group_basis,/第29頁科份載民籍/);
  assert.equal(citeBiography(brothers[0],(_,v)=>v.first+'–'+v.last),'21–29、45');
  assert.equal(lookup('吳霖 盱眙').length,0);
  assert.equal(lookup('陳寶瑤 閩縣').length,0);
  assert.equal(lookup('邵心良 宿州')[0].ji,'衛籍');
  assert.equal(filterRows(brothers,{geo:['浙江/寧波府/鄞縣']}).hits.length,2);
  for(const r of corpus.filter(r=>r.short_place)){
    assert.ok(!JSON.stringify(r).match(/\.pdf|https?:|\/Users\/|sha256|identity_basis|pdf_path/));
  }
});
test('exam ranks retain source, list, individual and stage',()=>{
  const lookup=searchIndex(corpus);
  const record=id=>corpus.find(r=>r.id===id);
  for(const r of corpus) for(const x of r.exam_ranks||[]) {
    assert.ok(x.position>0&&Number.isInteger(x.position)&&x.stage&&x.division);
    assert.ok(x.reading && (x.page>0 || (titleOnly.has(r.book_id)&&!x.supplement)));
    if(x.supplement){
      assert.equal(x.supplement,'增校清朝進士題名碑錄');
      assert.equal(x.supplement_scan,x.page+30);
      assert.equal(x.witness_volume,undefined);
    } else if(titleOnly.has(r.book_id))assert.ok(!x.page&&!x.witness_volume);else assert.ok(x.witness_volume>0);
    assert.ok(!JSON.stringify(x).includes('.pdf'));
  }
  assert.equal(lookup('湯復蓀 順天鄉試第52名')[0].id,'jc-121-365');
  assert.equal(lookup('湯復蓀 江南鄉試副榜第21名').length,2);
  assert.equal(lookup('戴蘭芬 殿試一甲第1名')[0].id,'dg1822-002-038');
  assert.equal(record('dg1822-002-038').exam_ranks.find(x=>x.stage==='殿試').witness_volume,1);
  assert.deepEqual(['jc-014-001','jc-014-001-2'].map(id=>record(id).exam_ranks.find(x=>x.stage==='會試').position),[68,31]);
  assert.deepEqual(record('jc-013-087').exam_ranks.filter(x=>x.stage==='覆試').map(x=>x.position),[13,7]);
  assert.equal(record('jc-014-139').exam_ranks.some(x=>x.stage==='會試'),false);
  assert.equal(record('dg1822-002-053').exam_ranks.find(x=>x.stage==='會試').year,1820);
  assert.deepEqual(record('dg1822-002-011').exam_ranks.map(x=>x.year),[1822,1826]);
  assert.equal(lookup('俞日灴 鄉試第60名')[0].exam_ranks[0].year,1788);
});
// Keep comparisons of completed editions stable as later volumes arrive.
const rows=corpus.filter(r=>r.book_id==='dg1822'||(r.book_id==='jc'&&[3,4,5,6,7,419].includes(r.volume)));
const find=searchIndex(rows);
test('the 1822 register preserves the roles of reviewed aliases and separates ranks from exam dates',()=>{
  const register=inSource(rows,'dg1822');
  const lookup=searchIndex(register);
  for(const [name,...forms] of [
    ['段士聰','字作謀','號樸亭'],['夏建謨','字真銓','號有橋'],
    ['孫德升','字敘唐','號筠亭'],['陳廷杰','字德生','號豹泉','一號憩圃'],
    ['王煦','字育軒','號渻厓'],['張霄','字軼景','號瀛洲'],
    ['吉修孝','字彞先','號頴谷'],['梁恩照','字晝一','號曙亭'],
    ['邵勷','字彤賓','號蓮士'],['王藻','字燕鎬','號菽原','又號靄人'],
    ['何覲揚','字對廷','號絜人'],['周含萬','字光甫','號荔腴'],
    ['孫家穀','榜名家棪','字樹百','號幼連'],['史念徵','字敘時','號覺葊']
  ]){
    const row=register.find(r=>r.name===name);
    assert.deepEqual(row.names.map(n=>n.kind+n.form),forms,name);
    assert.ok(!row.pending_review,name);
    for(const n of row.names) assert.ok(lookup(n.form).includes(row),name);
  }
  assert.equal(lookup('周含萬')[0].rank_text,'行念五');
  assert.equal(lookup('郭應軫')[0].rank_text,'行二');
  assert.equal(lookup('陶士霖')[0].birth_text,'乾隆乙卯六月初六日辰時');
  assert.ok(lookup('何覲揚')[0].external.some(x=>x.locator.includes('78885')));
  const zhang=lookup('張寅 子畏')[0];
  assert.equal(zhang.birth_year,1796);
  assert.ok(zhang.external.some(x=>x.reading.includes('乾隆丙辰')&&x.reading.includes('推定')));
  const lv=lookup('呂崇修 筠浦')[0];
  assert.equal(lv.names.find(n=>n.form==='筠浦').kind,'號');
  assert.ok(lv.external.some(x=>x.reading.includes('字筠浦')));
});
test('founders are searchable by role and printed heading on the cited witness only',()=>{
  const find=searchIndex(corpus);
  const expected=['陸光熙','陸鍾渭','陸錫蕃'].sort();
  for(const q of ['陸怡','始迁祖 陆怡','始遷祖：陸怡','始祖陆贽','遷蕭一世祖陸怡','蕭山 始祖 陸贄 始遷祖 陸怡']){
    const found=find(q).filter(r=>r.xian==='蕭山縣'&&r.surname==='陸');
    assert.deepEqual([...new Set(found.map(r=>r.name))].sort(),expected,q);
    assert.equal(groupReprints(found).length,3);
    assert.equal(found.length,5);
  }
  const chengzong=find('始祖 陸怡');
  assert.deepEqual(chengzong.map(r=>r.id).sort(),['gx1890h-001-206','jc-067-429','jz-016-509']);
  assert.equal(new Set(chengzong.map(r=>r.person_id)).size,1);
  for(const q of ['始遷祖陸贄','始祖 陸怡 始遷祖 陸贄','始祖汪虛中'])
    assert.equal(find(q).length,0,q);
  assert.ok(find('始遷祖汪虛中').some(r=>r.id==='jc-419-363'));
  const lu=corpus.find(r=>r.id==='jc-091-061');
  const other={...lu,id:'other',founders:undefined};
  assert.deepEqual(filterRows([lu,other],{},'始遷祖 陸怡').hits,[lu]);
});
test('Lu and Qian kin preserve multiple roles, repeated exam years and witness-specific review',()=>{
  const relatives=name=>corpus.find(r=>r.name===name&&r.relations).relations;
  const qian=relatives('陸繼輝').filter(k=>k.name==='錢鼎銘');
  assert.equal(qian.length,1);
  assert.deepEqual(qian[0].relation.split('、').sort(),['妻錢氏之父','胞姑之夫'].sort());
  assert.deepEqual(qian[0].degrees,[{year:1846,degree:'舉人'}]);
  const family=relatives('錢鼎銘');
  const placeOf=(family,name)=>family.find(k=>k.name===name)?.short_place;
  assert.equal(placeOf(family,'錢桓'),'太倉');
  assert.equal(placeOf(family,'陸增福'),'鎮洋');
  assert.equal(placeOf(family,'陸增祥'),'太倉');
  assert.equal(placeOf(family,'錢世銘'),'鎮洋');
  assert.equal(placeOf(family,'錢寶琛'),'太倉');
  assert.equal(placeOf(relatives('何文瀾'),'何其菼'),'蕭山');
  assert.equal(placeOf(relatives('陸光熙'),'陸鍾岱'),'宛平');
  assert.deepEqual(family.filter(k=>k.relation==='妻陸氏之胞兄').map(k=>k.name).sort(),['陸增福','陸增祥'].sort());
  assert.deepEqual(family.find(k=>k.name==='錢一清').degrees.map(d=>d.year),[1714,1717]);
  assert.deepEqual(relatives('陸光熙').map(k=>k.name),['陸鍾岱']);
  assert.deepEqual(relatives('陸輔清').find(k=>k.name==='陸汝黼').degrees,[{year:1844,degree:'舉人'}]);
});
test('later names lead the person heading while individual exam names stay searchable',()=>{
  const records=corpus.filter(r=>r.person_id==='llp-00477');
  const early=records.find(r=>r.id==='dc1844-003-038');
  const {info,variants}=comparePerson(records,registration);
  assert.equal(info.title,'〔錢塘〕許彭壽');
  assert.deepEqual(info.names.filter(n=>['原名','改名'].includes(n.kind)),[{kind:'原名',form:'壽身'}]);
  assert.equal(variants.get(early.id).title,'〔錢塘〕許壽身');
  assert.equal(comparePerson([early],registration).info.examName,'許壽身');
  const search=searchIndex(records);
  for(const name of ['許壽身','許彭壽'])assert.ok(records.every(r=>search(name).includes(r)));
  const xiu=corpus.find(r=>r.id==='jc-004-271');
  assert.equal(comparePerson([xiu],registration).info.title,'〔他塔喇〕秀堃');
  assert.equal(xiu.name,'秀寧');
  const tian=corpus.find(r=>r.id==='dc1844-003-033-6');
  assert.equal(tian.name,'田俊千');
  assert.equal(tian.xian,'上虞縣');
  assert.equal(comparePerson([tian],registration).info.title,'〔上虞〕田士畇');
  const wang=corpus.filter(r=>r.person_id==='llp-11338');
  assert.equal(comparePerson(wang,registration).info.title,'〔天津〕王汝湄');
  assert.ok(wang.some(r=>r.name==='王鼎源'&&r.session_year===1835));
  assert.ok(wang.some(r=>r.name==='王汝湄'&&r.session_year===1843&&r.names.some(n=>n.kind==='原名'&&n.form==='鼎源')));
});
test('the Peng marriage joins the 1835 classmates and keeps the two cousins distinct',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const kin=get('jc-157-209').relations;
  assert.equal(kin.find(k=>k.relation==='父').id,get('dg1835h-001-187').person_id);
  const ye=get('dg1835h-003-231');
  assert.equal(kin.find(k=>k.relation==='妻葉氏之父').id,ye.person_id);
  assert.deepEqual(ye.degrees.map(d=>[d.degree,d.year]),[['副貢',1825],['舉人',1831],['進士',1835]]);
  assert.equal(ye.exam_ranks.find(r=>r.stage==='殿試').position,21);
  assert.equal(kin.find(k=>k.name==='彭祖彝').relation,'胞兄');
  assert.equal(kin.find(k=>k.name==='彭毓棻').relation,'堂兄');
  assert.equal(get('jc-135-373').name,'楊世麒');
  assert.equal(get('dw1835-001-089').name,'楊世麒');
  assert.equal(get('dw1835-001-063').person_id,get('jc-013-169').person_id);
  assert.equal(get('dw1835-001-063').preferred_name,'張逢辛');
  const shen=get('jq1819-001-059');
  assert.equal(shen.preferred_name,'沈彥方');
  assert.equal(get('jc-006-079').name,'沈福清');
  assert.equal(shen.person_id,get('jc-006-079').person_id);
  assert.equal(shen.assignment.wording,'欽點主事籤分刑部');
  assert.equal(shen.birth_year,1779);
  assert.ok(shen.names.some(n=>n.kind==='一號'&&n.form==='恬齋'));
  assert.equal(get('jc-038-067').relations.find(k=>k.name==='錢鼎銘').relation,'胞妹夫之胞伯叔');
  assert.equal(get('jc-008-295').exam_ranks.find(k=>k.stage==='殿試').division,'三甲');
  assert.equal(get('jc-008-295').relations.find(k=>k.relation==='父').id,get('hxb1789-001-057-3').person_id);
  assert.equal(get('jc-094-113').relations.find(k=>k.relation==='父').name,'陸錫熊');
});
test('later Guo heading and 1835 father and son retain the register readings',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const guo=get('dw1835-001-034-4');
  const info=comparePerson([guo],registration).info;
  assert.equal(info.title,'〔蘭谿〕郭鳳恩');
  assert.equal(info.examName,'郭鳳峻');
  assert.deepEqual(info.names.map(n=>n.kind+n.form),['原名鳳峻','字廷秀','號亦梧']);
  assert.deepEqual(guo.names.map(x=>x.kind+x.form),['改名鳳恩','字廷秀','號亦梧']);
  for (const name of ['郭鳳峻','郭鳳恩']) assert.ok(searchIndex(corpus)(name).some(x=>x.id===guo.id));
  const father=get('dw1835-001-037-2'),son=get('dw1835-001-039-2');
  assert.equal(father.relations.find(k=>k.id===son.person_id).relation,'子');
  assert.equal(son.relations.find(k=>k.id===father.person_id).relation,'父');
  assert.equal(son.banner,'正藍旗滿洲保常佐領下');
  assert.deepEqual(son.names.map(x=>x.kind+x.form),['改名崇恩','字綸堂','號粹臣']);
  assert.equal(get('dw1835-001-050').preferred_name,'伍煌');
  assert.deepEqual(get('dw1835-001-050-2').names.map(x=>x.form),['翼堂','雲翔']);
  assert.equal(get('dw1835-001-057-2').places[0].role,'祖籍');
  assert.ok(get('dw1835-001-061').names.some(n=>n.form==='葆初'));
});
test('1835 supplementary list records the printed class separately from school and registration',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const cao=get('dw1835-001-064'),zhu=get('dw1835-001-065-3');
  assert.match(cao.degrees[0].basis,/順天鄉試副榜/);
  assert.deepEqual(degreeTimeline([cao]).map(x=>[x.year,x.degree]),[[1835,'副貢']]);
  const counts=degreeHistogram([cao,zhu]).totals;
  assert.equal(counts.副貢,2);
  assert.equal(counts.舉人,0);
  assert.deepEqual(zhu.schools[0].names,['欽天監算學']);
  assert.equal(zhu.ji,'民籍');
  assert.equal(zhu.names.find(n=>n.kind==='改名').form,'霽英');
  const ren=get('dw1835-001-065-4');
  assert.equal(ren.names.find(n=>n.kind==='號').form,'馥堂');
  assert.deepEqual(degreeTimeline([ren]).map(e=>e.year),[1835,1839,1843]);
  assert.equal(degreeHistogram([ren]).totals.副貢,1);
});
test('reviewed identities retain both registers and separate examination years',()=>{
  const ids=['jq1816-001-060-5','dg1822-002-064'];
  for(const id of ids)assert.equal(corpus.find(r=>r.id===id).person_id,'llp-00258');
  const p=corpus.find(r=>r.id==='dg1835h-001-187');
  assert.equal(p.xian,'長洲縣');
  assert.deepEqual(p.relations.find(k=>k.name==='彭紹升').degrees.map(d=>[d.year,d.degree]),
    [[1756,'舉人'],[1757,'貢士'],[1761,'進士']]);
});
test('posthumous names stay distinct from courtesy names and match the person across witnesses',()=>{
  const peng=corpus.find(r=>r.id==='dg1835h-001-187');
  assert.equal(peng.posthumous,'文敬');
  assert.ok(!peng.names.some(n=>n.form==='文敬'));
  const search=searchIndex(corpus);
  for(const q of ['文敬','諡文敬','彭文敬公'])assert.ok(search(q).includes(peng),q);
  const kin=corpus.find(r=>r.person_id==='llp-16161'&&r.relations).relations;
  assert.equal(kin.find(k=>k.name==='彭蘊章').posthumous,'文敬');
  assert.equal(kin.find(k=>k.name==='錢鼎銘').posthumous,'敏肅');
  for(const r of corpus)for(const v of [r,...r.relations||[]])
    if(v.posthumous)assert.match(v.posthumous,/^\p{Script=Han}{1,2}$/u);
});

test('each biography has its own source locator and text-only public fields',()=>{
  const rows=corpus,people=byPerson(rows);
  const fullSearch=searchIndex(rows);
  for(const book of titleOnly){
    const sample=rows.find(r=>r.book_id===book);
    assert.ok(fullSearch(sample.name).includes(sample));
  }
  const allowed=new Set('id person_id book_volumes volume_reviewed short_place exam_district age_text clan_forms book book_id cbr_id external volume locator_kind printed_first printed_last name names label surname session exam_type session_kind session_label session_year regnal_year rank_text exam_ranks birth_text birth_year birth_basis sheng fu zhou ting xian xian_printed ji banner hala group_basis supplied pending_review group_sheng region_basis command places'.split(' '));
  allowed.add('supplement_pages');
  allowed.add('kenian');
  allowed.add('scan_part');
  allowed.add('scan_column');
  allowed.add('same_as');
  allowed.add('degrees');
  allowed.add('hanlin');
  allowed.add('assignment');
  allowed.add('palace_absence');
  allowed.add('schools');
  allowed.add('founders');
  allowed.add('relations');
  allowed.add('posthumous');
  allowed.add('preferred_name');
  for(const r of corpus.filter(r=>r.kenian)){
    assert.equal(r.book_id,'jc');
    const {page,column,year}=r.kenian;
    assert.deepEqual(Object.keys(r.kenian).sort(),['column','page','year']);
    assert.ok(Number.isInteger(page)&&page>=23&&page<=384);
    assert.ok(Number.isInteger(column)&&column>=1&&column<=24);
    const directoryYear = {'jc-099-109':1843,'jc-417-327':1865,'jc-102-193':1852,'jc-102-215':1852,'jc-354-173-2':1867,'jc-376-063':1864,'jc-383-307':1861}[r.id];
    if (r.id==='jc-099-109') {
      assert.equal(r.session_year,1844);
      assert.equal(r.person_id,corpus.find(x=>x.id==='dc1844-002-044-5').person_id);
    }
    if (r.id==='jc-383-307') {
      assert.equal(r.session_year,1865);
      assert.equal(r.session_kind,'補行咸豐辛酉科');
      assert.equal(r.exam_ranks.find(x=>x.stage==='拔貢').year,1865);
      assert.equal(r.degrees.find(x=>x.degree==='拔貢').year,1865);
    }
    if (r.id==='jc-376-063') {
      assert.equal(r.session_year,1865);
      assert.equal(r.session_kind,'補行甲子科');
      assert.equal(r.exam_ranks.find(x=>x.stage==='優貢').year,1865);
    }
    if (r.id==='jc-390-133') assert.equal(r.exam_district,'安徽');
    if (r.id==='jc-354-173-2') {
      assert.equal(r.session_year,1870);
      assert.equal(r.exam_ranks.find(x=>x.page===221).year,1870);
    }
    assert.equal(year,directoryYear??r.session_year??null);
    if (['jc-102-193','jc-102-215'].includes(r.id)) assert.equal(r.session_year,1855);
  }
  const last=new Map();
  assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
  for (const r of rows) {
    assert.ok(Object.keys(r).every(k=>allowed.has(k)));
    for(const f of r.founders||[]){
      assert.deepEqual(Object.keys(f).sort(),titleOnly.has(r.book_id)?['heading','kind','name']:['heading','kind','name','page']);
      assert.ok(['始祖','始遷祖'].includes(f.kind)&&f.heading&&f.name);
      if(!titleOnly.has(r.book_id))assert.ok(Number.isInteger(f.page)&&r.printed_first<=f.page&&f.page<=r.printed_last);
    }
    for(const school of r.schools||[]){
      assert.deepEqual(Object.keys(school).sort(),['kind','names','wording']);
      assert.ok(['學籍','肄業','兼考'].includes(school.kind));
      assert.ok(school.wording && school.names.length && school.names.every(n=>typeof n==='string'&&n.trim()));
    }
    assert.match(r.id,/^[a-z0-9-]+-\d{3,}-\d{3,}(?:-\d+)?$/);
    assert.match(r.person_id,/^llp-\d{5,}$/);
    assert.ok(r.book && r.id.startsWith(r.book_id+'-'));
    const locator=r.book_id+'/'+r.volume;
    for (const check of r.external||[]) {
      const {later_name,...citation}=check;
      assert.deepEqual(Object.keys(citation).sort(),['locator','reading','source']);
      if(later_name) assert.ok(check.reading.includes(later_name)&&check.reading.includes('原名'));
    }
    const prev=r.volume==null?undefined:last.get(locator);
    if(r.volume==null)assert.ok(titleOnly.has(r.book_id));else assert.ok(r.printed_last>=r.printed_first);
    if(r.supplement_pages) {
      const extras=r.supplement_pages;
      assert.ok(extras.every((page,i)=>Number.isInteger(page)&&page>0&&(!i||page>extras[i-1])&&
        (page>r.printed_last||(r.book_id==='dg1835h'&&page<r.printed_first))));
    }
    if(r.locator_kind==='scan'){
      assert.ok(titleOnly.has(r.book_id)||['dg1822','sx1862','sx1875','gd1849','gd1894','gd1903','cd1802','jq1802','jn1783','jn1879','jn1885','gd1873','gd1898','sd1651','hxb1789','tgjn','xf1856','hjx1820','gz1849','gd1897','bg1850','mj1861','dw1835','dc1844','shx1651','kx1682','yz1735','gdw1861','jq1816','dg1822nlc','jq1819','yn1889','gx1890h','dg1835h','dg1844h','gx1889h','bq1881'].includes(r.book_id));
      if(r.book_id==='dg1822') assert.ok(r.printed_last-r.printed_first<=1);
      if(prev && r.printed_first===prev.printed_first) {
        if(r.id==='hjx1820-001-023-2'){
          assert.equal(prev.id,'hjx1820-001-023');
          assert.equal(r.printed_last,prev.printed_last);
          assert.deepEqual([prev.name,r.name],['李雲棟','李雲松']);
        }else if(!r.scan_part&&r.book_id==='kx1682'){
          assert.equal(prev.scan_part,'right');
          assert.equal(prev.printed_last,r.printed_first);
          assert.ok(r.printed_last>r.printed_first);
        }else assert.ok((r.scan_part||r.book_id==='sd1651'&&r.printed_last>r.printed_first) && prev.scan_part);
        const a=Number(prev.id.split('-')[3]||1),b=Number(r.id.split('-')[3]||1);
        const left=prev.scan_column??a,right=r.scan_column??b;
        if(left===right){
          assert.equal(r.scan_part,'column');
          assert.equal(r.scan_column,left);
          assert.ok(a<b);
        }else assert.ok(left<right);
        assert.notEqual(prev.person_id,r.person_id);
      } else if(prev) assert.ok(prev.printed_first<r.printed_first && prev.printed_last<=r.printed_first);
    }else if(prev && r.printed_first<=prev.printed_last){
      const base=prev.id.split('-').slice(0,3).join('-');
      assert.equal(r.id,base+'-'+(Number(prev.id.split('-')[3]||1)+1));
      if(['jc-053-241','jc-081-083'].includes(base)){
        assert.equal(r.person_id,prev.person_id);
        assert.equal(r.same_as,prev.id);
      }else assert.notEqual(r.person_id,prev.person_id);
      assert.deepEqual(citation(r),citation(prev));
    }
    last.set(locator,r);
    // A match can depend on the owner's other sources. Exercise every name
    // with all those sources, without scanning unrelated people for each name.
    const find=searchIndex(people.get(r.person_id));
    if(!r.banner&&!registration(r)) assert.ok((['jz','hxb1789'].includes(r.book_id)||r.id==='hjx1820-001-073')&&r.pending_review&&!r.short_place,r.id);
    if(!r.short_place) assert.ok(find(r.name).includes(r));
    else assert.ok(['jc','jz'].includes(r.book_id) && !r.volume_reviewed && r.label==='〔'+r.short_place+'〕'+r.name);
    for(const n of r.names) {
      assert.deepEqual(Object.keys(n).sort(),['form','kind']);
      assert.ok(n.form && find(n.form).includes(r));
    }
    if (r.age_text && r.birth_year) {
      assert.equal(r.birth_basis,'按科年及虛歲推算');
    } else if (r.birth_text?.startsWith('同治二年')) {
      assert.equal(r.birth_year,1863);
    } else if (r.birth_text?.startsWith('同治三年')) {
      assert.equal(r.birth_year,1864);
    } else if (r.birth_text?.startsWith('同治十三年')) {
      assert.equal(r.birth_year,1874);
    } else if (r.birth_text?.startsWith('咸豐六年')) {
      assert.equal(r.birth_year,1856);
    } else if (r.birth_text?.startsWith('嘉慶二十三年')) {
      assert.equal(r.birth_year,1818);
    } else if (r.birth_year) {
      const cycle='甲乙丙丁戊己庚辛壬癸'[(r.birth_year-4)%10]+'子丑寅卯辰巳午未申酉戌亥'[(r.birth_year-4)%12];
      assert.ok(r.birth_text.includes(cycle));
    }
  }
});
test('Shanxi 1862 roster spans consecutive half-leaves and reuses existing people',()=>{
  const sx=inSource(corpus,'sx1862');
  assert.equal(sx.length,76);
  assert.equal(byPerson(sx).size,76);
  assert.equal(new Set(sx.map(r=>r.exam_ranks[0].position)).size,76);
  let start=3;
  for(const r of sx){
    assert.equal(r.printed_first,start);
    assert.ok(r.printed_last>start);
    start=r.printed_last;
    assert.equal(r.exam_ranks[0].page,start);
    assert.equal(r.exam_district,'山西');
    assert.equal(r.session_label,'同治元年壬戌恩科');
    assert.equal(r.exam_type,'鄉試');
    assert.equal(r.sheng,'山西');
    assert.equal(r.degrees.find(d=>d.degree==='舉人').year,1862);
  }
  assert.equal(start,146);
  assert.equal(sx.filter(r=>r.ji==='鹽籍').length,2);
  assert.equal(searchIndex(sx)('盂縣').length,9);
  const persons=byPerson(corpus);
  assert.deepEqual(persons.get('llp-13324').map(r=>r.name),['王友棻','王友棻','王友棻']);
  assert.equal(degreeHistogram(sx,persons).years.get(1862).舉人.size,76);
});
test('zi, hao, previous names, clan, rank and birth years do not inflate county counts',()=>{
  const batch=rows.filter(r=>r.book_id==='jc' && [3,419].includes(r.volume));
  const lookup=searchIndex(batch);
  assert.equal(batch.length,32);
  for(const term of ['莪田','蘭漪','莫子经','紫泉','錫疇','上海 1856']) {
    assert.deepEqual(lookup(term).map(r=>r.name),['莫錫綸']);
  }
  for(const [term,n] of [['婁縣',1],['松江府',6],['东阳县',4],['浙江省金华府东阳县民籍',4],['嘉善縣',4],['章佳夢吉',1],['李驥元',0],['王雲誥',0]]) {
    assert.equal(lookup(term).length,n,term);
  }
  for (const term of ['泾臣','涇臣','清泉 東陽']) {
    assert.deepEqual(lookup(term).map(r=>r.name),['方渠']);
  }
  assert.equal(lookup('行十三 1828')[0].rank_text,'行十三又行三');
  assert.equal(lookup('謝濟世')[0].rank_text,undefined);
  assert.deepEqual(citation(lookup('信芳')[0]),{book:"清代硃卷集成",volume:419,first:3,last:16});
  const ge=lookup('葛乃袞')[0];
  assert.equal(registration(ge,true),'登州府蓬萊縣民籍');
  assert.equal(registration(ge),'山東登州府蓬萊縣民籍');
  assert.equal(batch.filter(r=>r.group_basis).length,5);
  assert.equal(batch.filter(r=>!r.sheng && !r.banner).length,0);
  assert.deepEqual(lookup('浙江').filter(r=>r.group_basis).map(r=>r.name),['葉廷燦','孫燦','汪溶','吳雲錦']);
  assert.deepEqual(lookup('江南').map(r=>r.name),['莊采']);
  assert.deepEqual(lookup('安徽').map(r=>r.name),['莊采','汪亨吉']);
  assert.equal(lookup('江蘇').length,6);
  assert.equal(lookup('省').length,0);
  assert.equal(lookup('山東登州府蓬萊縣').length,2);
});
test('regional assignments and surname facets preserve source spellings',()=>{
  const batch=rows.filter(r=>r.book_id==='jc' && [3,419].includes(r.volume));
  const lookup=searchIndex(batch);
  assert.deepEqual(lookup('Anhui'),lookup('安徽'));
  assert.equal(lookup('安徽省徽州府').length,2);
  const {hits,options}=filterRows(batch,{sheng:'安徽'});
  assert.deepEqual(hits,lookup('安徽'));
  assert.deepEqual(options.fu,[['徽州府',2]]);
  assert.deepEqual(Object.fromEntries(options.district),{歙縣:1,休寧縣:1});
  assert.deepEqual(Object.fromEntries(options.surname),{莊:1,汪:1});
  assert.equal(registration(hits[0]),'江南徽州府歙縣民籍');
  assert.equal(filterRows(batch,{sheng:'安徽',fu:'徽州府',district:'歙縣',surname:'莊'}).hits.length,1);
  assert.deepEqual(filterRows(batch,{surname:'章佳'}).hits.map(r=>r.name),['夢吉']);
  assert.deepEqual(filterRows(batch,{surname:'陳'}).hits.some(r=>r.name==='福保'),true);
  assert.equal(filterRows(batch,{surname:'福'}).hits.length,0);
  assert.equal(filterRows(batch,{sheng:'浙江',fu:'金華府',district:'東陽縣'}).hits.length,4);
});
test('A residence is searchable without creating a second unknown registration',()=>{
  const mao=corpus.find(r=>r.id==='jc-003-199');
  assert.deepEqual(searchIndex([mao])('城內太平橋'),[mao]);
  assert.deepEqual(filterRows([mao],{ji:'民籍'}).hits,[mao]);
  assert.deepEqual(filterRows([mao],{ji:'未載'}).hits,[]);
  assert.deepEqual(searchIndex([mao])('未載'),[]);
});
test('scope separates personal places and family origins without double counting',()=>{
  const filter=(state,term='')=>filterRows(rows.filter(r=>r.book_id==='jc' && [3,419].includes(r.volume)),state,term);
  assert.deepEqual(Object.fromEntries(filter({}).options.ji.filter(([,count])=>count)),{民籍:29,旗籍:2,未載:1});
  assert.deepEqual(filter({ji:'旗籍'}).hits.map(r=>r.name),['福保','夢吉']);
  assert.equal(filter({sheng:'安徽'}).hits.length,2);
  assert.equal(filter({scope:'all',sheng:'安徽'}).hits.length,3);
  assert.deepEqual(filter({scope:'先世',sheng:'安徽'}).hits.map(r=>r.name),['汪長齡']);
  assert.equal(filter({scope:'all',sheng:'山東',district:'歙縣'}).hits.length,0);
  assert.equal(filter({scope:'all',sheng:'山東'},'歙縣').hits.length,0);
  assert.equal(filter({scope:'all'}).hits.length,32);
  const mock={name:'示例',names:[],sheng:'甲地',ji:'民籍',places:[
    {role:'寄籍',place:'乙地',group_sheng:'乙地',ji:'商籍'},
    {role:'原籍',place:'丙地',group_sheng:'丙地'}]};
  assert.deepEqual(filterRows([mock],{scope:'寄籍',ji:'商籍'}).hits,[mock]);
  assert.equal(filterRows([mock],{scope:'祖籍',sheng:'甲地'}).hits.length,0);
  assert.equal(filterRows([mock],{scope:'all',sheng:'乙地',ji:'民籍'}).hits.length,0);
});
test('banner membership preserves every explicit command, person and source independently',()=>{
  const members=bannerMembers(corpus);
  const expected=corpus.filter(r=>r.command);
  const listed=members.groups.flatMap(group=>[...group.people.values()].flat());
  assert.equal(members.count,byPerson(expected).size);
  assert.deepEqual(listed.map(r=>r.id).sort(),expected.map(r=>r.id).sort());
  assert.ok(!listed.some(r=>r.id==='dg1822-001-046'));
  const helun=bannerMembers(corpus,'和伦').groups.find(g=>g.banner==='鑲藍旗滿洲和倫佐領下');
  const examples=new Set(['jc-006-327','dg1822-002-028','jc-006-327-2','dg1822-002-090','dw1835-001-005']);
  assert.deepEqual([...helun.people.values()].map(rows=>rows.map(r=>r.id).filter(id=>examples.has(id))).filter(ids=>ids.length),[
    ['jc-006-327','dg1822-002-028'],['jc-006-327-2','dg1822-002-090'],['dw1835-001-005']]);
  assert.match(bannerURL(helun.command),/view=members#banners$/);
  const mengji=bannerMembers(corpus,'夢吉 六格').groups[0];
  assert.equal(mengji.banner,'正藍旗滿洲六格佐領下');
  assert.match(bannerURL(mengji.command),/view=units#banners$/);
  assert.equal(bannerMembers(corpus,'慶祥 慧成').groups[0].command.office,'署佐領');
});
test('banner officers are attestations, not proven unit identifications',()=>{
  const {units}=JSON.parse(readFileSync(new URL('../data/qing-banner-units.json',import.meta.url)));
  for(const r of corpus.filter(r=>r.command)) {
    assert.ok(r.banner.includes(r.command.officer+r.command.office+'下'));
    assert.ok(!r.banner.includes('旗籍'));
  }
  const blue=units.filter(u=>u.banner==='正藍旗' && u.division==='滿洲' && u.holders.some(x=>x.name==='六格'));
  assert.equal(blue.length,2);
  for(const u of units) u.holders.forEach((h,i)=>{
    if(h.returnTo) {
      assert.ok(h.returnTo<=i);
      assert.equal(h.name,u.holders[h.returnTo-1].name);
    }
  });
});
test('independent person IDs join witnesses across books and keep namesakes separate',()=>{
  const a=rows[0];
  const b={...a,id:'other-003-035',book:'另編',book_id:'other',names:[{kind:'字',form:'別字'}]};
  const c={...a,id:'other-003-060',book:b.book,book_id:b.book_id,person_id:'llp-99999',cbr_id:'example'};
  const sample=[a,b,c], groups=byPerson(sample), lookup=searchIndex(sample);
  assert.deepEqual(groups.get(a.person_id),[a,b]);
  assert.equal(groups.size,2);
  assert.deepEqual(lookup(a.person_id),[a,b]);
  assert.deepEqual(lookup('別字'),[b]);
  assert.deepEqual(lookup('example'),[c]);
  assert.deepEqual(inSource(sample,'other','3'),[b,c]);
  assert.deepEqual(inSource(sample,'jc','3'),[a]);
  assert.deepEqual(lookup('另編'),[b,c]);
  assert.equal(filterRows(sample,{}).options.sheng[0][1],2);
  assert.equal(filterRows(sample,{}).hits.length,3);
});
test('volume 4 distinguishes multiple registrations, original spellings, and age without a birth date',()=>{
  const batch=inSource(rows,'jc',4);
  const lookup=searchIndex(batch), selected=state=>filterRows(batch,state).hits;
  assert.equal(batch.length,18);
  const xiu=lookup('秀寧')[0];
  for(const q of ['琪原','他塔喇','他他拉','他他拉氏秀宁','他塔喇秀寧','奇勒炳阿','松坪']) {
    assert.deepEqual(lookup(q),[xiu]);
  }
  for(const surname of ['他塔喇','他他拉']) assert.deepEqual(selected({surname}),[xiu]);
  assert.equal(clanLookup(batch).label('他塔喇'),'他塔喇／他他拉／他塔拉');
  assert.equal(xiu.label,'〔他塔喇〕秀寧');
  const other={...xiu,hala:'他他拉',person_id:'llp-99998'};
  assert.deepEqual(filterRows([xiu,other],{surname:'他他拉'}).options.surname,[['他塔喇',2]]);
  assert.equal(lookup('纚舟')[0].age_text,'年八十四歲');
  assert.equal(lookup('纚舟')[0].birth_year,1712);
  const gao=lookup('高鹗')[0];
  assert.ok(selected({ji:'旗籍'}).includes(gao) && selected({ji:'民籍'}).includes(gao));
  assert.ok(!registration(gao).includes('旗籍'));
  assert.equal(selected({district:'宛平縣'}).length,2);
  assert.equal(selected({sheng:'浙江',district:'宛平縣',scope:'all'}).length,0);
  assert.equal(selected({scope:'祖籍',sheng:'浙江',fu:'紹興府'}).length,2);
  assert.equal(lookup('會稽縣').length,0);
  assert.equal(lookup('會稽縣','祖籍')[0].name,'胡開益');
  assert.equal(lookup('子臯 良士 羨門')[0].name,'瞿昂');
});
test('volume 5 keeps registration types, local units and origins attached to their own places',()=>{
  const batch=inSource(rows,'jc',5), lookup=searchIndex(batch);
  const select=state=>filterRows(batch,state).hits.map(r=>r.name);
  assert.equal(batch.length,23);
  assert.equal(batch.reduce((n,r)=>n+r.printed_last-r.printed_first+1,0),81);
  for(const p of [53,79,85]) assert.ok(batch.every(r=>p<r.printed_first||p>r.printed_last));
  assert.deepEqual(select({ji:'商籍'}),['倪彤書']);
  assert.deepEqual(select({ji:'鹽籍',district:'解州'}),['趙家震']);
  assert.equal(lookup('盐籍 槑嵒')[0].label,'〔解州〕趙家震');
  assert.equal(lookup('山西解州盐籍')[0].name,'趙家震');
  assert.equal(lookup('余姚 烛溪')[0].name,'余源');
  assert.equal(lookup('shangji 仁和')[0].name,'倪彤書');
  assert.equal(lookup('浙江省温州府玉环厅')[0].ting,'玉環廳');
  assert.equal(lookup('玉環廳')[0].xian,undefined);
  assert.equal(lookup('张惇训')[0].name,'張悙訓');
  assert.equal(lookup('秉渊 素峰')[0].name,'黃揚鑣');
  assert.equal(lookup('王贻桂 1784')[0].birth_text,'乾隆甲辰年十月十二日戌時');
  assert.equal(lookup('乂耡')[0].name,'倪彤書');
  assert.equal(lookup('燮堂 竹笑')[0].name,'劉禮奎');
  assert.equal(lookup('趙家震')[0].birth_year,1768);
  assert.equal(lookup('子冶')[0].ji,undefined);
  assert.deepEqual(select({sheng:'直隸',ji:'民籍'}),['劉禮奎','王貽桂']);
  assert.deepEqual(select({scope:'祖籍',sheng:'安徽',ji:'民籍'}),['閻善慶']);
  assert.deepEqual(select({scope:'祖籍',sheng:'安徽',ji:'未載'}),['黃揚鑣']);
  assert.deepEqual(select({scope:'all',sheng:'安徽',district:'宛平縣'}),[]);
  assert.deepEqual(select({sheng:'江蘇',fu:'蘇州府',district:'吳縣'}),['吳恩韶']);
  assert.equal(registration(lookup('江苏 讷人')[0]),'江南蘇州府吳縣民籍');
  assert.equal(lookup('安徽').length,0);
  assert.equal(lookup('安徽','all').length,2);
});
test('volume 6 indexes each candidate and preserves the two shared citations',()=>{
  const batch=inSource(rows,'jc',6), lookup=searchIndex(batch);
  const select=state=>filterRows(batch,state).hits.map(r=>r.name);
  assert.equal(batch.length,21);
  const spans=new Map(batch.map(r=>[r.printed_first,r.printed_last]));
  assert.equal(spans.size,19);
  assert.equal([...spans].reduce((total,[a,b])=>total+b-a+1,0),84);
  for(const p of [73,115,131,265,367]) assert.ok(batch.every(r=>p<r.printed_first||p>r.printed_last));
  assert.deepEqual(lookup('陸我嵩'),[]);
  const shao=lookup('榆南 橘泉')[0];
  assert.equal(registration(shao,true),'大興縣民籍');
  assert.equal(registration(shao),'順天府大興縣民籍');
  assert.deepEqual(shao.supplied,['sheng','fu']);
  assert.deepEqual(select({sheng:'直隸',fu:'順天府',district:'大興縣'}),['邵曰誠']);
  assert.deepEqual(select({scope:'祖籍',sheng:'江蘇',fu:'蘇州府',district:'常熟縣'}),['邵曰誠']);
  assert.deepEqual(select({scope:'all',sheng:'直隸',district:'常熟縣'}),[]);
  assert.deepEqual(select({surname:'鄂卓'}),['吉達善','吉年']);
  assert.deepEqual(select({sheng:'山西',fu:'直隸霍州',district:'靈石縣'}),['何熙績','何耿繩']);
  assert.deepEqual(select({ji:'旗籍'}),['全鈺','吉達善','吉年']);
  assert.equal(lookup('韦俊栋 子镕')[0].name,'全鈺');
  for(const r of lookup('旗籍')) assert.equal(r.command.has_comparison,false);
  assert.equal(lookup('和伦').length,2);
  const jinian=lookup('鄂卓 秋畬 碧棲')[0];
  assert.equal(jinian.id,'jc-006-327-2');
  assert.equal(jinian.pending_review,undefined);
  assert.deepEqual(lookup('碧栖'),[jinian]);
  assert.deepEqual(lookup('吉年 碧樓'),[]);
  for(const [name,term] of [['張頡雲','缙卿 图南'],['沈巍皆','朴斋'],['徐汝鑾','徐三宝'],['宋應文','简庵'],['張祥河','張公璠'],['吳光錦','液池 西渠']]){
    assert.equal(lookup(term)[0].name,name);
  }
  assert.equal(lookup('陳輝甲')[0].age_text,'年三十六歲');
  assert.equal(lookup('陳輝甲')[0].birth_year,1785);
  assert.equal(lookup('蘄州').length,0);
  assert.equal(lookup('蘄州','祖籍')[0].name,'陳鑾');
});
test('register and volume seven retain independent readings and join people',()=>{
  const register=inSource(rows,'dg1822'), seven=inSource(rows,'jc',7);
  assert.equal(register.length,231);
  assert.equal(register.filter(r=>r.printed_first!==r.printed_last).length,41);
  assert.equal(seven.length,24);
  assert.equal(byPerson([...register,...seven]).size,253);
  assert.equal(find('齿录').length,231);
  assert.equal(find('陆我嵩')[0].book_id,'dg1822');
  const gu=find('顾元恺');
  assert.deepEqual(gu.map(r=>r.names[0].form),['輔虞','佐虞']);
  assert.equal(byPerson(gu).size,1);
  assert.equal(find('宾四 行一')[0].name,'顧元愷');
  assert.equal(find('韦崧杰 少岘')[0].name,'韋崧杰');
  assert.equal(find('克陞額')[0].command.office,'管領');
  assert.equal(find('灶籍')[0].name,'朱昌頤');
  assert.equal(find('茗圃')[0].name,'劉承本');
  assert.equal(find('苑馝桂 貴池縣','祖籍').length,1);
});
test('registration checkboxes union matched types and count people once',()=>{
  const select=ji=>filterRows(rows,{ji}).hits;
  assert.deepEqual(select([]),rows);
  assert.deepEqual(select(['竈籍','鹽籍','商籍']).map(r=>r.name).sort(),['朱昌頤','倪彤書','陳耀庚','趙家震'].sort());
  assert.equal(select(['旗籍','民籍']).filter(r=>r.name==='高鶚').length,1);
  assert.equal(select('竈籍').length,1);
  assert.equal(select(['軍籍']).length,0);
  assert.equal(select(['旗籍','民籍']).length,select('旗籍').length+select('民籍').length-1);
});
test('address counts use distinct people, separate sources, and matched places only',()=>{
  const stats=filterRows(rows,{}).addresses;
  const place='江蘇蘇州府長洲縣';
  const result=filterRows(rows,{place});
  assert.equal(result.addresses.length,1);
  assert.equal(result.hits.length,4);
  assert.equal(result.addresses[0].people,3);
  assert.ok(stats.every(g=>!Object.hasOwn(g,'count')));
  assert.equal(byPerson(corpus).size,new Set(corpus.map(r=>r.person_id)).size);
  assert.equal(new Map(filterRows(rows,{}).options.ji).get('旗籍'),27);
  assert.deepEqual(Object.fromEntries(stats.find(g=>g.name==='浙江杭州府仁和縣').categories),{民籍:2,商籍:2,未載:1});
  assert.equal(filterRows(rows,{scope:'all',sheng:'安徽'},'苑馝桂').addresses[0].name,'安徽池州府貴池縣');
  assert.equal(filterRows(rows,{ji:['竈籍']}).addresses[0].name,'浙江嘉興府海鹽縣');
});
test('banner branches follow administration, keep household descriptions and preserve the printed line',()=>{
  const path=banner=>geoPath({banner});
  assert.deepEqual(path('正白旗滿洲都統內府漢軍明福管領下'),['旗籍','內務府','正白旗','漢軍']);
  assert.deepEqual(path('鑲藍旗滿洲都統浦蓮佐領下漢軍'),['旗籍','八旗滿洲','鑲藍旗']);
  assert.deepEqual(path('正藍旗滿洲包衣'),['旗籍','王公府屬','正藍旗','滿洲']);
  assert.deepEqual(path('正黃旗包衣'),['旗籍','內務府','正黃旗','包衣']);
  assert.deepEqual(path('滿洲包衣').slice(0,3),['旗籍','未詳','旗色未詳']);
  assert.deepEqual(path('鑲藍旗宗室'),['旗籍','宗室','鑲藍旗']);
  assert.deepEqual(path('正白旗'),['旗籍','未詳','正白旗']);
  assert.deepEqual(path('正白旗蒙古第三參領'),['旗籍','八旗蒙古','正白旗','第三參領']);
  assert.equal(garrison(corpus.find(r=>r.id==='gx1880n-004-359')),'廣州');
  const flags=corpus.filter(r=>r.banner);
  const {tree}=filterRows(flags,{});
  const root=tree.find(n=>n.name==='旗籍');
  assert.equal(root.n,byPerson(flags).size);
  for(const section of root.children){
    assert.equal(section.n,byPerson(filterRows(flags,{geo:[section.key]}).hits).size);
  }
  for(const r of flags){
    assert.ok(geoPath(r).every(name=>!/(佐領|管領)/u.test(name)),r.id);
    assert.ok(within(r,[geoPath(r).join('/')]));
    if(r.banner.includes('駐防'))assert.ok(garrison(r),r.id);
  }
  const old='旗籍/正藍旗';
  const saved=filterRows(flags,{geo:[old]});
  assert.deepEqual(saved.hits,flags.filter(r=>r.banner.includes('正藍旗')));
  assert.equal(saved.tree.find(n=>n.name==='旗籍').children.find(n=>n.key===old).n,byPerson(saved.hits).size);
});
test('garrisons intersect the same witness and count people once across witnesses',()=>{
  const a=corpus.find(r=>r.banner==='杭州正藍旗蒙古');
  const b={...a,banner:'湖北荊州駐防鑲紅旗滿洲'};
  const c={...b,person_id:'different'};
  const f=filterRows([a,a,b,c],{garrison:['杭州','荊州']});
  assert.equal(f.stationed,2);
  assert.deepEqual(f.options.garrison,[['荊州',2],['杭州',1]]);
  assert.equal(filterRows([a,b],{geo:['旗籍/八旗蒙古'],garrison:['荊州']}).hits.length,0);
  assert.deepEqual(filterRows([a,b],{geo:['旗籍/八旗蒙古'],garrison:['杭州']}).hits,[a]);
  assert.equal(garrison({banner:'滿洲鑲黃旗在京經餘佐領下駐防杭州'}),'杭州');
  assert.equal(garrison({banner:'江寧駐防正黃旗滿洲在京德運佐領下'}),'江寧');
  assert.equal(garrison({banner:'駐防廣州正白旗漢軍'}),'廣州');
  assert.equal(garrison({banner:'密雲縣駐防正黃旗滿洲札法安佐領下'}),'密雲');
  assert.equal(garrison({banner:'荊州府駐防鑲白旗滿洲'}),'荊州');
  assert.equal(garrison({banner:'陝西西安府鑲白旗滿洲'}),'西安');
  assert.equal(garrison({banner:'太原駐防正藍旗滿洲成麟佐領下'}),'太原');
  assert.equal(garrison({banner:'正黃旗滿洲駐防',exam_district:'福建'}),'駐地未詳');
  assert.equal(garrison({banner:'正藍旗',fu:'杭州府'}),'');
  assert.equal(garrison({banner:'濟南府旗籍'}),'');
  assert.equal(garrison({banner:'鑲白旗蒙古成林佐領下滄州駐防'}),'滄州');
  assert.equal(garrison({banner:'正黃旗漢軍喬有源佐領下盛京金州駐防'}),'盛京金州');
  assert.ok(within(a,['旗籍/正藍旗/杭州正藍旗蒙古']));
});
test('geography tree expands by jurisdiction and filters whole paths',()=>{
  const {tree}=filterRows(rows,{});
  const branch=(nodes,name)=>nodes.find(node=>node.name===name);
  const zj=branch(tree,'浙江'), jh=branch(zj.children,'金華府');
  assert.equal(branch(jh.children,'東陽縣').n,9);
  const manchu=branch(branch(tree,'旗籍').children,'八旗滿洲');
  assert.deepEqual(branch(manchu.children,'鑲藍旗').children,[]);
  assert.equal(canonicalGeoKey('旗籍/八旗滿洲/鑲藍旗/和倫佐領'),'旗籍/八旗滿洲/鑲藍旗');
  assert.equal(canonicalGeoKey('旗籍/正白旗/正白旗明福管領下內府漢軍'),'旗籍/正白旗');
  const parent='旗籍/內務府/正黃旗/漢軍';
  const saved=filterRows(corpus,{geo:[parent+'/清泰管領']});
  assert.deepEqual(saved.hits,filterRows(corpus,{geo:[parent]}).hits);
  assert.ok(saved.hits.some(r=>r.command?.officer==='清泰'));
  assert.ok(saved.hits.some(r=>r.command?.officer!=='清泰'));
  assert.doesNotMatch(JSON.stringify(saved.tree),/佐領|管領/);
  const geo=selectPath(['浙江','直隸/順天府/大興縣'],'浙江/金華府/東陽縣',true);
  assert.equal(byPerson(filterRows(rows,{geo}).hits).size,15);
  assert.deepEqual(selectPath(geo,'浙江',true),['直隸/順天府/大興縣','浙江']);
  assert.deepEqual(geoPath({sheng:'山西',zhou:'直隸霍州',xian:'靈石縣'}),['山西','霍州','靈石縣']);
  assert.equal(filterRows(rows,{geo:['安徽/池州府/貴池縣'],scope:'祖籍'},'苑馝桂').hits.length,1);
  assert.equal(filterRows(rows,{geo:['安徽/池州府/貴池縣'],scope:'all',ji:['民籍']},'苑馝桂').hits.length,0);
});
test('every branching zhou has a first child for addresses ending there, counted independently by person',()=>{
  const all=zhouBranches(corpus);
  const expected=new Map();
  for(const r of corpus) for(const p of [r,...r.places||[]]){
    const path=geoPath({...p,banner:null});
    for(let i=1;i<path.length;i++) {
      if(!path[i].endsWith('州')) continue;
      const key=path.slice(0,i+1).join('/');
      if(!expected.has(key)) expected.set(key,{people:new Set(),local:new Set(),sub:false});
      const group=expected.get(key);
      group.people.add(r.person_id);
      if(i===path.length-1) group.local.add(r.person_id);
      else group.sub=true;
    }
  }
  const {tree}=filterRows(corpus,{scope:'all',zhouBranches:all});
  for(const [key,g] of expected){
    const parent=key.split('/').reduce((node,name)=>node.children.find(c=>c.name===name),{children:tree});
    assert.equal(parent.n,g.people.size,key);
    assert.equal(all.has(key),g.sub,key);
    if(!g.sub){assert.equal(parent.children.length,0,key);continue;}
    const name='（'+parent.name+'）';
    assert.deepEqual(parent.children[0],{key:key+'/'+name,name,n:g.local.size,children:[]});
  }
  assert.ok(!all.has('貴州'));
  assert.ok(!tree.some(n=>n.children.some(c=>c.name==='（'+n.name+'）')));
});
test('direct zhou and counties are siblings across spelling variants, filters and shared links',()=>{
  const parent='江蘇/太倉州',direct=parent+'/（太倉州）',county=parent+'/鎮洋縣';
  const branches=zhouBranches(corpus);
  const records=corpus.filter(r=>r.person_id==='llp-16370');
  const pick=geo=>filterRows(records,{geo,zhouBranches:branches});
  assert.equal(byPerson(pick([parent]).hits).size,1);
  assert.deepEqual(pick([direct]).hits.map(r=>r.book_id),['bg1850']);
  assert.deepEqual(pick([county]).hits.map(r=>r.book_id),['jc','jz']);
  assert.deepEqual(pick([direct,county]).hits,records);
  assert.deepEqual(selectPath([direct,county],parent,true),[parent]);
  assert.deepEqual(selectPath([parent],direct,true),[direct]);
  const root=pick([direct]).tree.find(n=>n.key==='江蘇').children.find(n=>n.key===parent);
  assert.equal(root.n,1);
  assert.deepEqual(root.children.map(n=>[n.key,n.n]),[[direct,1],[county,1]]);
  for(const spelling of ['太倉州','直隸太倉州','太倉直隸州']) {
    const p={sheng:'江蘇',zhou:spelling};
    assert.equal(canonicalGeoKey('江蘇/'+spelling+'/鎮洋縣'),county);
    assert.ok(within(p,[direct]));
    assert.ok(!within({...p,xian:'鎮洋縣'},[direct]));
    for(const loc of [p,{...p,xian:'鎮洋縣'}]){
      const parts=registrationParts(loc,registration(loc),branches);
      assert.equal(parts.map(q=>q.text).join(''),registration(loc));
      assert.equal(parts[1].key,loc.xian?parent:direct);
    }
  }
  const onlyCounty=filterRows(records.slice(0,1),{zhouBranches:branches,geo:[direct]});
  assert.equal(onlyCounty.hits.length,0);
  assert.equal(onlyCounty.tree[0].children[0].children[0].n,0);
  assert.ok(!within({sheng:'山東',fu:'萊州府',zhou:'膠州'},['山東/膠州/（膠州）']));
});
test('Shuntian displays without Zhili but remains in its tree and search keys',()=>{
  const {hits,addresses}=filterRows(rows,{geo:['直隸/順天府']});
  assert.equal(byPerson(hits).size,21);
  const residents=hits.filter(r=>!registration(r));
  assert.deepEqual(residents.map(r=>r.id),['jc-006-327','jc-006-327-2']);
  assert.equal(byPerson(hits.filter(r=>registration(r).startsWith('順天府'))).size,19);
  assert.deepEqual(addresses.filter(a=>!a.name.startsWith('順天府')).map(a=>[a.name,a.people]),[['宣武門內背陰衚衕',2]]);
  assert.equal(addresses.find(a=>a.name==='順天府大興縣').people,6);
  assert.equal(find('直隸順天府大興縣').length,6);
  assert.equal(registration(find('劉文蔚')[0],true),'順天大興縣');
  assert.equal(registration(find('李菡')[0],true),'直隸順天府寶坻縣');
  assert.equal(registration(find('李菡')[0]),'順天府寶坻縣');
});
test('exam type comes from the book or volume rubric, independently of dates',()=>{
  assert.ok(inSource(rows,'dg1822').every(r=>r.session==='道光壬午'&&r.exam_type==='會試'));
  assert.equal(byPerson(find('会试')).size,321);
  assert.equal(byPerson(find('恩贡')).size,20);
  assert.equal(find('鄉試').length,0);
  assert.equal(find('卿祖培')[0].session_label,'嘉慶七年壬戌科');
  assert.equal(find('卿祖培')[0].exam_type,'會試');
  assert.equal(find('朱昌頤 道光丙戌会试').length,1);
  assert.equal(find('朱逢辛 道光己丑會試').length,1);
  assert.equal(find('朱逢辛 道光丙戌會試').length,0);
});
test('former names retrieve every linked source without joining namesakes',()=>{
  const lookup=searchIndex(corpus,{includeKin:false});
  for(const query of ['湯祖壽','原名祖壽','原名汤祖寿']) {
    assert.deepEqual(lookup(query).map(r=>r.id),['jc-121-365','jc-358-293','jz-024-527']);
    const result=filterRows(inSource(corpus,'jc',121),{},query,byPerson(corpus));
    assert.deepEqual(result.hits.map(r=>r.id),['jc-121-365']);
    assert.ok(!result.hits[0].names.some(n=>n.kind==='原名'));
  }
  assert.deepEqual(lookup('湯復蓀 茯生').map(r=>r.id),['jc-358-293']);
  for(const query of ['更名珩','改名珩','鄂卓氏珩'])
    assert.deepEqual(lookup(query).map(r=>r.id),['jc-006-327','dg1822-002-028','jz-009-161']);
  assert.deepEqual(lookup('王藻').map(r=>r.name),['王璪','王藻墀','王藻','王璪','王藻墀','王藻']);
  assert.equal(byPerson(lookup('王藻')).size,3);
  assert.deepEqual(lookup('王藻 懷寧').map(r=>r.name),['王璪','王璪']);
  const tongzhou=lookup('王藻 通州');
  assert.deepEqual(tongzhou.map(r=>r.id),['dg1822-002-006','jq1816-001-063-2']);
  assert.equal(byPerson(tongzhou).size,1);
});
test('later names from cited comparisons are searchable but separate from the printed heading',()=>{
  const lookup=searchIndex(corpus);
  for(const [name,later,source] of [['秀寧','秀堃','大連圖書館'],['冼倬邦','冼斌','南海縣志']]){
    for(const q of [later,'更名'+later,'原名'+name]){
      const hits=lookup(q);
      assert.deepEqual(hits.filter(r=>r.book_id!=='jz').map(r=>r.name),[name]);
      assert.equal(byPerson(hits).size,1);
      assert.ok(hits[0].external.some(c=>c.later_name===later&&c.source.includes(source)));
      assert.ok(!hits[0].names.some(n=>n.kind==='更名'));
    }
  }
  assert.equal(lookup('他他拉氏秀堃')[0].name,'秀寧');
});
test('孫慶咸 shows 原名光烈 and keeps the original 1844 heading',()=>{
  const sun=corpus.find(r=>r.id==='dc1844-002-017-2');
  const {info}=comparePerson([sun],registration);
  assert.equal(info.title,'〔山陰〕孫慶咸');
  assert.equal(info.examName,'孫光烈');
  assert.deepEqual(info.names,[{kind:'原名',form:'光烈'}]);
  const find=searchIndex([sun]);
  for(const q of ['孫慶咸','孫光烈','原名光烈','原名孫光烈'])assert.deepEqual(find(q),[sun]);
  assert.deepEqual(find('改名光烈'),[]);
});
test('later headings preserve intermediate names, distinct variants and unverified readings',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const names=r=>comparePerson([r],registration).info.names.map(n=>n.kind+n.form);
  assert.deepEqual(names(get('dc1844-002-049-3')),['原名普潤','改名譽芬']);
  assert.deepEqual(names(get('dc1844-002-057-6')),['原名保生','字鶴年','號介眉','改名燁林']);
  assert.deepEqual(names(get('jc-016-383')).filter(n=>n.startsWith('原名')),['原名寶衡']);
  const zhang=get('dc1844-003-036-4');
  assert.deepEqual(searchIndex([zhang])('原名玠'),[zhang]);
  assert.deepEqual(names({...zhang,preferred_name:null}),['改名庭學']);
});
test('different headwords stay attached to the relevant witnesses',()=>{
  const [a,b]=searchIndex(corpus)('湯祖壽');
  const other={...b,name:'湯祖壽',label:'〔婁縣〕湯祖壽',names:[{kind:'更名',form:'復蓀'}]};
  const pair=[a,other];
  const {info,variants}=comparePerson(pair,registration);
  assert.equal(info.title,'湯復蓀／湯祖壽');
  assert.deepEqual([...variants.values()].map(r=>r.title),pair.map(r=>r.label));
  assert.equal(searchIndex(pair)('改名湯復蓀').length,2);
  assert.equal(searchIndex(pair)('湯祖壽').length,2);
});
test('Yan Heng’s 1838 biography excludes references to the column roster',()=>{
  const r=corpus.find(r=>r.id==='jc-010-363');
  assert.equal(r.session_year,1838);
  assert.equal(r.birth_year,1813);
  assert.ok(!r.external?.some(e=>e.source.includes('壬辰科直省')));
});
test('the marked part ends at the proper name and preserves 州 in abbreviations',()=>{
  for(const [text,key,stem] of [
    ['直隸','直隸','直隸'],['南直隸','安徽','南直隸'],
    ['直隸霍州','山西/霍州','霍'],['直隸六安州','安徽/六安州/（六安州）','六安'],
    ['太倉直隸州','江蘇/太倉州','太倉'],['永北直隸廳','雲南/永北直隸廳','永北'],
    ['玉環廳','浙江/溫州府/玉環廳','玉環'],['乾州廳','湖南/辰州府/乾州廳','乾州'],
    ['乾州','湖南/辰州府/乾州廳','乾州'],['多倫諾爾廳','直隸/多倫諾爾廳','多倫諾爾'],
    ['蘇州府','江蘇/蘇州府','蘇州'],['蘇州','江蘇/蘇州府','蘇州'],['全州','廣西/桂林府/全州','全'],
    ['貴州','貴州','貴州'],['吳縣','江蘇/蘇州府/吳縣','吳'],['正白旗','旗籍/正白旗','正白旗']
  ]) assert.equal(placeStem(text,key),stem);
});
test('ancestral addresses retain their spelling and target the attested district',()=>{
  for(const [place,labels] of [
    ['嘉興縣',['嘉興縣']],['湖北漢陽縣',['湖北','漢陽縣']],
    ['江西省吉安府萬安縣',['江西','吉安府','萬安縣']],
    ['江蘇太倉直隸州鎮洋縣',['江蘇','太倉直隸州','鎮洋縣']],
    ['直隸冀州南宮縣',['直隸','冀州','南宮縣']],['福建龍巖直隸州',['福建','龍巖直隸州']],
    ['盛京鐵嶺地方',['盛京','鐵嶺']],['江南淮安府三陽縣',['江南','淮安府','三陽縣']]
  ]){
    const p=corpus.flatMap(r=>r.places||[]).find(p=>p.place===place);
    const parts=registrationParts(p,place).filter(part=>part.key);
    assert.deepEqual(parts.map(part=>part.text),labels);
    assert.equal(parts.at(-1).key,geoPath(p).join('/'));
  }
});
test('真定府 and 正定府 share one prefecture filter and keep the printed names',()=>{
  const old=corpus.find(r=>r.id==='kx1682-001-069-2');
  const newer=corpus.find(r=>r.id==='jz-097-041');
  const rows=[old,newer,{...old,id:'copy'},corpus.find(r=>r.id==='jz-098-491')];
  const expected=rows.slice(0,3);
  assert.deepEqual(geoPath(old),['直隸','正定府','真定縣']);
  assert.equal(canonicalGeoKey('直隸/真定府/真定縣'),'直隸/正定府/真定縣');
  assert.deepEqual(registrationParts(old,registration(old))[1],{text:'真定府',key:'直隸/正定府'});
  for(const fu of ['真定府','正定府']){
    const result=filterRows(rows,{geo:['直隸/'+fu]});
    assert.deepEqual(result.hits,expected);
    assert.deepEqual(filterRows(rows,{fu}).hits,expected);
    assert.deepEqual(searchIndex(rows)(fu),expected);
    const branches=result.tree.find(n=>n.name==='直隸').children;
    assert.deepEqual(branches.filter(n=>/^[真正]定府$/.test(n.name)).map(n=>[n.name,n.n]),[['正定府',2]]);
  }
  assert.deepEqual(filterRows(rows,{geo:['直隸/真定府/欒城縣']}).hits,[newer]);
  assert.equal(old.fu,'真定府');
});
test('each visible place level selects a prefix of the same indexed address',()=>{
  for(const r of corpus){
    const parts=registrationParts(r,registration(r));
    assert.equal(parts.map(part=>part.text).join(''),registration(r));
    const path=geoPath(r);
    const levels=path.map((_,i)=>path.slice(0,i+1).join('/'));
    if(path[0]==='地域未詳'||(path[0]==='直隸'&&path[1]==='順天府')) levels.shift();
    assert.deepEqual(parts.filter(p=>p.key).map(p=>p.key),r.banner?[]:levels);
    for(const p of r.places||[]){
      const labels=registrationParts(p,p.place);
      assert.equal(labels.map(l=>l.text).join(''),p.place);
      const geo=geoPath(p).join('/');
      assert.ok(labels.some(l=>l.key));
      for(const l of labels) if(l.key) assert.ok(geo===l.key||geo.startsWith(l.key+'/'));
    }
  }
  const origin=corpus.find(r=>r.id==='jc-003-337').places.find(p=>p.place==='浙江義烏縣');
  assert.deepEqual(registrationParts(origin,origin.place).map(p=>p.key),['浙江','浙江/金華府/義烏縣']);
  const jiangnan=corpus.find(r=>r.name==='莊采');
  assert.deepEqual(registrationParts(jiangnan,registration(jiangnan))[0],{text:'江南',key:'安徽'});
  assert.deepEqual(registrationParts(jiangnan,'籍別未載'),[{text:'籍別未載'}]);
});
test('distinguish missing registration types, school status, and a separately recorded ancestral type',()=>{
  const get=id=>corpus.find(r=>r.id===id);
  const xia=get('dg1822-001-105');
  assert.equal(registration(xia),'貴州遵義府');
  assert.equal(xia.label,'〔遵義府〕夏國琦');
  assert.ok(!xia.xian&&!xia.ji);
  const hu=get('jc-011-215').places.find(p=>p.place==='餘姚滸山衛');
  assert.equal(hu.ji,null);
  for(const id of ['jc-005-133','jc-006-297']){
    const r=get(id);
    assert.ok(!r.ji);
    assert.equal(r.places.find(p=>p.role==='原籍').ji,'民籍');
    assert.equal(filterRows([r],{ji:'民籍'}).hits.length,0);
    assert.equal(filterRows([r],{ji:'民籍',scope:'原籍'}).hits.length,1);
  }
  const zhao=get('jc-012-337');
  assert.equal(zhao.ji,'民籍');
  assert.equal(zhao.places.find(p=>p.place==='直隸天津').ji,null);
});
test('compatible openings share a profile but keep the separate source records',()=>{
  const pair=corpus.filter(r=>['jc-019-015','xf1856-003-085'].includes(r.id));
  assert.equal(pair.length,2);
  for(const order of [pair,[...pair].reverse()]){
    const {compatible,info,placeRow}=comparePerson(order,registration);
    assert.ok(compatible);
    assert.equal(info.title,'〔昆明〕龔嘉儁');
    assert.equal(info.place,'雲南雲南府昆明縣民籍');
    assert.equal(placeRow.xian,'昆明縣');
    assert.deepEqual(info.names.map(n=>n.kind+n.form),['字幼安','號幼安']);
  }
  assert.equal(pair[1].xian,undefined);
  for(const change of [{xian:'呈貢縣'},{ji:'軍籍'},{rank_text:'行二'},{birth_year:1829}]){
    assert.equal(comparePerson([pair[0],{...pair[1],...change}],registration).compatible,false);
  }
  const yu=comparePerson(corpus.filter(r=>r.name==='余撰'&&r.book_id==='jc'),registration);
  assert.equal(yu.compatible,false);
  assert.equal(yu.info.year,null);
  assert.deepEqual([...yu.variants.values()].map(v=>v.year).sort(),[1821,1825]);
});
test('a common profile never overwrites divergent readings',()=>{
  const owners=searchIndex(rows,{includeKin:false});
  const compare=name=>comparePerson(owners(name),r=>registration({...r,ji:null}));
  assert.equal(byPerson(find('吉達善')).size,2);
  assert.equal(byPerson(owners('吉達善')).size,1);
  const gu=compare('顧元愷');
  assert.deepEqual(gu.info.names,[{kind:'號',form:'杏樓'},{kind:'又號',form:'賓四'}]);
  assert.equal(gu.info.place,'江蘇蘇州府長洲縣民籍');
  assert.equal(gu.info.rank,'行一');
  assert.equal(gu.info.year,1792);
  assert.deepEqual([...gu.variants.values()].map(v=>v.names[0].form),['輔虞','佐虞']);
  assert.deepEqual([...gu.variants.values()].map(v=>v.place),['','']);
  assert.equal(gu.compatible,false);
  const xu=compare('徐棟');
  assert.equal(xu.info.year,null);
  assert.deepEqual([...xu.variants.values()].map(v=>v.year),[1793,1792]);
  assert.deepEqual([...compare('吉達善').variants.values()].map(v=>v.birth),['午時','吉時']);
  assert.equal(compare('蔡紹洛').info.rank,'');
});
test('reign bands clip at chart edges and retain the full reign origin',()=>{
  assert.deepEqual(reignBands(1789,1796),[
    {name:'乾隆',origin:1736,start:1789,end:1795},
    {name:'嘉慶',origin:1796,start:1796,end:1796}
  ]);
  assert.deepEqual(reignBands(1861,1861),[{name:'咸豐',origin:1851,start:1861,end:1861}]);
});
test('regnal years, CE dates and examination designations belong to each dated source',()=>{
  const starts={順治:1644,康熙:1662,雍正:1723,乾隆:1736,嘉慶:1796,道光:1821,咸豐:1851,同治:1862,光緒:1875,宣統:1909};
  const bands=reignBands(1644,1911);
  assert.deepEqual(Object.fromEntries(bands.map(b=>[b.name,b.origin])),starts);
  for(const [i,b] of bands.entries())assert.equal(b.end+1,bands[i+1]?.start??1912);
  for(const r of corpus){
    if(!r.session){
      assert.ok(!r.session_year&&!r.session_kind&&!r.regnal_year&&!r.session_label);
      continue;
    }
    assert.equal(r.session_year,starts[r.session.slice(0,2)]+r.regnal_year-1);
    assert.ok(r.session_label.endsWith(r.session.slice(2)+r.session_kind));
    assert.match(r.session_kind,/科$/);
    assert.equal(r.session.slice(2),'甲乙丙丁戊己庚辛壬癸'[(r.session_year-4)%10]+'子丑寅卯辰巳午未申酉戌亥'[(r.session_year-4)%12]);
  }
  assert.equal(byPerson(find('道光二年壬午恩科會試')).size,231);
  assert.equal(byPerson(find('道光2年 1822 会试')).size,231);
  assert.equal(find('于汧')[0].session_label,'雍正元年癸卯恩科');
  assert.equal(find('高鶚')[0].session_label,'乾隆六十年乙卯恩科');
  assert.equal(find('朱昌頤')[0].session_label,'道光六年丙戌科');
  assert.equal(find('顧鍾泰')[0].session_label,'光緒十六年庚寅科');
  assert.equal(find('恩科 恩貢').length,0);
});
test('volume-one headings follow each individual, including shared and deferred sittings',()=>{
  const jc=inSource(corpus,'jc'), lookup=searchIndex(jc);
  const pair=jc.filter(r=>r.id.startsWith('jc-053-105'));
  assert.deepEqual(pair.map(r=>[r.name,r.session_year,r.exam_type]),
    [['馮汝騤',1883,'會試'],['馮汝蹊',1882,'鄉試']]);
  assert.deepEqual(filterRows(pair,{year:1882}).hits.map(r=>r.name),['馮汝蹊']);
  assert.ok(lookup('潘祖蔭 咸豐二年 會試').some(r=>r.id==='jc-017-129'));
  assert.deepEqual(jc.find(r=>r.id==='jc-017-129').kenian,{page:37,column:5,year:1852});
  assert.equal(jc.filter(r=>r.kenian).length,7751);
  assert.deepEqual(lookup('科份不詳').map(r=>r.name),['武傳習','劉寶書','程嘉勳','毛振揚']);
  assert.equal(filterRows(jc,{year:'unspecified'}).hits.length,4);
  assert.equal(filterRows(jc,{year:'unknown'}).hits.length,2);
  assert.ok(lookup('吳縣 道光 會試').some(r=>r.name==='吳鍾駿'));
  assert.ok(lookup('宣統二年 1910 恩貢').some(r=>r.id==='jc-420-197'));
  assert.ok(lookup('補行 庚子 辛丑').some(r=>r.session_year===1902));
  assert.deepEqual(jc.filter(r=>!r.session).map(r=>r.id),
    ['jc-014-139','jc-060-057-2','jc-383-073','jc-383-079','jc-412-131','jc-414-325']);
});
test('year choices count distinct people across books and follow geography and registration',()=>{
  const {hits,years}=filterRows(rows,{year:'1822'});
  assert.equal(byPerson(hits).size,231);
  assert.equal(years.get('1822'),231);
  assert.equal(years.size,37);
  assert.equal(years.has('unknown'),false);
  assert.ok(filterRows(rows,{year:'1802'}).hits.some(r=>r.name==='卿祖培'));
  const merged=filterRows(rows,{year:[1822,1823]});
  assert.equal(byPerson(merged.hits).size,240);
  const local=filterRows(rows,{geo:['浙江/金華府/東陽縣'],year:[1823]});
  assert.equal(local.years.get('1823'),3);
  assert.equal(local.hits.length,3);
  assert.deepEqual([...filterRows(rows,{ji:['竈籍']}).years],[['1826',1]]);
  assert.equal(filterRows(rows,{year:1822,ji:['竈籍']}).hits.length,0);
});
test('reign totals deduplicate the same person even across exam years',()=>{
  const {reigns,years}=filterRows(corpus,{});
  for(const [group,key] of [[reigns,r=>r.session?.slice(0,2)],[years,r=>String(r.session_year||(r.kenian?'unspecified':r.book_id==='jz'?'pending':'unknown'))]]){
    const keys=new Set(corpus.map(key).filter(Boolean));
    assert.deepEqual(new Set(group.keys()),keys);
    for(const k of keys)
      assert.equal(group.get(k),new Set(corpus.filter(r=>key(r)===k).map(r=>r.person_id)).size);
  }
  const person_id='llp-99999';
  const sample=yearCounts([{person_id,session:'道光壬午',session_year:1822},{person_id,session:'道光癸未',session_year:1823}]);
  assert.equal(sample.reigns.get('道光'),1);
  assert.equal(sample.years.size,2);
  assert.equal(filterRows(rows,{ji:['竈籍']}).reigns.get('道光'),1);
});
test('the catalogue and banner panel share one fresh retry on first load',async t=>{
  const {loadLuli}=await import('../assets/luli.js?test=initial-retry');
  const requests=[];
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    requests.push([url,options.cache]);
    if(requests.length===1)throw new TypeError('Interrupted download');
    return new Response(JSON.stringify([corpus[0]]));
  });
  const [a,b]=await Promise.all([loadLuli(),loadLuli()]);
  assert.equal(a,b);
  assert.deepEqual(a.rows,[corpus[0]]);
  assert.equal(requests.length,2);
  assert.equal(requests[0][0].pathname,requests[1][0].pathname);
  assert.ok(requests[1][0].searchParams.has('retry'));
  assert.equal(requests[1][1],'reload');
});
test('new people and additional witnesses update the index without manual counts',async t=>{
  const {loadLuli}=await import('../assets/luli.js');
  const seed=corpus.find(r=>r.name==='朱昌頤');
  const copy={...seed,id:'extra-001-001'};
  const added={...copy,id:'extra-001-002',person_id:'llp-99999',name:'試錄'};
  let data=[seed];
  t.mock.method(globalThis,'fetch',async()=>new Response(JSON.stringify(data)));
  const initial=await loadLuli();
  assert.equal(await loadLuli(true),initial);
  data.push(copy,added);
  const next=await loadLuli(true);
  assert.equal(next.find('試錄').length,1);
  const {addresses,years,reigns,options}=filterRows(next.rows,{});
  assert.equal(addresses[0].people,2);
  assert.equal(new Map(options.ji).get('竈籍'),2);
  assert.equal(years.get('1826'),2);
  assert.equal(reigns.get('道光'),2);
  data=[];
  await assert.rejects(loadLuli(true));
  assert.equal(await loadLuli(),next);
});
test('new volumes retain printed forms, supplied geography and distinct registrations',()=>{
  const batch=corpus.filter(r=>r.book_id==='jc'&&[8,9,10].includes(r.volume));
  const lookup=searchIndex(batch);
  assert.deepEqual([8,9,10].map(v=>inSource(batch,'jc',v).length),[21,24,23]);
  assert.deepEqual(lookup('卫籍').map(r=>r.name),['金儲英','王璪']);
  assert.deepEqual(filterRows(batch,{ji:'衛籍'}).hits,lookup('weiji'));
  assert.equal(lookup('金儲英')[0].age_text,'年三十四歲');
  assert.equal(lookup('金儲英')[0].birth_year,1796);
  assert.equal(lookup('欥聲 夝舫')[0].name,'吳鍾駿');
  assert.equal(lookup('蒹塘 楸園')[0].name,'吳運樞');
  assert.equal(lookup('何鳴章 文舫')[0].volume,9);
  assert.equal(lookup('派名立材')[0].name,'郭沛霖');
  assert.equal(lookup('遵素 印溪')[0].label,'〔尚氏〕延恒');
  assert.equal(lookup('慧成 秋穀')[0].birth_year,undefined);
  assert.equal(lookup('慶祥')[0].command.office,'署佐領');
  assert.equal(lookup('昌祿')[0].command.has_comparison,true);
  assert.deepEqual(geoPath(lookup('昌祿')[0]),['旗籍','內務府','正黃旗','漢軍']);
  assert.deepEqual(filterRows(batch,{surname:'他他拉'}).hits.map(r=>r.name),['毓科','廣勇','毓檢']);
  const wang=lookup('王啟曾')[0];
  assert.equal(registration(wang,true),'山東登州府蓬萊民籍');
  assert.equal(registration(wang),'山東登州府蓬萊縣民籍');
  assert.equal(lookup('長沙省垣').length,0);
  assert.equal(lookup('長沙省垣','寓居')[0].name,'陳源兗');
});
test('coverage groups volumes by title, excludes samples and counts both brothers',()=>{
  const sample=corpus.filter(r=>r.book_id==='jc'&&[6,11,133].includes(r.volume)||r.book_id==='dg1822');
  const [jc,register]=volumeCoverage(sample);
  assert.equal(jc.total,420);
  assert.equal(jc.complete,false);
  assert.deepEqual(volumeRanges(jc.reviewed),['6','11']);
  assert.deepEqual(volumeRanges(jc.selected),['133']);
  assert.equal(jc.reviewed[0].people.size,21);
  assert.equal(jc.people,41);
  assert.ok(register.complete);
  assert.equal(register.people,231);
  const extra={...sample[0],volume:7};
  const updated=volumeCoverage([...sample,extra])[0];
  assert.deepEqual(volumeRanges(updated.reviewed),['6–7','11']);
  assert.equal(updated.people,jc.people);
  assert.equal(volumeCoverage([{...extra,volume_reviewed:undefined}])[0].reviewed.length,0);
});
test('volume 16 indexes rank and name variants, excluding entries without biographies',()=>{
  const records=inSource(corpus,'jc',16), lookup=searchIndex(records);
  assert.equal(byPerson(records).size,16);
  assert.equal(records.reduce((sum,r)=>sum+r.printed_last-r.printed_first+1,0),134);
  assert.ok(records.every(r=>r.exam_type==='會試'&&r.session_year===1850&&r.session_kind==='科'));
  for(const name of ['徐光第','李信芳']) assert.equal(lookup(name).length,0);
  assert.equal(lookup('原名鋑').length,0);
  for(const name of ['錢鋑','更名鋑','原名寶衡','錢寶衡','錢寶廉','更名寶廉'])
    assert.deepEqual(lookup(name).map(r=>r.name),['錢鋑']);
  for(const q of ['本名方壶','原名壺','方壺','字葆珊','保三'])
    assert.deepEqual(lookup(q).map(r=>r.name),['方葆珊']);
  for(const q of ['縵庭 序十','谢庆云 行十','缦庭'])
    assert.deepEqual(lookup(q).map(r=>[r.name,r.rank_text]),[['謝慶雲','序十']]);
  assert.equal(lookup('庭芷')[0].name,'呂耀斗');
  assert.equal(lookup('爽亭')[0].name,'高欽中');
  assert.equal(lookup('岳世仁')[0].ji,'民籍');
  assert.equal(lookup('完顏氏崇實')[0].command.officer,'積慶');
});
test('volume 11 separates the 1841 special session, printed forms and ancestral places',()=>{
  const records=inSource(corpus,'jc',11),lookup=searchIndex(records);
  assert.equal(byPerson(records).size,20);
  assert.deepEqual([...yearCounts(records).years.entries()].sort(),[['1838',2],['1840',12],['1841',6]]);
  assert.ok(records.every(r=>r.exam_type==='會試'&&r.session_kind===(r.session_year===1841?'恩科':'科')));
  assert.ok(!records.some(r=>[43,133,329].includes(r.printed_first)));
  assert.equal(lookup('蘧盦')[0].session_label,'道光二十一年辛丑恩科');
  assert.equal(lookup('姚光发 蘅塘')[0].label,'〔婁縣〕姚光發');
  assert.equal(lookup('姚光發')[0].ji,'民籍');
  assert.ok(lookup('姚光發')[0].external.some(c=>c.locator.includes('頁177')));
  assert.equal(lookup('徐相')[0].command.officer,'文瑾');
  assert.equal(lookup('健農')[0].birth_year,1809);
  assert.equal(lookup('健農')[0].age_text,'年三十二歲');
  assert.equal(lookup('伯鸾')[0].label,'〔高郵〕高鴻飛');
  assert.equal(lookup('高本仁')[0].xian,undefined);
  assert.equal(lookup('高本仁')[0].label,'〔雲南府〕高本仁');
  assert.equal(lookup('山陰縣').length,0);
  assert.equal(lookup('山陰縣','祖籍')[0].name,'王瑞慶');
  assert.equal(registration(lookup('馮桂芬')[0],true),'江南蘇州府吳縣民籍');
  assert.equal(geoPath(lookup('馮桂芬')[0])[0],'江蘇');
  assert.equal(registration(lookup('吳台朗')[0]),'順天府宛平縣民籍');
  assert.equal(lookup('茬平縣')[0].xian,'茌平縣');
  assert.equal(registration(lookup('茌平縣')[0],true),'山東東昌府茬平縣民籍');
});
test('volume 12 indexes the biography pages, reviewed names and supplied places',()=>{
  const records=inSource(corpus,'jc',12),lookup=searchIndex(records);
  assert.equal(byPerson(records).size,17);
  assert.deepEqual([...yearCounts(records).years.entries()].sort(),[['1841',14],['1844',3]]);
  assert.ok(records.every(r=>r.printed_last<189||r.printed_first>203));
  assert.equal(lookup('藹卿')[0].printed_first,3);
  assert.equal(lookup('菜香')[0].name,'張兆辰');
  assert.equal(lookup('六颿')[0].name,'冼倬邦');
  const wu=lookup('子萊 次平 耘石')[0];
  assert.equal(wu.name,'吳若準');
  assert.equal(registration(wu,true),'浙江錢塘縣民籍');
  assert.equal(registration(wu),'浙江杭州府錢塘縣民籍');
  assert.equal(lookup('夔達')[0].command.officer,'業布冲額');
  const yang=lookup('心如 莘畬 惺予')[0];
  assert.equal(yang.birth_text,'嘉慶丁巳年三月初四日吉時');
  assert.equal(yang.birth_year,1797);
  assert.equal(geoPath(yang)[0],'安徽');
  assert.equal(lookup('嶽臣')[0].session_label,'道光二十四年甲辰科');
});
test('volume 13 redirects the brother and retains register types and names',()=>{
  const records=inSource(corpus,'jc',13),lookup=searchIndex(records);
  assert.equal(byPerson(records).size,16);
  assert.deepEqual([...yearCounts(records).years.entries()].sort(),[['1844',12],['1845',4]]);
  assert.equal(lookup('翕三')[0].name,'溫德宣');
  assert.equal(lookup('憧橋')[0].name,'徐時樑');
  assert.equal(lookup('礪餘')[0].name,'蕭玉銓');
  assert.equal(lookup('慶朋')[0].ji,'商籍');
  assert.equal(lookup('文起').length,0);
  assert.equal(geoPath(lookup('王家璧')[0])[0],'湖北');
  assert.ok(records.every(r=>[79,251,361,367].every(n=>n<r.printed_first||n>r.printed_last)));
});
test('volume 15 has 21 biographies and excludes Lu’s essay',()=>{
  const records=inSource(corpus,'jc',15),lookup=searchIndex(records);
  assert.equal(byPerson(records).size,21);
  assert.deepEqual([...yearCounts(records).years.entries()].sort(),[['1847',18],['1850',3]]);
  assert.ok(records.every(r=>r.volume_reviewed&&r.exam_type==='會試'&&(r.printed_last<371||r.printed_first>371)));
  for(const [query,name] of [['時菴','曹鴻舉'],['學庭','唐壬森'],['鉢堂 薌溪','曹登庸'],['贊國','王肇𢋆'],['春笙','鄒溥霖'],['小黁 筱䑳','李德儀']])
    assert.equal(lookup(query)[0].name,name);
});
test('birth bounds include both endpoints, count people, and preserve source variants',()=>{
  const rows=corpus.filter(r=>!r.short_place&&r.book_id==='jc'&&[416,369,417,121,358,15].includes(r.volume));
  const tang=filterRows(rows,{surname:'湯'}).hits;
  assert.equal(byPerson(tang).size,4);
  assert.ok(tang.every(r=>!r.volume_reviewed));
  const oldest=filterRows(rows,{bornTo:'1793'},'汤衡').hits;
  assert.equal(oldest[0].birth_year,1793);
  assert.match(oldest[0].birth_basis,/嘉慶無癸丑/);
  assert.equal(filterRows(tang,{bornFrom:1794,bornTo:1838}).hits.length,2);
  const son=filterRows(rows,{bornFrom:1865,bornTo:1865},'汤复荪');
  assert.equal(byPerson(son.hits).size,1);
  assert.equal(son.addresses[0].people,1);
  assert.deepEqual(son.hits.map(r=>r.session_year),[1889,1879]);
  assert.equal(new Set(son.hits.map(r=>r.birth_text)).size,2);
  assert.ok(!filterRows(rows,{bornTo:'1900'}).hits.some(r=>!r.birth_year));
});
test('volume 14 counts two brothers separately and three Gong witnesses once',()=>{
  const records=inSource(corpus,'jc',14),lookup=searchIndex(records);
  assert.equal(byPerson(records).size,22);
  assert.equal(records.length,24);
  assert.deepEqual(lookup('慶善').map(r=>r.name),['文頴','文起']);
  assert.equal(lookup('子異')[0].name,'文頴');
  assert.equal(lookup('景韓')[0].name,'文起');
  assert.equal(lookup('蘊山')[0].name,'龐鍾璐');
  assert.equal(lookup('企崖')[0].name,'張脩府');
  assert.equal(lookup('蘊峯')[0].name,'雷崶');
  assert.equal(lookup('雷崶')[0].places.find(p=>p.role==='先世').place,'江西南昌府豐城縣');
  assert.equal(lookup('薩炳阿')[0].birth_text,'八月二十七日吉時');
  assert.equal(lookup('薩炳阿')[0].birth_year,undefined);
  const gong=lookup('貢璜');
  assert.equal(byPerson(gong).size,1);
  assert.deepEqual(gong.map(r=>[r.printed_first,r.birth_year,r.session_year,r.exam_type]),
    [[135,1813,1845,'會試'],[139,1813,undefined,'會試'],[143,1806,1837,'拔貢']]);
  assert.equal(filterRows(gong,{}).addresses[0].people,1);
  assert.equal(yearCounts(gong).reigns.get('道光'),1);
});
test('He Xianheng has two exam records and independent birth readings',()=>{
  const records=corpus.filter(r=>['jc-009-351','jc-133-091'].includes(r.id));
  assert.deepEqual(records.map(r=>[r.exam_type,r.session_year,r.birth_year]),[['會試',1835,1797],['鄉試',1821,1791]]);
  assert.equal(byPerson(records).size,1);
  const {info,variants}=comparePerson(records,registration);
  assert.equal(info.title,'〔婁縣〕何咸亨');
  assert.equal(info.year,null);
  assert.deepEqual([...variants.values()].map(r=>r.birth.slice(-2)),['午時','巳時']);
  const {reigns,years,addresses}=filterRows(records,{});
  assert.equal(reigns.get('道光'),1);
  assert.equal(years.size,2);
  assert.equal(addresses[0].people,1);
});
test('abbreviating a prefecture or subprefecture leaves its filter and original text intact',()=>{
  const find=searchIndex(corpus);
  for(const [name,short,area] of [['于汧','寧海','寧海州'],['林芳','玉環','玉環廳'],['黃初','永北','永北直隸廳'],['何紹基','道州','道州'],['趙家震','解州','解州'],['謝濟世','全州','全州'],['何咸亨','婁縣','婁縣']]){
    const record=find(name+' '+area).find(r=>r.name===name);
    assert.equal(record.label,'〔'+short+'〕'+name);
    assert.ok(registration(record,true).includes(area));
    assert.ok(geoPath(record).includes(area));
  }
});

test('Jiangnan provincial registers keep shared biographies and independent place readings',()=>{
  const index=new Map(corpus.map(r=>[r.id,r]));
  for(const [year,count] of [[1879,122],[1885,126]]){
    const batch=inSource(corpus,'jn'+year);
    assert.equal(batch.length,count);
    assert.equal(byPerson(batch).size,count);
    assert.ok(batch.every(r=>r.exam_type==='鄉試'&&r.session_year===year&&r.exam_district==='江南'
      &&r.scan_part==='full'&&(r.banner||r.xian||r.zhou)&&!r.pdf_path&&!r.source_url));
  }
  const brothers=['jn1879-002-103','jn1879-002-103-2'].map(k=>index.get(k));
  assert.deepEqual(brothers.map(r=>r.name),['于善慶','于受慶']);
  assert.deepEqual(citation(brothers[0]),citation(brothers[1]));
  assert.notEqual(brothers[0].person_id,brothers[1].person_id);
  assert.equal(index.get('jn1885-001-171').label,'〔奈曼〕愛仁');
  assert.equal(index.get('jn1885-001-079').xian,'丹徒縣');
  assert.equal(index.get('jc-173-317').fu,'鎮江府');
  assert.equal(index.get('jc-173-317').xian,undefined);
  assert.equal(index.get('jn1885-001-079').person_id,index.get('jc-173-317').person_id);
});

test('Commons registers preserve identity, degree year, source position and divisions',()=>{
  const index=new Map(corpus.map(r=>[r.id,r]));
  const one=(book,name)=>corpus.find(r=>r.book_id===book&&r.name===name);
  for(const [id,n] of Object.entries({gd1849:64,gd1894:79,gd1903:76,cd1802:257,sx1875:82,jn1783:118,gd1898:41,gd1873:114,sd1651:57,hxb1789:1357})){
    assert.equal(byPerson(inSource(corpus,id)).size,n,id);
  }
  const officials=inSource(corpus,'tongguan').filter(r=>r.book_id!=='bq1881');
  assert.deepEqual(officials,inSource(corpus,'tgjn'));
  assert.deepEqual([1,2,3,4,5,6].map(n=>inSource(officials,'tgjn',n).length),[82,64,84,60,87,92]);
  assert.equal(volumeCoverage(officials)[0].complete,true);
  assert.equal(byPerson(officials).size,469);
  const chen=one('tgjn','陳文烺');
  assert.deepEqual([chen.id,chen.label,chen.xian],['tgjn-001-066','〔昌樂〕陳文烺','昌樂縣']);
  assert.ok(!chen.pending_review);
  const wangKui=one('tgjn','王煥煃');
  assert.deepEqual([wangKui.id,wangKui.label,wangKui.sheng,wangKui.fu,wangKui.xian],
    ['tgjn-004-034','〔錢塘〕王煥煃','浙江','杭州府','錢塘縣']);
  assert.ok(!wangKui.pending_review);
  assert.equal(one('tgjn','王治和').person_id,index.get('jc-140-347').person_id);
  assert.notEqual(one('tgjn','姚德煥').person_id,one('tgjn','姚德彰').person_id);
  assert.equal(one('tgjn','張華書').xian,'宛平縣');
  assert.equal(one('tgjn','張華書').banner,undefined);
  assert.equal(one('tgjn','張華書').places[0].role,'祖籍');
  assert.equal(one('tgjn','朱成熙').degrees[0].year,1837);
  assert.ok(officials.every(r=>!r.session_year&&!r.exam_type));
  assert.deepEqual(one('tgjn','曾國藩').degrees.map(d=>d.year).sort(),[1834,1838]);
  assert.notEqual(one('tgjn','吳士鑑').person_id,index.get('jc-074-197').person_id);
  for(const id of ['jc-105-357','jz-028-047','tgjn-003-085'])assert.equal(index.get(id).zhou,'開州');
  for(const id of ['jc-352-029','jz-071-217','tgjn-003-005'])assert.equal(index.get(id).xian,'貴定縣');
  const court=inSource(corpus,'sd1651');
  assert.ok(court.every(r=>r.exam_type==='同貢廷試'));
  assert.deepEqual(court.flatMap(r=>(r.degrees||[]).filter(d=>d.degree==='拔貢').map(d=>[r.name,d.degree,d.year])),[['王肇敏','拔貢',1648]]);
  assert.equal(degreeHistogram(court).totals.恩貢,14);
  assert.equal(degreeHistogram(court).totals.歲貢,26);
  const tribute=inSource(corpus,'hxb1789');
  assert.equal(tribute.length,1359);
  assert.equal(degreeHistogram(tribute).years.get(1789).拔貢.size,1357);
  for(const name of ['梁天培','譚英']){
    const both=tribute.filter(r=>r.name===name);
    assert.equal(both.length,2);
    assert.equal(byPerson(both).size,1);
  }
  assert.equal(one('hxb1789','胡朝瑺').person_id,one('cd1802','胡朝瑺').person_id);
  assert.equal(one('hxb1789','程桂芳').places[0].district,'歙縣');
  assert.ok(inSource(corpus,'gd1873').every(r=>r.degrees.some(d=>d.degree===r.exam_type&&d.year===1873)));
  const qiu=['gd1873','gd1898'].map(book=>one(book,'邱冠文'));
  assert.equal(byPerson(qiu).size,1);
  assert.deepEqual(qiu.map(r=>r.exam_ranks[0].position),[12,18]);
  assert.deepEqual(qiu.map(r=>r.degrees[0].year),[1873,1873]);
  const late=one('cd1802','吳淞');
  assert.equal(late.session_year,1802);
  assert.equal(late.degrees.find(x=>x.degree==='進士').year,1805);
  assert.equal(one('gd1894','李敦').exam_ranks[0].position,56);
  const brothers=['武人慶','武人道'].map(n=>one('sx1875',n));
  assert.notEqual(brothers[0].person_id,brothers[1].person_id);
  assert.deepEqual(citation(brothers[0]),citation(brothers[1]));
});

test('Banner affiliations never supply a geographic prefix or address',()=>{
  const flags=corpus.filter(r=>r.banner);
  for(const r of flags) {
    assert.ok(!r.short_place && !/[旗]|佐領|管領/.test(r.label),r.id);
    assert.ok(!registration(r).includes(r.banner));
    if(!r.hala&&!r.surname&&!/^〔(宗室|覺羅)〕/.test(r.label))assert.equal(r.label,r.name);
  }
  const row=id=>flags.find(r=>r.id===id);
  assert.equal(row('dg1822-002-076').label,'〔宗室〕受慶');
  assert.equal(geoPath(row('dg1822-002-076'))[1],'宗室');
  assert.ok(searchIndex(flags)('宗室受慶').includes(row('dg1822-002-076')));
  assert.ok(searchIndex(flags)('觉罗普庆').includes(row('dg1822-002-081')));
  assert.equal(row('dg1822-002-076').hala,'愛新覺羅');
  assert.equal(row('jz-026-275').label,'〔宗室〕載宜');
  assert.equal(row('jc-101-359').label,'〔覺羅〕至善');
  assert.equal(row('dg1822-002-081').label,'〔覺羅〕普慶');
  assert.equal(row('dg1822-002-081').name,'覺羅普慶');
  assert.equal(row('jc-014-353').label,'〔伊爾根覺羅〕薩炳阿');
  assert.equal(row('jc-114-187').label,'〔愛辛覺羅〕常壽');
  assert.equal(row('jc-004-035').label,'〔漢軍〕高鶚');
  assert.equal(row('jc-010-363').label,'〔尚氏〕延恒');
  assert.equal(row('jz-091-467').label,'〔章佳〕阿桂');
  assert.equal(row('hxb1789-001-008-2').label,'〔佟佳〕觀音保');
  const stats=filterRows(flags,{geo:['旗籍']});
  for(const [a,b] of [['dg1822-001-037','jz-093-101'],['dg1822-001-046','jz-093-119'],
    ['dg1822-001-061','jz-093-147'],['dg1822-001-086','jz-093-197']]) {
    assert.equal(row(a).person_id,row(b).person_id);
    assert.equal(row(a).label,row(b).label);
  }
  assert.equal(row('hxb1789-001-043-4').label,'岳順');
  assert.equal(row('hxb1789-001-043-4').surname,undefined);
  assert.equal(row('jc-319-273').label,'〔傅察〕善成');
  assert.equal(row('jz-093-147').label,'〔甘氏〕書綸');
  assert.equal(row('jz-091-445').command.office,'管領');
  assert.equal(stats.hits.length,flags.length);
  assert.ok(stats.addresses.every(r=>!r.name.includes('旗')));
  assert.ok(filterRows(flags,{geo:['奉天']}).hits.includes(row('hxb1789-001-008-2')));
});

test('family forms remain searchable without transcribed relatives, column rosters stay private',()=>{
  const ids=new Map(corpus.map(r=>[r.id,r]));
  for(const r of corpus){
    assert.ok(!['dg1832','dg1840'].includes(r.book_id));
    assert.doesNotMatch(JSON.stringify(r),/壬辰科直省鄉試同年齒錄|道光二十年庚子科會試同年齒錄/);
  }
  for(const [v,lo,hi,total] of [[91,1,240,239],[92,239,486,118],[93,77,218,71]]){
    const group=inSource(corpus,'jz',v).filter(r=>r.printed_first>=lo&&r.printed_first<=hi);
    assert.equal(group.length,total);
    assert.ok(group.every(r=>openingPage(r,true).endsWith('-s.webp')));
  }
  assert.equal(byPerson(searchIndex(corpus)('書綸').filter(r=>r.name==='書綸')).size,1);
  assert.equal(ids.get('jz-093-147').person_id,ids.get('dg1822-001-061').person_id);
  assert.deepEqual(corpus.filter(r=>r.name==='延恒').map(r=>r.id),['jc-010-363','jz-010-037']);
});

test('the Nanjing copy keeps its own sequence and the gap before Lin Yu',()=>{
  const copies=inSource(corpus,'jq1802');
  assert.equal(copies.length,255);
  assert.equal(new Set(copies.map(r=>r.same_as)).size,255);
  const originals=inSource(corpus,'cd1802');
  const ids=new Set(copies.map(r=>r.same_as));
  assert.deepEqual(originals.filter(r=>!ids.has(r.id)).map(r=>r.name),['劉德銓','林軒開']);
  assert.equal(groupReprints([...originals,...copies]).length,257);
  assert.equal(copies[0].name,'申啟鑣');
  assert.equal(copies[61].name,'林鈺');
  assert.equal(copies[138].name,'溫秉貞');
  assert.ok(copies.every(r=>r.scan_part==='full'&&r.printed_first===r.printed_last));
  assert.equal(copies.find(r=>r.name==='彭昌運').session_year,1799);
});

test('the 1822 alternate copy cites reordered panels without duplicating biographies',()=>{
  const other=inSource(corpus,'dg1822nlc'),revised=inSource(corpus,'dg1822');
  assert.equal(other.length,106);
  assert.equal(new Set(other.map(r=>r.same_as)).size,106);
  assert.equal(groupReprints([...revised,...other]).length,revised.length);
  assert.equal(other.filter(r=>r.printed_last>r.printed_first).length,15);
  assert.ok(other.every(r=>r.session_year===1822&&r.exam_type==='會試'&&r.same_as.startsWith('dg1822-')));
  assert.equal(other[0].same_as,'dg1822-001-055');
  assert.equal(other[3].same_as,'dg1822-002-033');
  assert.equal(other.at(-1).same_as,'dg1822-002-002');
  assert.equal(other.at(-1).printed_last,131);
  assert.ok(!other.some(r=>r.name==='舒夢齡'));
});

test('reprints point directly to a public source for the same person and exam',()=>{
  const ids=new Map(corpus.map(r=>[r.id,r]));
  for(const r of corpus.filter(r=>r.same_as)){
    const original=ids.get(r.same_as);
    assert.ok(original&&!original.same_as);
    assert.equal(original.person_id,r.person_id);
    for(const key of ['session_year','exam_type']){
      if(['jc-053-241-2','jc-081-083-2'].includes(r.id)){
        assert.equal(original.id,r.id.slice(0,-2));
        assert.equal(original.exam_type,'會試');
        assert.equal(r.exam_type,'鄉試');
        assert.ok(r.session_year<original.session_year);
      }else if(r[key]&&original[key])assert.equal(original[key],r[key]);
    }
  }
  assert.equal(ids.get('jz-093-147').same_as,'dg1822-001-061');
  assert.equal(ids.get('jz-001-001').same_as,'jc-328-283');
  assert.equal(ids.get('jz-004-597').same_as,'jc-026-265');
  assert.equal(ids.get('jz-007-511').same_as,'jc-037-309');
  assert.equal(ids.get('jc-099-323').same_as,'jc-139-139');
  assert.equal(ids.get('jz-032-583').same_as,'jc-139-139');
  assert.equal(ids.get('jc-394-001').same_as,'jc-014-143');
  assert.equal(ids.get('jz-050-319').same_as,undefined);
  assert.equal(ids.get('jz-093-205').name,'姚柬之');
  assert.equal(searchIndex([ids.get('jz-093-205')])('姚棟之').length,0);
});

test('only accepted Xiaoshan names and genuine variants retrieve the corrected person',()=>{
  const ids=new Map(corpus.map(r=>[r.id,r]));
  const find=searchIndex(corpus.filter(r=>r.xian==='蕭山縣'));
  assert.equal(ids.get('jc-249-283').name,'來鳳郊');
  const wang=ids.get('jc-393-333'),lu=ids.get('jc-297-373');
  assert.deepEqual([wang.printed_last,wang.ji,wang.birth_year,wang.rank_text],[338,'民籍',1811,'行一']);
  assert.equal(wang.exam_ranks[0].position,1);
  assert.deepEqual([lu.printed_last,lu.ji,lu.exam_ranks[0].position],[379,'民籍',111]);
  for(const [jc,jz,name,...earlier] of [
    ['jc-028-267','jz-005-329','蔡以瑺','蔡以常','蔡以瑞'],
    ['jc-251-063','jz-081-355','來鳳閶','來凤阊','来凤阊','來鳳閻','來凤阎'],
    ['jc-254-271','jz-082-163','傅賚予','傅箕予'],
    ['jc-257-327','jz-082-505','蔡燕綦','蔡燕棻'],
    ['jc-270-175','jz-085-375','韓啟酉','韓啟西'],
    ['jc-288-189','jz-089-235','顧燿乙','顧耀乙'],
    ['jc-297-373','jz-045-251','陸鍾渭','陸鍾潤'],
    ['jc-303-001','jz-046-015','朱壽枏','朱壽桐'],
    ['jc-393-333','jz-056-011','王憼','王懿'],
  ]){
    assert.equal(ids.get(jz).same_as,jc);
    for(const id of [jc,jz]){
      assert.equal(ids.get(id).name,name);
      assert.equal(ids.get(id).label,'〔蕭山〕'+name);
      assert.ok(!ids.get(id).pending_review);
    }
    for(const query of [name,...earlier]){
      const valid=query===name||['來凤阊','来凤阊','顧耀乙'].includes(query);
      assert.equal(byPerson(find(query)).has(ids.get(jc).person_id),valid,query);
    }
  }
});

test('Wang’s Renhe registration and eight shared pages agree across the two titles',()=>{
  const rows=corpus.filter(r=>['jc-279-177','jz-087-215'].includes(r.id));
  const [jc,jz]=rows;
  assert.equal(jz.same_as,jc.id);
  assert.equal(jz.person_id,jc.person_id);
  assert.equal(jc.exam_ranks[0].position,38);
  assert.equal(jc.birth_year,1860);
  for(const r of rows){
    assert.equal(r.label,'〔仁和〕王爲榦');
    assert.equal(r.ji,'民籍');
    assert.equal(r.fu,'杭州府');
  }
  const find=searchIndex(rows);
  assert.deepEqual([...byPerson(find('王爲榦')).keys()],[jc.person_id]);
  for(const q of ['王爲棟','王為翰'])assert.equal(find(q).length,0);
});

test('Wu’s earlier tribute degree and later provincial rank remain distinct',()=>{
  const rows=corpus.filter(r=>['jc-298-211','jz-100-433'].includes(r.id));
  const [jc,jz]=rows;
  assert.equal(jz.same_as,jc.id);
  assert.ok(rows.every(r=>r.label==='〔海鹽〕吳賡廷'));
  const find=searchIndex(rows);
  assert.equal(find('吳廣廷').length,0);
  for(const q of ['吳賡廷','吴赓廷'])assert.deepEqual([...byPerson(find(q)).keys()],[jc.person_id]);
  assert.equal(jc.exam_ranks[0].position,128);
  const chart=degreeHistogram(rows);
  assert.ok(chart.years.get(1897).拔貢.has(jc.person_id));
  assert.ok(chart.years.get(1902).舉人.has(jc.person_id));
});

test('龔啟芝 and 龔啓芝 identify one person with two sessions and three sources',()=>{
  const rows=corpus.filter(r=>['jc-080-001','jc-267-305','jz-020-021'].includes(r.id));
  const find=searchIndex(rows);
  for(const q of ['龔啟芝','龔啓芝','龚启芝']){
    assert.equal(find(q).length,3);
    assert.deepEqual([...byPerson(find(q)).keys()],['llp-11042']);
  }
  assert.ok(rows.every(r=>r.name==='龔啟芝'&&!r.pending_review));
  assert.equal(rows.find(r=>r.book_id==='jz').same_as,'jc-080-001');
  assert.equal(new Set(rows.map(r=>r.same_as||r.id)).size,2);
  const chart=degreeHistogram(rows);
  assert.equal(chart.years.get(1876).舉人.size,1);
  assert.equal(chart.years.get(1894).進士.size,1);
});

test('韋煐 retains both birth years and distinct examinations after linkage',()=>{
  const rows=corpus.filter(r=>['jc-277-167','jc-399-195','jz-057-127'].includes(r.id));
  const find=searchIndex(rows);
  assert.equal(find('韋煥').length,0);
  for(const q of ['韋煐'])assert.deepEqual([...byPerson(find(q)).keys()],['llp-16687']);
  assert.ok(rows.every(r=>r.name==='韋煐'));
  const [xiang,ba,jz]=rows;
  assert.equal(jz.same_as,ba.id);
  assert.deepEqual([xiang.birth_year,ba.birth_year],[1849,1844]);
  assert.deepEqual([xiang.exam_ranks[0].position,ba.exam_ranks[0].position],[67,1]);
  const chart=degreeHistogram(rows);
  assert.equal(chart.years.get(1885).拔貢.size,1);
  assert.equal(chart.years.get(1888).舉人.size,1);
});

test('張文鷟 has a single 1909 biography under both titles',()=>{
  const rows=corpus.filter(r=>['jc-403-295','jz-058-207'].includes(r.id));
  const [jc,jz]=rows;
  assert.equal(jz.same_as,jc.id);
  assert.ok(rows.every(r=>r.label==='〔東陽〕張文鷟'&&!r.pending_review));
  const find=searchIndex(rows);
  assert.equal(find('張文篤').length,0);
  for(const q of ['張文鷟','晦齋'])assert.deepEqual([...byPerson(find(q)).keys()],[jc.person_id]);
  assert.equal(jc.exam_ranks[0].position,2);
  assert.ok(degreeHistogram(rows).years.get(1909).拔貢.has(jc.person_id));
});

test('both copies of 吳酉書 agree with the first page',()=>{
  const rows=corpus.filter(r=>['jc-419-199','jz-062-559'].includes(r.id));
  const [jc,jz]=rows;
  assert.equal(jz.same_as,jc.id);
  assert.ok(rows.every(r=>r.label==='〔東陽〕吳酉書'&&!r.pending_review));
  const find=searchIndex(rows);
  assert.equal(find('吳西書').length,0);
  for(const q of ['吳酉書','筱山','朝一'])assert.deepEqual([...byPerson(find(q)).keys()],[jc.person_id]);
});

test('a shared index error and a disagreement both need the two original exams',()=>{
  for(const [old,name,hs,xs,jz,year,rank] of [
    ['王絳','王縡','jc-024-159','jc-104-387','jz-004-291',1863,3],
    ['汪鳳漢','汪鳳藻','jc-053-161','jc-116-233','jz-013-045',1883,104],
  ]){
    const rows=corpus.filter(r=>[hs,xs,jz].includes(r.id));
    const [hui,xiang,copy]=rows;
    assert.equal(copy.same_as,hui.id);
    assert.ok(rows.every(r=>r.name===name&&!r.pending_review));
    assert.equal(byPerson(rows).size,1);
    const find=searchIndex(rows);
    assert.equal(find(name).length,3);
    assert.equal(find(old).length,0);
    assert.equal(hui.birth_text,xiang.birth_text);
    assert.equal(hui.exam_ranks[0].position,rank);
    assert.equal(xiang.exam_ranks[0].position,2);
    const chart=degreeHistogram(rows);
    assert.ok(chart.years.get(year-1).舉人.has(hui.person_id));
    assert.ok(chart.years.get(year).進士.has(hui.person_id));
  }
});

test('check agreeing indexes against the exam leaves without merging namesakes',()=>{
  for(const [jc,jz,name,old,xian,rank] of [
    ['jc-040-257','jz-008-379','黃瀠之','黃潔之','善化縣',179],
    ['jc-142-159','jz-033-505','王希鏊','王希鑑','吳江縣',39],
    ['jc-210-139','jz-074-169','周大賚','周大贊','蓬萊縣',42],
    ['jc-339-025','jz-069-097','梁繼會','梁繼曾','長樂縣',89],
  ]){
    const rows=corpus.filter(r=>[jc,jz].includes(r.id));
    assert.equal(rows[1].same_as,jc);
    assert.ok(rows.every(r=>r.name===name&&r.xian===xian));
    assert.equal(rows[0].exam_ranks[0].position,rank);
    assert.equal(searchIndex(rows)(old).length,0);
  }
  assert.equal(byPerson(corpus.filter(r=>r.name==='王希鏊')).size,2);
});

test('provincial exams use individual directory headings even for reviewed years and shared sheets',()=>{
  const exams=corpus.filter(r=>r.book_id==='jc'&&['鄉試','武鄉試'].includes(r.exam_type));
  assert.ok(exams.length>4800 && exams.every(r=>r.exam_district&&r.kenian));
  const byId=new Map(corpus.map(r=>[r.id,r]));
  for(const [id,place] of [['jc-121-365','順天'],['jc-358-293','江南'],['jc-133-091','江南'],
        ['jc-139-151','順天'],['jc-139-151-2','江南']]){
    assert.equal(byId.get(id).exam_district,place);
  }
  const earlier=byId.get('jc-009-135').exam_ranks.filter(x=>x.stage==='鄉試');
  assert.deepEqual(earlier.map(r=>[r.year,r.district]),[[1828,undefined],[1831,'順天']]);
  assert.match(earlier[1].note,/科年目錄第一冊頁95人名第11欄/);
  const zhu=byId.get('jc-007-321').exam_ranks.find(r=>r.stage==='鄉試');
  assert.equal(zhu.label,'江南鄉試第70名');
  assert.match(zhu.note,/第21欄/);
});

test('沈巍皆 has a Jiangnan provincial first place and a separate later metropolitan paper',()=>{
  const rows=corpus.filter(r=>['jc-006-031','jc-132-001','jz-009-113'].includes(r.id));
  const [hui,xiang,copy]=rows;
  assert.equal(copy.same_as,hui.id);
  assert.ok(rows.every(r=>r.label==='〔六安〕沈巍皆'&&r.zhou==='直隸六安州'&&!r.xian));
  assert.equal(byPerson(rows).size,1);
  assert.deepEqual([xiang.birth_year,hui.birth_year],[1784,1787]);
  assert.equal(xiang.exam_district,'江南');
  assert.equal(hui.exam_ranks.find(x=>x.stage==='鄉試').label,'江南鄉試第1名');
  assert.equal(searchIndex(rows)('沈魏皆').length,0);
});

test('volume 30 directory pointers are stable while citations follow the physical openings',()=>{
  const rows=new Map(corpus.map(r=>[r.id,r]));
  const x=rows.get('jc-030-295'),h=rows.get('jc-030-319');
  assert.deepEqual([x.label,x.printed_first,x.printed_last,x.supplement_pages,x.command.officer],
    ['〔他塔拉〕馨德',259,265,[281],'裕光']);
  assert.ok(!x.xian&&!x.ji&&!x.short_place);
  assert.deepEqual(x.exam_ranks.map(r=>[r.page,r.label]),[[265,'會試第102名'],[281,'順天鄉試第96名']]);
  assert.deepEqual([h.label,h.printed_first,h.printed_last,h.ji,h.exam_ranks[0].position],
    ['〔吳縣〕皇甫治',297,305,'民籍',106]);
  assert.notEqual(h.person_id,x.person_id);
  assert.equal(h.person_id,rows.get('jc-142-135').person_id);
  assert.deepEqual([h.birth_year,rows.get('jc-142-135').birth_year],[1826,1818]);
  for(const [r,id] of [[x,'jz-005-605'],[h,'jz-006-001']]){
    assert.equal(rows.get(id).same_as,r.id);
    assert.equal(rows.get(id).person_id,r.person_id);
    assert.equal(openingPage(r).split('/').at(-1),r.id.slice(-3)+'.webp');
  }
});
test('Suzhou corrections apply to the matching witnesses and exclude erroneous index readings',()=>{
  for(const [name,old,ids] of [
    ['鄒福保','鄭福保',['jc-058-179','jc-168-097','jz-014-135']],
    ['王咸熙','王威熙',['jc-153-419','jz-100-329']],
    ['石鴻翥','石鴻壽',['jc-149-157','jz-035-279']],
    ['許賡颺','許廣勳',['jc-144-079','jz-034-197']],
    ['蔣嘉棫','蔣嘉樾',['jc-140-319','jz-033-283']],
    ['沈曰富','沈日富',['jc-136-381','jz-032-311']],
    ['張茂鏞','張茂鋪',['jc-124-091','jz-025-469']],
    ['王拱裳','王拱棠',['jc-114-095','jz-030-017']],
    ['潘昌煦','潘昌照',['jc-087-417','jc-190-389','jz-022-121']],
    ['吳大澂','吳大澈',['jc-028-273','jz-099-147']],
    ['彭世襄','彭世褒',['jc-089-345','jz-022-415']],
    ['彭泰士','彭秉士',['jc-086-285','jc-169-373','jz-021-477']],
    ['徐鋆','徐望',['jc-079-271','jc-187-027','jz-019-549']],
    ['彭諟庠','彭詮庠',['jc-074-183','jz-018-325']],
    ['顧厚焜','顧厚煜',['jc-055-391','jc-113-001','jz-013-409']],
    ['張頡輔','張頌輔',['jc-066-143','jc-116-437','jz-016-245']],
    ['汪朝棨','汪朝榮',['jc-020-163','jc-140-151','jz-003-353']],
    ['陳倬','陳偉',['jc-021-107','jz-003-457']],
  ]){
    const rows=corpus.filter(r=>ids.includes(r.id));
    assert.equal(rows.length,ids.length);
    assert.ok(rows.every(r=>r.name===name));
    assert.equal(byPerson(rows).size,1);
    assert.equal(searchIndex(rows)(old).length,0,old);
    assert.equal(rows.at(-1).same_as,ids[0]);
    if(name==='鄒福保'){
      assert.ok(rows.every(r=>r.surname==='鄒'));
      assert.equal(filterRows(rows,{surname:'鄭'}).hits.length,0);
      assert.equal(filterRows(rows,{surname:'鄒'}).hits.length,3);
    }
    if(name==='王咸熙')assert.equal(rows[0].exam_ranks[0].label,'江南鄉試第199名');
    if(name==='石鴻翥'){
      assert.equal(rows[0].exam_ranks[0].label,'江南鄉試第233名');
      assert.equal(searchIndex(rows)('石禮衡').length,2);
    }
    if(name==='許賡颺'){
      assert.equal(rows[0].exam_ranks[0].label,'江南鄉試第117名');
      assert.equal(searchIndex(rows)('許廣颺').length,0);
      for(const q of ['许赓飏','許玉樣'])assert.ok(searchIndex(rows)(q).length,q);
    }
    if(name==='蔣嘉棫')assert.equal(rows[0].exam_ranks[0].label,'江南鄉試第101名');
    if(name==='沈曰富'){
      assert.ok(rows.every(r=>r.xian==='吳江縣'&&r.ji==='民籍'));
      assert.equal(rows[0].exam_ranks[0].label,'江南鄉試第7名');
    }
    if(name==='張茂鏞'){
      assert.equal(rows[0].exam_ranks[0].label,'順天鄉試第183名');
      assert.equal(rows[0].birth_text,'同治二年十一月二十四日吉時生');
      assert.equal(rows[0].birth_year,1863);
    }
    if(name==='王拱裳')assert.equal(rows[0].exam_ranks[0].label,'順天鄉試第73名');
    if(name==='吳大澂')assert.notEqual(rows[0].person_id,corpus.find(r=>r.id==='jc-144-419').person_id);
    if(name==='徐鋆'){
      assert.equal(searchIndex(rows)('徐廷銜').length,2);
      for(const r of rows.slice(0,2))assert.ok(r.names.some(n=>n.kind==='譜名'&&n.form==='廷銜'));
    }
    if(name==='彭諟庠'){
      assert.equal(rows[0].session_year,1892);
      assert.equal(rows[0].exam_ranks[0].position,29);
      assert.equal(rows[0].degrees.find(d=>d.degree==='進士').year,1894);
    }
    if(name==='張頡輔'){
      assert.ok(searchIndex(rows)('福駿').length);
      assert.ok(searchIndex(rows)('陽湖縣','祖籍').length);
    }
  }
  for(const id of ['jc-263-099','jc-396-415'])assert.equal(corpus.find(r=>r.id===id).name,'陳偉');
  assert.notEqual(corpus.find(r=>r.id==='jc-335-177').person_id,corpus.find(r=>r.id==='jc-021-107').person_id);
});

test('keep correction history private and permit accepted character variants',()=>{
  assert.ok(corpus.every(r=>r.names.every(n=>!['舊索引作','索引初錄作'].includes(n.kind))));
  const tao=corpus.find(r=>r.id==='jc-178-211');
  assert.equal(tao.name,'陶惟坻');
  assert.equal(tao.exam_ranks[0].label,'江南鄉試第96名');
  const copies=corpus.filter(r=>r.person_id===tao.person_id);
  assert.deepEqual(copies.map(r=>r.id),['jc-178-211','jz-044-205']);
  assert.ok(copies.every(r=>r.name===tao.name&&!r.pending_review));
  for(const wrong of ['陶惟垣','陶惟珉'])assert.equal(searchIndex(copies)(wrong).length,0);
  const xiao=corpus.filter(r=>r.person_id==='llp-11321');
  const lookup=searchIndex(xiao);
  assert.deepEqual(lookup('蕭銘卣').map(r=>r.id).sort(),['dw1835-001-020-2','jc-097-177','jz-026-115']);
  assert.ok(xiao.every(r=>r.name==='蕭銘卣'&&r.label==='〔福山〕蕭銘卣'&&!r.pending_review));
  for(const wrong of ['蕭銘白','蕭銘占'])assert.equal(lookup(wrong).length,0);
  assert.ok(!corpus.some(r=>r.person_id==='llp-14671'));
  for(const [id,place,name,prior,ids,years] of [
    ['llp-10064','仁和','徐爾麐','徐爾馨 徐爾賡',['jc-021-077','jz-003-451']],
    ['llp-10292','仁和','孫汝贊','孫汝寶',['jc-032-369','jz-006-349']],
    ['llp-10367','錢塘','諸可炘','諸可忻',['jc-036-357','jz-007-361']],
    ['llp-10426','仁和','馮崧生','馮松生',['jc-040-001','jz-099-203']],
    ['llp-10861','仁和','姚文倬','姚文偉',['jc-067-403','jc-278-375','jz-016-501','gx1890h-002-303'],[1890,1889]],
    ['llp-10981','仁和','吳寶鎔','吳寶銘',['jc-075-259','jc-272-259','jz-018-531'],[1892,1885]],
    ['llp-11151','仁和','陸懋勳','陸懋勛',['jc-087-145','jc-279-201','jz-022-013'],[1898,1889]],
    ['llp-11206','錢塘','樓思誥','樓思詰',['jc-090-461','jz-023-001']],
    ['llp-13837','錢塘','吳敬羲','吳敬義',['jc-237-227','jz-079-181','dw1835-001-139-3']],
    ['llp-13889','仁和','周日旿','周日昕',['jc-240-041']],
    ['llp-13999','錢塘','王錞','王錚',['jc-245-193']],
    ['llp-14012','仁和','魏大縉','魏大綸',['jc-246-109']],
    ['llp-14049','錢塘','陳銛','陳鈺',['jc-247-359','jz-080-545']],
    ['llp-14065','錢塘','張蔭榘','張蔭渠',['jc-248-205','jz-081-039']],
    ['llp-14307','仁和','錢錫寀','錢錫采',['jc-259-267','jz-083-131']],
    ['llp-14351','仁和','姚槱','姚標',['jc-261-311','jz-083-391']],
    ['llp-14729','仁和','朱作棨','朱作榮 朱作棠',['jc-282-397','jz-088-067']],
    ['llp-14735','錢塘','魏汝駉','魏汝駟',['jc-283-131','jz-088-109']],
    ['llp-14952','仁和','許寶蘅','許寶衡',['jc-296-319']],
    ['llp-15044','仁和','高欒','高樂',['jc-302-377','jz-046-007']],
    ['llp-10066','宜興','崔迺翬','崔迺翊 崔迺翟',['jc-021-113','jz-003-463']],
    ['llp-10158','無錫','朱福基','宋福基',['jc-026-197','jz-004-579']],
    ['llp-10236','江陰','徐文泂','徐文洵',['jc-030-045','jz-005-541']],
    ['llp-10371','陽湖','馮光遹','馮光遷 馮光適',['jc-037-087','jc-109-079','jz-007-429'],[1874,1870]],
    ['llp-11284','邱縣','宋培之','朱培之',['jc-095-355','jz-023-581']],
    ['llp-11314','陽湖','呂佶孫','呂佑孫 呂信孫',['jc-097-067','jz-026-065','dw1835-001-011-2']],
    ['llp-11424','無錫','嵇有慶','稅有慶 稽有慶',['jc-105-137','jz-027-557']],
    ['llp-11541','無錫','薛福庚','薛福辰',['jc-112-001','jz-029-311']],
    ['llp-11716','無錫','楊壽棫','楊壽楠 楊壽樾',['jc-123-251','jz-025-365']],
    ['llp-11950','陽湖','莊縉度','莊緒度 莊績度',['jc-136-009','jz-032-199','dw1835-001-094-4']],
    ['llp-15877','陽湖','管貽萼','管貽尊',['jc-353-339','jz-046-105','dw1835-001-068-4']],
    ['llp-12085','武進','陳亮疇','陳亮曦',['jc-141-403','jz-033-431']],
    ['llp-12102','無錫','陳熭之','陳慧之 陳荽之',['jc-142-271','jz-033-547']],
    ['llp-12175','金匱','錢福煒','錢福煇',['jc-145-381','jz-034-451']],
    ['llp-12177','江陰','祝譽彬','祝毓彬 祝舉彬',['jc-145-417','jz-034-459']],
    ['llp-12418','江陰','魏賡元','魏廣元',['jc-156-123','jz-037-327']],
    ['llp-12450','無錫','楊楫','楊桓',['jc-157-187','jz-037-575']],
    ['llp-12513','宜興','蔣萼','蔣尊',['jc-160-307','jz-038-441']],
  ]){
    const records=corpus.filter(r=>r.person_id===id);
    const find=searchIndex(records,{includeKin:false});
    const expected=[...ids,...records.filter(r=>titleOnly.has(r.book_id)&&!ids.includes(r.id)).map(r=>r.id)];
    assert.deepEqual(records.map(r=>r.id),expected,name);
    assert.deepEqual(find(name).map(r=>r.id),expected,name);
    for(const r of records){
      assert.equal(r.name,name);
      assert.equal(r.label,'〔'+place+'〕'+name);
      if(id==='llp-11424')assert.equal(r.surname,'嵇');
      if(r.book_id==='jz')assert.equal(r.same_as,ids[0]);
      // The provincial volume still has a separate page-boundary flag.
      if(r.id!=='jc-279-201')assert.ok(!r.pending_review,r.id);
    }
    if(years)assert.deepEqual(records.slice(0,2).map(r=>[r.session_year,r.exam_type]),
      [[years[0],'會試'],[years[1],'鄉試']]);
    for(const wrong of prior.split(' '))assert.equal(find(wrong).length,0,wrong);
  }
  const shang=corpus.find(r=>r.id==='jz-091-026');
  assert.equal(searchIndex([shang])('尚沖翰').length,1);
  const namesakes=corpus.filter(r=>r.name==='陳偉'||r.id==='jc-021-107');
  assert.deepEqual(searchIndex(namesakes)('陳偉').map(r=>r.id),namesakes.filter(r=>r.name==='陳偉').map(r=>r.id));
});

test('Qing registers keep distinct sessions, martial examinations, banner identities and parallel editions',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const sx=inSource(corpus,'shx1651'),kx=inSource(corpus,'kx1682');
  const yz=inSource(corpus,'yz1735'),gd=inSource(corpus,'gdw1861');
  assert.deepEqual([sx.length,kx.length,yz.length,gd.length],[91,151,101,173]);
  assert.equal(new Set(sx.map(r=>r.person_id)).size,91);
  assert.equal(item('shx1651-001-008-2').xian,'富平縣');
  const late=item('kx1682-001-008-2');
  assert.equal(late.session_year,1682);
  assert.equal(late.degrees.find(x=>x.degree==='進士').year,1685);
  assert.equal(item('kx1682-001-040-2').degrees.find(x=>x.degree==='進士').year,1688);
  assert.ok(!item('kx1682-001-062-2').degrees?.some(x=>x.degree==='進士'));
  assert.ok(gd.every(r=>r.exam_type==='武鄉試'&&!r.degrees?.some(d=>d.degree==='舉人')));
  assert.equal(gd.filter(r=>r.banner&&!r.sheng&&!r.xian).length,15);
  assert.equal(garrison(item('gdw1861-001-007-2')),'廣州');
  assert.equal(garrison(item('gdw1861-001-052-2')),'廣東');
  assert.ok(yz.every(r=>bookLabel(r).startsWith('1734–1735 ')));
  assert.equal(item('yz1735-001-002').session_year,undefined);
  assert.equal(item('jz-091-247').same_as,'yz1735-001-005');
  assert.equal(item('jz-091-247').xian,'陽穀縣');
  assert.equal(item('jz-091-287').name,'王兆鵬');
  for(const form of ['王曰賡','王曰𢋫','王曰赓'])assert.equal(searchIndex(yz)(form)[0].name,'王曰𢋫');
  assert.equal(searchIndex(yz)('王日賡').length,0);
  assert.equal(item('yz1735-001-101').degrees.find(x=>x.degree==='進士').palace,'殿試二甲第21名');
  assert.equal(item('dw1835-001-021-4').name,'陳勃');
  assert.equal(searchIndex(inSource(corpus,'dc1844'))('延曼')[0].name,'辛本梴');
});

test('1889 Yunnan uses the cyclical year on the title and includes only the 62 complete family forms',()=>{
  const rows=inSource(corpus,'yn1889');
  assert.equal(rows.length,62);
  assert.equal(new Set(rows.map(r=>r.person_id)).size,62);
  assert.ok(rows.every(r=>r.exam_type==='鄉試' && r.exam_district==='雲南' &&
    r.session_year===1889 && r.session_label==='光緒十五年己丑恩科'));
  assert.equal(new Set(rows.map(r=>r.exam_ranks[0].position)).size,62);
  assert.equal(rows.find(r=>r.name==='楊實').exam_ranks[0].position,1);
  assert.equal(rows.find(r=>r.name==='李潤堉').xian,'太和縣');
  assert.equal(rows.find(r=>r.name==='王秉鈞').xian,'昆明縣');
  assert.equal(rows.find(r=>r.name==='周暐').xian,'麗江縣');
  assert.equal(rows.find(r=>r.name==='李懷忠').places[0].district,'上元縣');
  assert.equal(rows.find(r=>r.name==='趙鶴齡').person_id,corpus.find(r=>r.id==='jc-084-045').person_id);
});

test('the 1819 metropolitan register counts one exposure per biography and separates delayed palace exams',()=>{
  const rows=inSource(corpus,'jq1819');
  assert.deepEqual([1,2].map(v=>rows.filter(r=>r.volume===v).length),[113,118]);
  assert.equal(new Set(rows.map(r=>r.person_id)).size,231);
  assert.ok(rows.every(r=>r.exam_type==='會試'&&r.session_year===1819&&r.session_kind==='恩科'));
  assert.equal(rows.filter(r=>r.name==='席光縉').length,1);
  assert.equal(rows.at(-1).printed_last,119);
  const person=name=>corpus.filter(r=>r.person_id===rows.find(r=>r.name===name).person_id);
  for(const [name,year] of [['張枋',1820],['史積新',1822],['鄭允修',1822]]){
    const degrees=person(name).flatMap(r=>r.degrees||[]).filter(d=>d.degree==='進士');
    assert.deepEqual(new Set(degrees.map(d=>d.year)),new Set([year]));
  }
  assert.ok(person('沈彥方').some(r=>r.name==='沈福清'));
});

test('1816 provincial rolls distinguish supplementary sections and respect source-specific names and places',()=>{
  const rows=corpus.filter(r=>r.book_id==='jq1816');
  assert.ok(rows.length>=786);
  assert.ok(rows.every(r=>r.session_year===1816&&r.exam_type==='鄉試'&&r.scan_part==='column'));
  assert.deepEqual(new Set(rows.map(r=>r.exam_district)),new Set(['順天','江南','江西','浙江','福建','湖北']));
  const item=id=>corpus.find(r=>r.id===id);
  const passed=id=>!!item('jq1816-001-'+id).degrees?.some(d=>d.year===1816&&d.degree==='舉人');
  for(const id of ['047','075-6','097','114-4','134','146-5'])assert.ok(passed(id),id);
  for(const id of ['047-3','076-2','076-4','114-6','134-3','147-2'])assert.ok(!passed(id),id);
  assert.equal(item('jq1816-001-076-4').label,'〔婺源〕王延鎬');
  assert.equal(item('jq1816-001-016-4').name,'盧籥南');
  assert.equal(item('jq1816-001-017').name,'郭大釐');
  assert.equal(item('jq1816-001-043').name,'李希曾');
  assert.equal(item('jq1816-001-043').person_id,item('dg1822-002-114').person_id);
  assert.equal(item('jq1816-001-004-5').label,'〔宗室〕成朗');
  assert.equal(item('jq1816-001-011-2').person_id,item('dg1822-001-125').person_id);
  assert.ok(item('jq1816-001-011-2').names.some(n=>n.kind==='更名'&&n.form==='潤'));
  assert.equal(item('jq1816-001-032-5').person_id,item('jc-094-113').person_id);
  assert.equal(item('jq1816-001-032-5').xian,'青浦縣');
  assert.equal(item('jc-094-113').xian,'上海縣');
  assert.notEqual(item('jq1816-001-026-2').person_id,item('jq1816-001-042-2').person_id);
  assert.ok(item('jq1816-001-111-6').degrees.some(d=>d.year===1820&&d.degree==='進士'));
});

test('1844 mixed rolls use the district lists and preserve changed names across sources',()=>{
  const rows=corpus.filter(r=>r.book_id==='dc1844');
  assert.ok(rows.length>=1386);
  assert.equal(new Set(rows.map(r=>r.exam_district)).size,16);
  assert.ok(rows.every(r=>r.session_year===1844&&r.session_kind==='恩科'&&r.volume>1));
  const passed=r=>!!r.degrees?.some(d=>d.year===1844&&d.degree==='舉人');
  const item=id=>corpus.find(r=>r.id===id);
  assert.ok(!passed(item('dc1844-002-004')));
  assert.ok(passed(item('dc1844-002-004-2')));
  assert.ok(!passed(item('dc1844-003-022-6')));
  assert.equal(item('dc1844-003-049').person_id,item('dc1844-003-051-5').person_id);
  for(const ids of [['dc1844-003-038','jc-241-337','jc-014-311','jz-079-449'],
      ['dc1844-003-036-4','jc-018-021'],['dc1844-002-043-5','jc-099-265','jz-026-395']]){
    assert.equal(new Set(ids.map(id=>item(id).person_id)).size,1);
  }
  for(const id of ['dc1844-002-043-5','jc-099-265','jz-026-395'])assert.equal(item(id).name,'陳家𨧨');
  const cao=corpus.filter(r=>r.person_id===item('dc1844-002-021-6').person_id);
  assert.deepEqual(new Set(cao.flatMap(r=>r.degrees||[]).map(d=>d.year+d.degree)),
    new Set(['1837拔貢','1844舉人','1847進士']));
});

test('1835 provincial family forms separate the supplementary rolls and keep later degrees',()=>{
  const rows=corpus.filter(r=>r.book_id==='dw1835');
  assert.ok(rows.length>=1186);
  assert.equal(new Set(rows.map(r=>r.person_id)).size,rows.length);
  assert.equal(new Set(rows.map(r=>r.exam_district)).size,11);
  const passed=r=>r.degrees?.some(d=>d.year===1835&&d.degree==='舉人')||false;
  for(const [i,col] of [[64,1],[105,1],[134,3],[163,1],[192,1],[210,1],[225,1],[247,1],[269,1],[289,1],[309,1]]){
    const boundary='dw1835-001-'+String(i).padStart(3,'0')+(col===1?'':'-'+col);
    const index=rows.findIndex(r=>r.id===boundary);
    assert.ok(index>0,boundary);
    assert.ok(passed(rows[index-1]),boundary);
    assert.ok(!passed(rows[index]),boundary);
  }
  const zhu=rows.find(r=>r.name==='朱履恒');
  assert.equal(zhu.person_id,corpus.find(r=>r.id==='tgjn-001-021').person_id);
  assert.deepEqual(zhu.degrees.map(d=>[d.degree,d.year]),[['副貢',1835],['舉人',1839]]);
  assert.ok(rows.every(r=>r.printed_first!==168));
  assert.equal(rows.find(r=>r.name==='王文勳').xian,'懷遠縣');
  assert.equal(rows.find(r=>r.name==='祥恩').command.officer,'慶麟');
});

test('the three Wu Renjie witnesses share an identity, with the ancestral county kept distinct',()=>{
  const witnesses=corpus.filter(r=>r.person_id==='llp-10176');
  assert.deepEqual(witnesses.map(r=>r.id).sort(),['jc-027-171','jz-005-119','tz1865h-003-313']);
  assert.ok(witnesses.every(r=>r.label==='〔震澤〕吳仁傑' && r.ji==='民籍'));
  const original=witnesses.find(r=>!r.same_as);
  assert.equal(original.id,'jc-027-171');
  assert.ok(witnesses.every(r=>r===original||r.same_as===original.id));
  assert.ok(original.relations.some(r=>r.name==='吳山' && r.posthumous==='忠襄' && r.short_place==='吳江'));
  assert.ok(original.relations.some(r=>r.name==='龐鍾璐' && r.relation==='繼聘龐氏之胞兄'));
});

test('kin links keep natal brothers and relatives by marriage separate from namesakes',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const older=item('xf1856-001-025'),younger=item('xf1859c-004-099'),zhang=item('dc1844-003-085-3');
  assert.ok(older.relations.some(r=>r.id===younger.person_id&&r.relation==='胞弟'));
  assert.ok(younger.relations.some(r=>r.id===older.person_id&&r.relation==='本生胞兄'));
  assert.equal(zhang.name,'張永瑢');
  assert.ok(younger.relations.some(r=>r.id===zhang.person_id&&r.relation==='繼妻張氏之胞兄'&&r.degrees.some(d=>d.year===1844&&d.degree==='舉人')));
  assert.ok(!item('jc-015-249').relations.some(r=>r.id===older.person_id));
});

test('separate palace years and variant births survive the register cross-check',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  for(const [id,session,palace] of [['jc-013-259',1844,1845],['jc-014-067',1845,1847]]){
    const r=item(id);
    assert.equal(r.session_year,session);
    assert.equal(r.exam_ranks.find(x=>x.stage==='會試').year,session);
    assert.equal(r.exam_ranks.find(x=>x.stage==='殿試').year,palace);
    assert.equal(r.degrees.find(x=>x.degree==='進士').year,palace);
  }
  assert.deepEqual(['jc-013-259','dg1844h-004-225'].map(i=>item(i).birth_year),[1824,1827]);
  assert.equal(item('dc1844-003-089').person_id,item('tz1871h-001-166').person_id);
  assert.ok(item('dc1844-003-089').degrees.some(d=>d.year===1871&&d.degree==='進士'));
  assert.equal(item('dg1835h-002-037').person_id,item('dg1835c-001-049').person_id);
  assert.deepEqual(item('dg1835h-002-037').schools[0].names,['福州府學']);
});

test('a corroborated father links across registers and namesakes keep distinct degrees',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const son=item('jc-110-289'),father=item('dc1844-003-086-2');
  assert.equal(son.name,'杜酉峯');
  assert.equal(item('jz-029-105').same_as,son.id);
  assert.ok(son.relations.some(r=>r.id===father.person_id&&r.relation==='父'));
  assert.deepEqual(item('jc-013-195').relations.filter(r=>r.name==='方玉達'&&r.degrees.some(d=>d.year===1821)).map(r=>r.relation),['嫡堂伯叔祖']);
});

test('multiple kin paths and repeated secondary listings stay with one person',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const w=item('jc-013-305');
  assert.deepEqual(w.relations.find(r=>r.name==='王追皋').degrees.map(d=>[d.degree,d.year]),
    [['副榜',1591],['副榜',1603],['副榜',1606]]);
  assert.equal(w.relations.find(r=>r.name==='王廷瞻').posthumous,'端簡');
  const yan=item('jc-014-067').relations.filter(r=>r.name==='陳燕');
  assert.equal(yan.length,1);
  assert.deepEqual(new Set(yan[0].relation.split('、')),new Set(['繼曾祖母陳氏之胞姪','母陳氏之父']));
  const father=item('dc1844-004-005-5'),son=item('jc-035-345');
  assert.ok(father.relations.some(r=>r.id===son.person_id&&r.relation==='子'));
  assert.ok(son.relations.some(r=>r.id===father.person_id&&r.relation==='父'));
});

test('shared family text can accompany a distinct provincial witness',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  assert.equal(item('tz1868h-001-056').same_as,'jc-029-377');
  const provincial=item('jc-107-209');
  assert.equal(provincial.person_id,item('jc-029-377').person_id);
  assert.ok(!provincial.same_as);
  assert.equal(provincial.ji,'民籍');
  assert.deepEqual(item('dw1835-001-108').assignment,{wording:'翰林院庶吉士',locator:'影像108（本人欄）'});
  assert.deepEqual(item('jq1819-002-077').degrees.map(d=>d.year),[1810,1819]);
  assert.equal(item('jq1819-002-077').assignment.wording,'欽點庶吉士散館改吏部主事');
  assert.equal(item('hxb1789-003-029-2').name,'劉毓爌');
  assert.equal(item('dc1844-004-007-4').xian,'壽張縣');
});

test('the Huating marriage links carry both roles for the same degree holder',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const ni=item('jc-138-119'),wang=item('jc-131-275'),father=item('jc-369-169');
  const links=ni.relations.filter(r=>r.id===wang.person_id);
  assert.equal(links.length,1);
  assert.deepEqual(new Set(links[0].relation.split('、')),new Set(['妻王氏之父','母王氏之胞弟']));
  assert.ok(wang.relations.some(r=>r.id===father.person_id&&r.relation==='父'));
  assert.ok(ni.relations.some(r=>r.id===father.person_id&&r.relation==='母王氏之父'));
  assert.ok(item('jc-014-377').relations.some(r=>r.id===ni.person_id&&r.relation==='三女所字之父'));
  assert.ok(ni.founders.some(f=>f.heading==='遷松始祖'&&f.name==='倪昇'));
  assert.deepEqual(wang.exam_ranks.map(r=>r.stage),['鄉試']);
});

test('appointment and palace rank retain separate sources when the last leaf omits the palace result',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const lei=item('jc-014-377');
  assert.deepEqual(lei.assignment,{wording:'欽點知縣即用籤掣湖南',locator:'頁384（履歷末）'});
  assert.equal(lei.exam_ranks.find(r=>r.stage==='殿試').supplement,'增校清朝進士題名碑錄');
  assert.equal(item('jc-013-417').assignment.wording,'欽授翰林院編修');
  assert.equal(item('jz-091-441').label,'〔華亭〕鈕思恪');
  assert.equal(item('dc1844-004-009-5').name,'王大輅');
  assert.deepEqual(item('dc1844-004-009-5').degrees.map(d=>d.year),[1844,1850]);
});

test('Guo family links preserve the interval between metropolitan and palace examinations',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const guo=item('jc-010-027');
  assert.equal(guo.person_id,item('dw1835-001-203-4').person_id);
  assert.deepEqual(guo.exam_ranks.map(r=>[r.stage,r.year]),[['鄉試',1835],['會試',1836],['覆試',1836],['殿試',1838]]);
  assert.deepEqual(guo.degrees.map(d=>[d.degree,d.year]),[['舉人',1835],['進士',1838]]);
  assert.ok(guo.relations.some(r=>r.name==='郭應台'&&r.id==='llp-161393'&&r.relation==='伯叔曾祖'));
  assert.deepEqual(guo.relations.filter(r=>r.name==='郭利賓').map(r=>r.degrees.map(d=>d.year)),[[1825,1832]]);
});

test('family generations, dated cousin links and register name forms remain distinct',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const tang=item('jc-015-139');
  assert.equal(tang.relations.find(r=>r.name==='唐龍').relation,'二十三世祖');
  assert.equal(tang.relations.find(r=>r.name==='唐汝舟').relation,'二十四世祖');
  const wang=item('jc-015-325');
  assert.ok(wang.relations.some(r=>r.name==='周立瀛'&&r.id===item('dg1844h-004-007').person_id&&r.relation==='表姪'));
  assert.ok(!wang.degrees?.some(d=>d.degree==='進士'));
  assert.equal(item('dc1844-004-016-6').zhou,'代州');
  assert.equal(item('dc1844-004-016-6').label,'〔崞縣〕梁中牧');
  assert.equal(item('dc1844-004-017').name,'韓湻學');
  assert.deepEqual(item('dc1844-004-017').names,[{kind:'榜名',form:'純學'}]);
});

test('the Zhang brothers share a register but have different palace years and assignments',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const elder=item('gx1877u-004-389'), younger=item('gx1877u-004-389-2');
  const father=item('dc1844-003-065-3');
  assert.notEqual(elder.person_id,younger.person_id);
  assert.equal(elder.assignment.wording,'欽點翰林院庶吉士');
  assert.equal(younger.assignment,undefined);
  assert.equal(elder.degrees.find(d=>d.degree==='進士').year,1877);
  assert.equal(younger.exam_ranks.find(r=>r.stage==='會試').position,86);
  assert.equal(younger.exam_ranks.find(r=>r.stage==='會試').year,1877);
  assert.equal(younger.degrees.find(d=>d.degree==='進士').year,1880);
  assert.equal(younger.degrees.find(d=>d.degree==='進士').palace,'殿試二甲第67名');
  assert.deepEqual(father.relations.find(r=>r.id===younger.person_id).degrees,[{year:1877,degree:'貢士'}]);
  for(const son of [elder,younger])assert.ok(son.relations.some(r=>r.relation==='父'&&r.id===father.person_id));
  assert.equal(younger.relations.find(r=>r.relation==='聘蔣氏之父').posthumous,'文恪');
  assert.ok(!elder.relations.some(r=>r.name==='蔣志章'));
});

test('cross-book kin and original cyclical dates survive review of the Li and Jia records',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const li=item('jc-131-071'), jiang=item('jz-091-443');
  assert.equal(li.birth_text,'乙亥年十二月初五日辰時生');
  assert.equal(li.birth_year,1755);
  assert.equal(li.relations.find(r=>r.relation==='胞弟').id,item('hxb1789-001-058').person_id);
  assert.equal(item('jc-015-001').relations.find(r=>r.id===jiang.person_id).relation,'妻蔣氏之曾祖');
  assert.equal(item('jc-019-001').relations.find(r=>r.id===jiang.person_id).relation,'曾伯叔祖');
  const witnesses=['dw1835-001-277-4','dg1844h-004-035'].map(item);
  assert.equal(witnesses[0].person_id,witnesses[1].person_id);
  assert.equal(witnesses.flatMap(w=>w.relations||[]).filter(r=>r.id===item('jq1819-001-066').person_id).length,1);
  assert.equal(item('dc1844-004-020-3').name,'黃鏞');
  assert.equal(item('dc1844-004-021-6').name,'孫琫');
  assert.equal(item('dc1844-004-021').label,'〔鳳臺〕崔沆');
  assert.equal(item('dc1844-004-021').fu,'澤州府');
  assert.equal(item('dc1844-004-021-5').label,'〔平遙〕成永和');
});

test('the Shen brothers retain separate exam ranks and witness-specific birth dates',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const late=item('jc-064-197'), early=item('jc-259-001'), elder=item('jc-259-001-2');
  assert.equal(late.person_id,early.person_id);
  assert.notEqual(elder.person_id,early.person_id);
  assert.deepEqual([late,early,elder].map(r=>r.birth_year),[1851,1847,1844]);
  assert.deepEqual([late,early,elder].map(r=>r.exam_ranks.find(x=>x.stage==='鄉試').position),[52,52,108]);
  for(const [relation,id] of [['父','jc-234-399'],['胞兄','jc-259-001-2'],['母李氏之胞弟','dg1844h-004-127'],['妻孫氏之胞兄','jc-354-153']]){
    assert.ok(late.relations.some(x=>x.relation===relation&&x.id===item(id).person_id));
  }
  assert.ok(!elder.relations.some(x=>x.id===item('jc-354-153').person_id));
});

test('Keming has one identity across two witnesses and the 1844 register keeps its corrections',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  assert.equal(item('dg1844h-004-041').person_id,item('jc-013-147').person_id);
  assert.equal(item('dc1844-004-029-3').ji,'軍籍');
  assert.equal(item('dc1844-004-031-3').zhou,'狄道州');
  assert.equal(item('dc1844-004-030-5').name,'陳源湻');
  assert.equal(item('dc1844-004-032-5').name,'侯樹銜');
});

test('Shen Wei passed the metropolitan exam four years before the palace exam',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  const metropolitan=item('jc-068-367');
  for(const id of ['jc-068-367','jc-279-361','jz-017-031']){
    const row=item(id);
    assert.equal(row.person_id,metropolitan.person_id);
    assert.equal(row.label,'〔秀水〕沈衛');
    assert.ok(!row.degrees.some(d=>d.degree==='進士' && d.year===1890));
  }
  assert.equal(metropolitan.exam_ranks.find(x=>x.stage==='會試').year,1890);
  const degree=metropolitan.degrees.find(x=>x.degree==='進士');
  assert.deepEqual([degree.year,degree.palace],[1894,'殿試二甲第2名']);
  const uncle=item('jc-090-133').relations.find(x=>x.id===metropolitan.person_id);
  assert.equal(uncle.relation,'胞叔');
  assert.deepEqual(uncle.degrees.map(d=>[d.degree,d.year]),[['舉人',1889],['貢士',1890],['進士',1894]]);
  assert.equal(item('gx1889h-002-037').person_id,item('jc-064-197').person_id);
});

test('the 1844 registers preserve name changes and link relatives across books',()=>{
  const item=id=>corpus.find(r=>r.id===id);
  assert.equal(item('dc1844-004-033-6').name,'李堉');
  assert.equal(item('dc1844-004-036-6').name,'鄧林選');
  const yun=item('dc1844-004-038-6');
  assert.deepEqual([yun.name,yun.preferred_name],['雲汝霈','雲蔚桐']);
  assert.ok(item('jc-014-001').relations.some(x=>x.id===item('dc1844-004-036').person_id && x.relation==='妻李氏之胞弟'));
  const gong=item('dg1844h-004-115');
  assert.ok(gong.relations.some(x=>x.id===item('dg1844h-004-067').person_id && x.relation==='胞兄'));
  assert.deepEqual(gong.relations.find(x=>x.name==='龔守正').degrees.map(d=>d.year),[1800,1802]);
});

test('Tongzhou witnesses agree on the ranks but retain separate birth readings',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const a=row('dg1835h-003-111'),b=row('dg1835c-002-049');
  assert.equal(a.person_id,b.person_id);
  assert.deepEqual([a.birth_year,b.birth_year],[1805,1803]);
  for(const r of [a,b])assert.deepEqual(r.exam_ranks.slice(0,3).map(x=>x.position),[39,113,70]);
  const relative=a.relations.find(x=>x.name==='劉均');
  assert.deepEqual([relative.id,relative.relation,relative.degrees[0].year],[row('jz-092-171').person_id,'曾伯叔祖',1738]);
  assert.equal(row('jz-092-171').ji,'民籍');
});

test('the 1844 registers separate supplementary passes and later palace results',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const guo=row('dg1844h-004-087');
  assert.deepEqual([guo.birth_text,guo.birth_year],['嘉慶二十三年七月二十六日吉時生',1818]);
  assert.ok(guo.exam_ranks.some(x=>x.stage==='會試'&&x.year===1844&&x.position===165));
  assert.deepEqual(degreeTimeline([guo]).filter(x=>x.degree==='進士').map(x=>x.year),[1845]);
  const hui=row('dc1844-004-033-4');
  assert.deepEqual(hui.degrees.map(x=>x.degree),['副貢']);
  assert.deepEqual([hui.exam_ranks[0].division,hui.exam_ranks[0].position],['副榜',11]);
  assert.equal(row('dc1844-004-039-6').name,'雷雨田');
  assert.equal(row('dc1844-004-043-5').name,'岳秉烜');
  assert.deepEqual(row('dc1844-004-043-5').degrees.map(x=>x.year),[1844,1853]);
});

test('migration headings and supplementary family leaves preserve the original witness',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const father=row('jc-255-299'),son=row('jc-280-255');
  assert.ok(son.relations.some(k=>k.relation==='父'&&k.id===father.person_id&&k.degrees[0].year===1867));
  for(const r of [father,son]){
    assert.ok(r.founders.some(k=>k.heading==='遷越始祖'&&k.name==='王性'));
    assert.ok(r.founders.some(k=>k.heading==='遷杭始祖'&&k.name==='王家鎮'));
  }
  assert.equal(row('jz-081-433').same_as,'jc-252-019');
  assert.ok(row('jc-252-019').relations.some(k=>k.id===row('dc1844-003-023-3').person_id&&k.relation==='父'));
  assert.ok(row('jc-013-441').relations.some(k=>k.name==='盛世佐'&&k.degrees[0].year===1748));
  assert.equal(row('jc-393-227').ji,'民籍');
});

test('The 1844 Sichuan register recovers Suining, cites the correct Zhao and distinguishes county from posting',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const lei=row('dc1844-004-046-4');
  assert.equal(lei.label,'〔遂寧〕雷鑑淵');
  assert.equal(lei.exam_ranks[0].position,49);
  assert.deepEqual(lei.degrees.map(d=>[d.degree,d.year]),[['拔貢',null],['舉人',1844]]);
  const zhao=row('dc1844-004-048');
  assert.equal(zhao.name,'趙樹棻');
  for(const id of ['jc-022-251','jc-128-179','jc-354-173-2']){
    assert.ok(row(id).relations.some(k=>k.id===zhao.person_id && k.name===zhao.name));
  }
  assert.equal(row('dc1844-004-047-6').xian,'永寧縣');
  assert.ok(!row('dc1844-004-048-2').places?.some(p=>p.district==='文昌縣'));
  assert.ok(!row('dc1844-004-050-2').places?.some(p=>p.district==='輝縣'));
  const early=row('dw1835-001-046-4'),later=row('jc-014-209');
  assert.equal(early.person_id,later.person_id);
  assert.deepEqual([early.name,later.name,early.birth_year,later.birth_year],['何其盛','何桂芬',1803,1808]);
  assert.deepEqual(later.relations.find(k=>k.name==='鄧爾恆').degrees.map(d=>d.year),[1832,1833]);
});
test('The 1844 rolls distinguish later palace examinations and preserve family evidence across counties',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const wang=row('dg1844h-004-137');
  assert.equal(wang.exam_ranks.find(r=>r.stage==='會試').year,1844);
  assert.deepEqual(wang.degrees.filter(d=>d.degree==='進士').map(d=>d.year),[1845]);
  assert.equal(row('dc1844-004-051-5').label,'〔宜賓〕余祥鍾');
  assert.ok(row('dc1844-004-051-5').relations.some(k=>k.id==='llp-13740' && k.short_place==='開化'));
  for(const id of ['dc1844-004-054','dc1844-004-055-6'])assert.equal(row(id).xian,'新寧縣');
  assert.equal(row('dc1844-004-057-3').label,'〔番禺〕劉錫鵬');
  assert.equal(row('dc1844-004-060-4').label,'〔電白〕崔成霖');
  assert.equal(row('dc1844-004-060-4').exam_ranks[0].position,1);
  for(const id of ['jc-014-001','jc-014-001-2','jc-014-279']){
    assert.ok(row(id).relations.some(k=>k.name==='趙達三' && k.degrees.some(d=>d.year===1813)));
  }
  const cao=row('jc-014-269');
  assert.ok(cao.relations.some(k=>k.name==='曹師稷' && k.relation==='九世本生祖'));
  assert.ok(cao.relations.some(k=>k.name==='曹應秋' && k.relation==='九世祖'));
});
test('Juye relatives link to one owner with two different examinations',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const tribute=row('yz1735-001-027'), provincial=row('jz-091-523');
  assert.equal(tribute.person_id,provincial.person_id);
  assert.deepEqual([tribute.session_year,provincial.exam_ranks[0].year,provincial.exam_ranks[0].position],[1735,1738,117]);
  const kin=row('jc-014-429').relations.find(k=>k.id===tribute.person_id);
  assert.deepEqual([kin.relation,kin.name],['曾伯叔祖','姚鉅鼎']);
  assert.deepEqual(kin.degrees.map(d=>[d.degree,d.year]),[['拔貢',1735],['舉人',1738]]);
  assert.ok(provincial.relations.some(k=>k.name==='姚舜年' && k.relation==='從叔祖'));
  assert.ok(row('jc-014-411').relations.some(k=>k.relation==='本生父' && k.id===row('jq1819-002-095').person_id));
});
test('Shunde brothers keep separate identities and the son attests the later name',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const father=row('dc1844-004-063'), uncle=row('dc1844-004-061-6'), son=row('gd1873-001-037');
  assert.deepEqual([father.name,father.preferred_name,uncle.name],['區士杰','區作衡','區作霖']);
  assert.notEqual(father.person_id,uncle.person_id);
  for (const [relation,person] of [['父',father],['胞伯',uncle]]) {
    assert.ok(son.relations.some(k=>k.relation===relation && k.id===person.person_id));
  }
  assert.equal(row('dc1844-004-064-2').xian,'高要縣');
  assert.deepEqual(row('dg1844h-004-159').degrees.map(d=>[d.degree,d.year]),[['舉人',1843],['進士',1845]]);
});
test('The three Shanyang brothers share family evidence while their own degrees stay distinct',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const brothers=['jc-015-009','xf1859c-002-161','jc-385-063'].map(row);
  assert.equal(new Set(brothers.map(r=>r.person_id)).size,3);
  for(const r of brothers){
    const father=r.relations.find(k=>k.relation==='父' && k.name==='丁晏');
    assert.deepEqual(father.degrees.map(d=>d.year),[1819,1821]);
  }
  for(const r of brothers.slice(0,2)){
    assert.ok(brothers[2].relations.some(k=>k.id===r.person_id && k.relation==='胞兄'));
  }
  assert.deepEqual(brothers[1].degrees.map(d=>d.year),[1849,1851,1859]);
  assert.equal(brothers[1].assignment.wording,'欽點主政籤分刑部');
  assert.equal(row('jc-014-429').exam_ranks.find(x=>x.stage==='鄉試').year,1843);
  assert.ok(row('jc-082-291').relations.some(k=>k.id===row('jc-014-429').person_id && k.relation==='胞伯'));
  assert.ok(row('jc-400-085').relations.some(k=>k.id===row('jc-003-199').person_id && k.relation==='高伯祖'));
});
test('The Guangxi alternate and later palace graduate share an identity and retain both provincial results',()=>{
  const row=id=>corpus.find(r=>r.id===id);
  const early=row('dc1844-004-069'),later=row('tz1868h-001-320');
  assert.equal(early.person_id,later.person_id);
  assert.equal(early.label,'〔靈川〕蘇汝恒');
  assert.deepEqual(later.exam_ranks.filter(x=>x.stage==='鄉試').map(x=>[x.year,x.position]),[[1844,2],[1861,65]]);
  assert.deepEqual(later.degrees.map(x=>[x.degree,x.year]),[['副貢',1844],['舉人',1861],['進士',1868]]);
  assert.equal(later.assignment.wording,'欽點主事籤分戶部');
  assert.equal(row('dc1844-004-070').name,'趙光璧');
});
test('volume 178 uses the physical openings, despite the transposed printed directory',()=>{
  for(const [name,county,start,last,copy,col,rank] of [
    ['秦堅','金匱',275,281,239,4,107],
    ['陳世垣','元和',297,305,231,3,106]
  ]){
    const rows=corpus.filter(r=>r.name===name && (r.volume===178||r.volume===44));
    const [jc,jz]=rows;
    assert.deepEqual(rows.map(r=>r.id),['jc-178-'+start,'jz-044-'+copy]);
    assert.ok(rows.every(r=>r.label==='〔'+county+'〕'+name && r.ji==='民籍'));
    assert.equal(jz.person_id,jc.person_id);
    assert.equal(jz.same_as,jc.id);
    assert.deepEqual([jc.printed_first,jc.printed_last,jc.kenian.column],[start,last,col]);
    assert.ok(openingPage(jc).endsWith('/jc/178/'+start+'.webp'));
    const evidence=jc.exam_ranks[0];
    assert.deepEqual([evidence.page,evidence.label,evidence.year],[last,'江南鄉試第'+rank+'名',1888]);
    assert.ok(evidence.reading.endsWith(name));
  }
});
