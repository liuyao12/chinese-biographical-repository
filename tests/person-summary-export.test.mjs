import {fileURLToPath} from 'node:url';
import test from 'node:test';
import fs from 'node:fs/promises';import os from 'node:os';import path from 'node:path';import assert from 'node:assert/strict';import {generator,plan,write,activeIds,check} from '../scripts/export_person_summaries.mjs';
test('compact summaries preserve display semantics and reject invalid exports', async () => {
const root=await fs.mkdtemp(path.join(os.tmpdir(),'cbr-summary-test-'));const dir=path.join(root,'data/corpus/profiles');await fs.mkdir(dir,{recursive:true});
const people=Object.fromEntries(['p','f','g','gg','m','s','c','ad','u'].map(id=>[id,{id,label:id,person_ids:[id],relations:[],sources:[{quote:'source text'}]}]));
const edge=(id,a,b,predicate,qualifiers={})=>({id,subject_person_id:a,object_person_id:b,predicate,qualifiers,evidence:[{quote:'原文',source_id:'source'}]});
people.p.relations=[edge('father','p','f','father'),edge('mother','p','m','mother'),edge('spouse','p','s','spouse',{marriage_termination:{kind:'divorce'}}),edge('child','c','p','father'),edge('adoption','p','ad','adoptive_father'),edge('pending','p','u','spouse')];
people.p.unresolved_relation_identity_groups=[{id:'ug',status:'unresolved',predicate:'spouse',same_person:null,distinct_people:null,common_person_id:'p',candidate_person_ids:['u'],assertion_ids:['pending'],rationale:'配偶身份未決',references:[{quote:'原文'}]}];
people.f.relations=[edge('gf','f','g','father')];people.g.relations=[edge('ggf','g','gg','father')];
people.p.age_assertions=[{person_id:'p',value:30,age_context:{kind:'during_life'}},{person_id:'p',value:60,age_context:{kind:'at_death'}}];people.p.life_events=[{id:'birth',person_id:'p',event_type:'birth',date_expression:'某年'},{id:'death',person_id:'p',event_type:'death',date_expression:'其後'}];
people.p.historicity='legendary_tradition';people.p.name_components=[{person_id:'p',surname:'裴',ming:'秀',zi:'季彥'}];
async function save(){for(const p of Object.values(people))await fs.writeFile(path.join(dir,p.id+'.json'),JSON.stringify(p));await fs.writeFile(path.join(dir,'index.json'),JSON.stringify({profiles:Object.keys(people).map(id=>({id}))}));}await save();
const g=await generator(root),s=await g.project(await g.load('p'));assert.equal(s.heading,'裴秀');assert.equal(s.aliases[0].value,'季彥');assert.equal(s.family.ancestors[2][0].id,'gg');assert.equal(s.family.mother[0].id,'m');assert.equal(s.family.adoptive_father[0].id,'ad');assert.equal(s.family.spouses.length,1);assert.equal(s.family.spouses[0].marriage_status,'source_attested_divorce');assert.equal(s.family.unresolved_spouse_groups[0].id,'ug');assert.equal(s.life.ages.find(x=>x.context==='during_life').label.includes('60'),false);assert.ok(s.life.ages.some(x=>x.context==='at_death'));assert.equal(s.historicity,'legendary_tradition');assert.ok(!('identity_note'in s)&&!('name_summary'in s));
const scan=x=>{if(x&&typeof x==='object')for(const[k,v]of Object.entries(x)){assert.ok(!['evidence','sources','quote','quotes','references','steps','person'].includes(k),k);scan(v);}};scan(s);
people.p.name_components=[{person_id:'p',surname:'裴',ming:'秀',zi:'季彥',hao:'某號',title:'鉅鹿公'}];const titled=await g.project(people.p);assert.equal(titled.heading,'鉅鹿公 裴秀');assert.deepEqual(titled.name,{surname:'裴',ming:'秀',title:'鉅鹿公'});assert.ok(titled.aliases.some(x=>x.type==='hao'&&x.value==='某號'));
people.p.name_components=[{person_id:'p',surname:'裴',title:'夫人',clan_style:{value:'裴氏'}}];assert.deepEqual((await g.project(people.p)).name,{surname:'裴',title:'夫人',clan_style:'裴氏'});
people.p.name_components=[{surname:'裴',ming:'秀'},{surname:'裴',ming:'脩'}]; assert.deepEqual((await g.project(people.p)).name,{surname:'裴'});
people.p.name_components=[{person_id:'p',ming:'秀',zi:'季彥'}];people.p.label='裴秀';assert.equal((await g.project(people.p)).heading,'裴秀');
// Explicit source age approximation and typed birthplace/deathplace normalization.
people.p.age_assertions.push({person_id:'p',source_number:'五六',value:6,approximation:{kind:'adjacent_age_numbers'},age_context:{kind:'during_life'}});
people.p.age_assertions.push({person_id:'p',value:7,approximation:{kind:'quoted_kin_age_designation'},age_context:{kind:'during_life'}});
people.p.addresses=[{person_id:'p',relation:'birth_place',status:'source_attested',date_expression:'甲子年',normalized_date:{year:100,era_year:100,era:'CE',year_numbering:'astronomical'}},{person_id:'p',relation:'birth_place',status:'source_attested',date_expression:'元年正月',normalized_date:{year:100,era_year:100,era:'CE',year_numbering:'astronomical'}},{person_id:'p',relation:'death_place',status:'source_attested',date_expression:'二年',normalized_date:{year:101,era_year:101,era:'CE',year_numbering:'astronomical'}},{person_id:'f',relation:'birth_place',status:'source_attested',normalized_date:{year:1,era:'CE',era_year:1}},{person_id:'p',relation:'birth_place',status:'contextual_provisional',normalized_date:{year:2,era:'CE',era_year:2}}];
people.p.life_events.push({id:'alternative',person_id:'p',event_type:'birth',date_expression:'異說',normalized_date:{year:102,era_year:102,era:'CE',year_numbering:'astronomical'}});
await save();const dated=await(await generator(root)).project(people.p);assert.equal(dated.life.ages.filter(x=>x.approximate).length,2);assert.equal(dated.life.birth.length,2);assert.ok(dated.life.birth.some(x=>x.source_date==='甲子年／元年正月'));assert.ok(!dated.life.birth.some(x=>x.source_date==='某年'));assert.ok(dated.life.death[0].year_label);scan(dated);
const choices=structuredClone(people.p);choices.addresses=[];choices.life_events=[{id:'a',person_id:'p',event_type:'birth',date_expression:'元年',normalized_date:{year:100,era_year:100,era:'CE'}},{id:'b',person_id:'p',event_type:'birth',date_expression:'正月',normalized_date:{year:100,era_year:100,era:'CE'}}];choices.life_event_date_decisions=[{candidate_event_ids:['a','b'],status:'editorial_provisional',preferred_event_id:'a'}];const choiceSummary=await(await generator(root)).project(choices);assert.equal(choiceSummary.life.birth.length,2);assert.deepEqual(new Set(choiceSummary.life.birth.map(x=>x.choice)),new Set(['preferred','alternative']));
const regnal=structuredClone(choices);regnal.life_event_date_decisions=[];regnal.life_events=[{id:'a',person_id:'p',event_type:'birth',date_expression:'某帝元年'},{id:'b',person_id:'p',event_type:'birth',date_expression:'某帝二年'}];const regnalSummary=await(await generator(root)).project(regnal);assert.equal(regnalSummary.life.birth[0].source_date,'某帝元年／某帝二年');
// A retired endpoint must fail even though traceFamily catches loader errors.
people.p.relations.push(edge('retired','p','retired','father'));await save();await assert.rejects(async()=>await(await generator(root)).project(people.p),/inactive family/);people.p.relations.pop();
people.p.unresolved_relation_identity_groups[0].candidate_person_ids.push('retired');await save();await assert.rejects(async()=>await(await generator(root)).project(people.p),/inactive family/);people.p.unresolved_relation_identity_groups[0].candidate_person_ids.pop();
// Same production assembly path; no alternate genealogy algorithm.
delete people.p.relations[0];people.p.relations=people.p.relations.filter(Boolean);people.p.assembled_identity={person_id:'p',parent_person_id:'f',assembly_id:'assembly',status:'editorial_preferred',parent_connection:{type:'shared_father_through_sibling',status:'contextual_provisional',rationale:'父系暫定',references:[{quote:'原文'}]}};await save();const inferred=await(await generator(root)).project(people.p);assert.equal(inferred.family.ancestors[0][0].role,'assembly_inferred');assert.ok(inferred.family.ancestors[1][0].route_qualification.includes('assembly_inferred'));
await fs.mkdir(path.join(root,'data/corpus/summaries'),{recursive:true});await fs.writeFile(path.join(root,'data/corpus/summaries/retired.json'),'{}');await write(root);await assert.rejects(fs.stat(path.join(root,'data/corpus/summaries/retired.json')));assert.equal((await plan(root)).size,9);await assert.rejects(plan(root,['p','p']));await assert.rejects(plan(root,['../p']));await fs.unlink(path.join(dir,'u.json'));await assert.rejects(plan(root));
await fs.writeFile(path.join(dir,'index.json'),JSON.stringify({profiles:[{id:'p'},{id:'p'}]}));await assert.rejects(activeIds(root));await fs.rm(root,{recursive:true,force:true});});

