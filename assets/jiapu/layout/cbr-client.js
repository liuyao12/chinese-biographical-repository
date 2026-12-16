// Jiāpu mini-program source, synced with scripts/sync_jiapu_layout.mjs.
const HAN_ROOT_ID = 'yqp_nlb_p1p';
const CBR_FAMILIES = [
  { id: HAN_ROOT_ID, label: '汉室世系' },
  { id: 'dad_b77_b38', label: '曹魏曹氏' },
  { id: 'bs4_o8m_o0w_A', label: '蜀汉刘氏' },
  { id: 'sun_iqk_5jk_A', label: '孙吴孙氏' },
  { id: 'dkn_ge4_286_AAAA', label: '晋司马氏' },
  { id: '3qs_nqa_ioa_AAA', label: '刘宋刘氏' },
  { id: '47p_kjh_ez7', label: '南齐萧氏' },
  { id: 'qvt_eq1_lcf_AI', label: '梁萧氏' },
  { id: '7t3_isp_x7f', label: '北魏拓跋、元氏' },
  { id: 'tni_m8t_28z', label: '北周宇文氏' },
  { id: 'ce8_yhf_283_AAAAAA', label: '隋杨氏' },
  { id: 'qwt_zhw_3ki_A', label: '唐李氏' },
  { id: 'bbm_gue_n0n', label: '宋赵氏' },
  { id: 'gal_56b_ihz', label: '元皇室' },
  { id: 'i57_eql_nh7', label: '明朱氏' },
  { id: '4yy_hhc_6f0', label: '清皇室' }
];
const CBR_SUMMARY_URL = 'https://liuyao12.github.io/ren-wen/data/corpus/summaries/';

function isCbrPersonId(id) {
  return typeof id === 'string' && id.length <= 80 && /^[^\s./\\?#%\u0000-\u001f]+$/.test(id);
}

function createCbrClient(request) {
  const pending = new Map();
  const profiles = new Map();
  return {
    load(id) {
      if (!isCbrPersonId(id)) return Promise.reject(new Error('CBR 人物编号无效'));
      if (profiles.has(id)) return Promise.resolve(profiles.get(id));
      if (pending.has(id)) return pending.get(id);
      const result = new Promise((resolve, reject) => {
        request({
          url: CBR_SUMMARY_URL + encodeURIComponent(id) + '.json',
          method: 'GET',
          timeout: 12000,
          success({ statusCode, data }) {
            if (statusCode !== 200) {
              reject(new Error(`CBR 读取失败（HTTP ${statusCode}）`));
            } else if (data?.id !== id || data.schema_version !== 1 ||
                       data.record_type !== 'derived_person_summary' || !data.family ||
                       typeof data.label !== 'string' || !data.label.trim()) {
              reject(new Error('CBR 返回的人物资料格式有误'));
            } else {
              profiles.set(id, data);
              resolve(data);
            }
          },
          fail(error) {
            reject(new Error(error?.errMsg?.includes('url not in domain list')
              ? 'CBR 域名未列入微信的 request 合法域名'
              : '无法连接 CBR，请检查网络'));
          }
        });
      }).finally(() => pending.delete(id));
      pending.set(id, result);
      return result;
    }
  };
}

export { createCbrClient, CBR_FAMILIES, HAN_ROOT_ID, isCbrPersonId };