test('Qin Shihuang typed birthplace/deathplace dates survive compact export', async () => {
 const codeRoot = fileURLToPath(new URL('..', import.meta.url));
 const g = await generator(codeRoot);
 const p = await g.load('ao3_0fy_d45_AAA');
 const summary = await g.project(p);
 assert.ok(summary.life.birth.some(row => row.year_label.includes('259')));
 assert.ok(summary.life.death.some(row => row.year_label.includes('210')));
});

test('Han genealogy headings export sourced titles separately from surname and given name', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const cases = [
  ['yqp_nlb_p1p_A', {title:'高祖', dynasty:'漢', surname:'劉', ming:'邦'}],
  ['yqp_nlb_p1p_AD', {title:'趙共王', dynasty:'漢', surname:'劉', ming:'恢'}],
  ['yqp_nlb_p1p_ABC', {title:'濟北王', dynasty:'漢', surname:'劉', ming:'興居'}],
  ['yqp_nlb_p1p_AI', {title:'魯元公主', dynasty:'漢', surname:'劉'}],
  ['yqp_nlb_p1p_ABA', {title:'齊哀王', dynasty:'漢', surname:'劉', ming:'襄'}],
  ['bq1_q58_ogk', {title:'定安公', dynasty:'新', surname:'劉', ming:'嬰'}]
 ];
 for (const [id, expected] of cases) assert.deepEqual((await g.project(await g.load(id))).name, expected);
});

test('Han title events retain explicit boundaries and the court of the individual holding', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const rong = await g.project(await g.load('yqp_nlb_p1p_ACAH'));
 assert.deepEqual(rong.title_holdings, [{
  id:'th-shiji107-043', title:'太子', kind:'royal_rank', start_year:-153, end_year:-150, dynasty:'漢'
 }]);
 const yu = await g.project(await g.load('yqp_nlb_p1p_ACAL'));
 assert.deepEqual(yu.title_holdings, [{
  id:'th-shiji059-016', title:'淮陽王', kind:'royal_rank', start_year:-155, end_year:-154, dynasty:'漢'
 }]);
 const bang = await g.project(await g.load('yqp_nlb_p1p_A'));
 assert.equal(bang.title_holdings, undefined, 'a recorded start does not supply a missing end');
});

test('Han compact demographics preserve cited gender and the scope of attested ranks', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const read = async suffix => g.project(await g.load('yqp_nlb_p1p_' + suffix));
 const sons = await Promise.all(['AB','AA','AH','AC','AD','AE','AF','AG'].map(read));
 assert.deepEqual(sons.map(p => p.gender), Array(8).fill('male'));
 assert.deepEqual(sons.map(p => p.birth_order.ordinal), [1,2,3,4,5,6,7,8]);
 assert.ok(sons.every(p => p.birth_order.scope === 'sons_of_parent'));
 const daughter = await read('AI');
 assert.equal(daughter.gender, 'female');
 assert.deepEqual(daughter.birth_order, {ordinal:1, scope:'daughters_of_parent',
   parent_person_id:'yqp_nlb_p1p_A', assertion_id:'a-shiji089-006'});
 assert.equal((await read('ACAH')).birth_order.ordinal, 1);
 assert.equal((await read('ABHAAAAA')).gender, 'male');
 assert.equal((await read('AFAA')).gender, 'female');
 assert.equal((await read('CAB')).birth_order, undefined);
});

test('published summaries match every current profile and contain no retired endpoint', async () => {
  const result = await check(fileURLToPath(new URL('..', import.meta.url)));
  assert.ok(result.summaries > 0);
 const index = JSON.parse(await fs.readFile(new URL('../data/corpus/person-search.json', import.meta.url)));
 assert.equal(index.record_type, 'person_search_index');
 assert.equal(index.people.length, result.summaries);
 assert.equal(new Set(index.people.map(person => person.id)).size, result.summaries);
 const bang = index.people.find(person => person.id === 'yqp_nlb_p1p_A');
 assert.ok(bang.names.includes('劉邦') && bang.names.includes('沛公'));
 assert.match(bang.detail, /195/);
 assert.match(index.people.find(person => person.id === '6qq_rkp_x1d_R').label, /長樂公主 李麗質/);
 assert.match(index.people.find(person => person.id === 'b0v_oaq_85v_A').label, /段簡璧/);
});

test('post-Han courts retain each title source and use the verified family relationship', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const pi = await g.project(await g.load('tix_jqk_w1o'));
 assert.deepEqual(pi.name, {surname:'曹',ming:'丕',title:'文帝',dynasty:'魏'});
 assert.deepEqual(pi.family.ancestors[0].map(row => row.id), ['dad_b77_b38']);
 const fang = await g.project(await g.load('1b6_503_da8'));
 assert.deepEqual(fang.family.ancestors[0], []);
 assert.deepEqual(fang.family.adoptive_father.map(row => row.id), ['932_46f_026']);
 const quan = await g.project(await g.load('572_278_cba'));
 assert.equal(quan.gender, 'male');
 assert.deepEqual(quan.title_holdings, [{
  id:'th-jiapu-wu047-quan-emperor', title:'皇帝', kind:'imperial_rank',
  start_year:229, end_year:252, dynasty:'吳'
 }]);
 const xiu = await g.project(await g.load('0fo_c5c_4yh'));
 assert.equal(xiu.gender, 'male');
 assert.equal(xiu.birth_order.ordinal, 6);
 const wu = await g.project(await g.load('53v_rdd_jrj'));
 assert.equal(wu.gender, 'female');
 assert.deepEqual(wu.name, {surname:'武',ming:'曌',title:'則天皇帝',dynasty:'周'});
 const puyi = await g.project(await g.load('38v_rqt_2j8'));
 assert.deepEqual(puyi.name, {hala:'愛新覺羅',ming:'溥儀',title:'皇帝',dynasty:'清'});
 assert.deepEqual(puyi.jiguan, []);
 const temujin = await g.project(await g.load('gal_56b_ihz'));
 assert.equal(temujin.name.hala, '奇渥溫');
 assert.equal(temujin.name.ming, '鐵木真');
 assert.equal(temujin.name.mukun, undefined);
});

test('imperial family branches include the cited parents and reciprocal cross-house marriages', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const read = async id => g.project(await g.load(id));
 const parent = async (child, father) => {
  assert.ok((await read(child)).family.ancestors[0].some(row => row.id === father), child);
  assert.ok((await read(father)).family.children.some(row => row.id === child), father);
 };
 const married = async (a, b) => {
  for (const [person, spouse] of [[a,b],[b,a]]) {
   assert.ok((await read(person)).family.spouses.some(row => row.id === spouse), person);
  }
 };
 await parent('gke_14h_1xk', 'dad_b77_b38');
 await parent('gke_14h_1xk_A', 'gke_14h_1xk');
 await parent('wyn_wp3_ghe', 'tix_jqk_w1o');
 await parent('d6b_ea7_928', 'wyn_wp3_ghe');
 await parent('e7e_fr5_wvl', 'ki7_rgz_3l4');
 await married('e7e_fr5_wvl', '5f2_396_25c');
 await parent('ije_ngm_cmj', 'uke_dff_yrf');
 await parent('ije_ngm_cmj_A', 'ije_ngm_cmj');
 await married('ije_ngm_cmj_A', '0ab_f5d_337');
 await parent('ezo_8vr_7dq', '0va_s3x_wb4_BA');
 await married('ezo_8vr_7dq', 'ce8_yhf_283_AAAAAAA');
 await parent('ce8_yhf_283_AAAAAAB', 'ce8_yhf_283_AAAAAA');
 await married('ce8_yhf_283_AAAAAAB', 'wm6_z4u_xkj');
 await parent('fzt_h31_z7k', 'tni_m8t_28z');
 await married('fzt_h31_z7k', 'qfy_ycg_1kq');
 assert.ok((await read('lxs_fvn_fnb')).family.mother.some(row => row.id === 'fzt_h31_z7k'));
 await married('lxs_fvn_fnb', '2b3_f0j_0m0');
});

test('later court families link consorts and keep birth mothers distinct', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const read = async id => g.project(await g.load(id));
 const xianfeng = await read('wvc_lvq_zb2');
 assert.deepEqual(xianfeng.family.spouses.map(row => row.id), ['l7q_f89_zu3', '8qp_zze_aqa']);
 const tongzhi = await read('77l_0hk_eyd');
 assert.deepEqual(tongzhi.family.mother.map(row => row.id), ['8qp_zze_aqa']);
 const cixi = await read('8qp_zze_aqa');
 assert.ok(cixi.family.children.some(row => row.id === tongzhi.id));
 assert.ok(cixi.family.spouses.some(row => row.id === xianfeng.id));
 const hongxi = await read('gmx_tgl_tu0');
 assert.deepEqual(hongxi.family.mother.map(row => row.id), ['83x_lb5_sil']);
 assert.ok(hongxi.family.spouses.some(row => row.id === 'eio_gi0_x0g'));
 const shenzong = await read('jmd_07p_d0y');
 assert.deepEqual(shenzong.family.mother.map(row => row.id), ['wjg_wke_d65']);
 assert.ok(shenzong.family.spouses.some(row => row.id === 'ut9_9x3_znm'));
});

test('the Tuoba and Yuan feed connects both Wei successor courts and the Sui–Tang families', async () => {
 const g = await generator(fileURLToPath(new URL('..', import.meta.url)));
 const summaries = new Map();
 async function read(id) {
  if (!summaries.has(id)) summaries.set(id, await g.project(await g.load(id)));
  return summaries.get(id);
 }
 async function path(ids) {
  for (let i = 0; i < ids.length - 1; i++) {
   const a = await read(ids[i]);
   const b = await read(ids[i + 1]);
   const neighbors = record => [record.family.ancestors[0], record.family.children, record.family.spouses,
      record.family.mother, record.family.adoptive_father, record.family.adopted_children].flatMap(rows => rows || []);
   assert.ok(neighbors(a).some(row => row.id === b.id), `${a.label} → ${b.label}`);
   assert.ok(neighbors(b).some(row => row.id === a.id), `${b.label} → ${a.label}`);
  }
 }
 await path(['7t3_isp_x7f','7t3_isp_x7f_A','v6b_hpr_lax','19f_55e_8b2','d10_1e6_850',
   'kmn_4v0_emz','d73_lwt_83a','e12_05z_jc2','8dc_745_f37']);
 await path(['8dc_745_f37','8dc_745_f37_B','8dc_745_f37_BA','8dc_745_f37_BAA','v8q_vsn_lno_C','v8q_vsn_lno']);
 await path(['8dc_745_f37','dh3_wki_x7x','dh3_wki_x7x_A','dh3_wki_x7x_AA',
   'tni_m8t_28z_A','tni_m8t_28z','fzt_h31_z7k','lxs_fvn_fnb','2b3_f0j_0m0']);
 await path(['dh3_wki_x7x_A','dh3_wki_x7x_AC','yn5_a6z_ydr','tni_m8t_28z',
   '2wb_f0n_ctw','wm6_z4u_xkj','ce8_yhf_283_AAAAAAB','ce8_yhf_283_AAAAAA']);
 const adopted = await read('kmn_4v0_emz_AA');
 assert.equal(adopted.family.ancestors[0][0].id, 'kmn_4v0_emz_A');
 assert.equal(adopted.family.adoptive_father[0].id, 'kmn_4v0_emz_B');
 assert.deepEqual((await read('v6b_hpr_lax')).name, {surname:'拓跋', ming:'珪', title:'道武帝', dynasty:'魏'});
 assert.deepEqual((await read('8dc_745_f37')).name, {surname:'元', ming:'宏', title:'孝文帝', dynasty:'魏'});
 assert.equal((await read('dh3_wki_x7x_A')).name.dynasty, '西魏');
 assert.equal((await read('8dc_745_f37_BAA')).name.dynasty, '東魏');
 for (const [id, spouse] of [['t0w_q5k_oib','tni_m8t_28z'],['2e8_76q_w3w','v8q_vsn_lno_A']]) {
  const princess = await read(id);
  assert.equal(princess.name.title, '馮翊公主');
  assert.equal(princess.gender, 'female');
  assert.deepEqual(princess.family.spouses.map(row=>row.id), [spouse]);
 }
});
