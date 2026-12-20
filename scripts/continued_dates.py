"""Verify dates read from a local regnal context or a parallel annal.

Keys use a passage and the offset of its subject. A name elsewhere in the
same chapter cannot carry the date. Keep the personal biography's age and
the annal's precision separate even when both witnesses report one death.
"""
from hashlib import sha256

# Each reading pins a revision, passage digest, death verb and position,
# date, lunar year, era span and conversion reference. Offsets are codepoints.
_READINGS = {
    'c-zizhitongjian-150-eastern:l15@66': (
        's-zizhitongjian-150-eastern-ws14175079', '7d180b0fd2b5999348df931c7366a3a59bfc985cf27dffbd84067f2a22496555',
        '殺太僕卿陸延', 62, '丁酉', 524, '正光', '五', 520, 525, '丁酉',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-002-eastern:l380@26': (
        's-weishu-weishou-002-eastern-ws14167436', '0a0288df198306a6bf65966f47ab385e940ecbdd2adb1f4afab6f43287f4b4c5',
        '穆崇薨', 26, '秋七月', 406, '天賜', '三', 404, 408, '秋七月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2'),
    'c-weishu-weishou-003-eastern:l248@29': (
        's-weishu-weishou-003-eastern-ws14167460', '0aee677dff3bb6d2a78600d129238d1451609d96e7ea89b6785f7138821b06a9',
        '穆觀薨', 29, '六月己亥', 423, '泰常', '八', 416, 423, '六月己亥',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2'),
    'c-weishu-weishou-004c-eastern:l155@30': (
        's-weishu-weishou-004c-eastern-ws14167505', 'fcf555ffb42df5b97f3a30abd706aa8a21329e521386644415640adf180339f7',
        '穆壽薨', 30, '冬十月', 447, '太平真君', '八', 440, 451, '冬十月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-005-eastern:l96@56': (
        's-weishu-weishou-005-eastern-ws14167507', '5e6e318f60adad4ec9d86612d135c3b9c76126f38eb5ec24dbb18f2713b8c12a',
        '陸俟薨', 56, '乙丑', 458, '太安', '四', 455, 459, '乙丑',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-zizhitongjian-141-eastern:l15@65': (
        's-zizhitongjian-141-eastern-ws14175058', '921356956f5eacfb424e1f3b37a24834914c5628f76cd8cad6be09a0f26e5ea0',
        '穆泰及其親黨皆伏誅', 65, '二月', 497, '太和', '二十一', 477, 499, '二月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-zizhitongjian-141-eastern:l15@76': (
        's-zizhitongjian-141-eastern-ws14175058', '921356956f5eacfb424e1f3b37a24834914c5628f76cd8cad6be09a0f26e5ea0',
        '賜陸睿死於獄', 75, '二月', 497, '太和', '二十一', 477, 499, '二月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-zizhitongjian-144-eastern:l14@13': (
        's-zizhitongjian-144-eastern-ws14175065', '12ffda6f9bce87bf3f88a2c866d97a5c9af1ca2f3cd1e3976e36c82295fd0404',
        '死獄中', 51, '中興元年', 501, '景明', '二', 500, 503, '中興元年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-013-eastern:l85@56': (
        's-jiutangshu-013-eastern-ws14168570', 'ba0e79dd3983e72f75edab04f5c1091b18c247d24056fce91567fbcb3f85d1d5',
        '穆寧卒', 56, '庚寅', 794, '貞元', '十', 785, 805, '庚寅',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-jiutangshu-014-eastern:l40@8': (
        's-jiutangshu-014-eastern-ws14168593', '743e5d0f579811f7c98221a847f6e50fece00665f157a783bef6f0f3622ca0cc',
        '穆贊卒', 8, '癸巳', 805, '永貞', '元', 805, 805, '癸巳',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-jiutangshu-016-eastern:l14@100': (
        's-jiutangshu-016-eastern-ws14168639', '87abb5900181f13dbea50c2e0e0f89385108166fdd9c387e6f2a222e53985b11',
        '嶺南奏崖州司戶參軍皇甫鎛卒', 91, '十五年', 820, '元和', '十五', 806, 820, '十五年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-weishu-weishou-027-eastern:l47@256': (
        's-weishu-weishou-027-eastern-ws14167454', '4a9f259c5be8958fe4835b9ee7c5924ec6f644363984b1d922ef9ceca7090927',
        '真君八年薨', 542, '真君八年', 447, '太平真君', '八', 440, 451, '真君八年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-027-eastern:l47@2462': (
        's-weishu-weishou-027-eastern-ws14167454', '4a9f259c5be8958fe4835b9ee7c5924ec6f644363984b1d922ef9ceca7090927',
        '多侯亦見殺', 2562, '高宗崩', 465, '和平', '六', 460, 465, '高宗崩',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-040-eastern:l56@555': (
        's-weishu-weishou-040-eastern-ws14167482', 'a9501d3f4883a144d0084927429ed7a636ada945f03fce043c07c466a2b440b6',
        '薨於州', 749, '八年', 484, '太和', '八', 477, 499, '八年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-040-eastern:l56@2431': (
        's-weishu-weishou-040-eastern-ws14167482', 'a9501d3f4883a144d0084927429ed7a636ada945f03fce043c07c466a2b440b6',
        '並於河陰遇害', 2473, '建義初', 528, '建義', '元', 528, 528, '建義初',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-040-eastern:l56@2451': (
        's-weishu-weishou-040-eastern-ws14167482', 'a9501d3f4883a144d0084927429ed7a636ada945f03fce043c07c466a2b440b6',
        '並於河陰遇害', 2473, '建義初', 528, '建義', '元', 528, 528, '建義初',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-weishu-weishou-040-eastern:l56@2563': (
        's-weishu-weishou-040-eastern-ws14167482', 'a9501d3f4883a144d0084927429ed7a636ada945f03fce043c07c466a2b440b6',
        '遇害於河陰', 2597, '遇害於河陰', 528, '建義', '元', 528, 528, '遇害於河陰',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-zhoushu-039-eastern:l35@2': (
        's-zhoushu-039-eastern-ws14167828', 'f139f05680fa872f336f4257679b8af17467e2eb336d7ba6722e6efc7d050e46',
        '卒於位', 263, '六年', 577, '建德', '六', 572, 578, '六年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-muyurong-excerpts:p001@24': (
        's-epitaph-muyurong-excerpts-study', '13c0ece1aa79292f8e462cc7c232c0cc810d0500806d891df47c8c065dd9c7ab',
        '徂于河阴遵让里', 234, '神龟二年九月十九日', 519, '神龜', '二', 518, 520, '神龟二年九月十九日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-wei-mu-excerpts:p001@6': (
        's-epitaph-wei-mu-excerpts-study', '999a110f23c5b683378078fabc872d36bd26dab6ebe657febfa647f8231fd989',
        '薨于洛阳之安贵里第', 221, '神龟二年十一月十日', 519, '神龜', '二', 518, 520, '神龟二年十一月十日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-lushilun-excerpts:p001@2': (
        's-epitaph-lushilun-excerpts-study', 'c43eb391ebd4d36c3f0f1a8365868c202231185812575402497eaead27a218df',
        '终于洛阳县福先伽蓝', 344, '贞元四年正月四日', 788, '貞元', '四', 785, 805, '贞元四年正月四日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-houhanshu-069-northern:l24@2': (
        's-houhanshu-069-northern-ws14158234', '76ac9e6cc791c39d735db5e8c7130a1857272c91b8340ea24ec1183e13ca589c',
        '皆自殺', 11, '武、紹走', 168, '建寧', '元', 168, 172, '武、紹走',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-zhoushu-030-northern:l44@0': (
        's-zhoushu-030-northern-ws14167809', '6c960155b93c583a8ff973fa3ddd7d8a2323a63e89d6e188872d3173e3d84a57',
        '薨於州', 85, '二年', 582, '開皇', '二', 581, 600, '二年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-zizhitongjian-150-northern:l15@25': (
        's-zizhitongjian-150-northern-ws14175079', 'd13888bbe3ded6f20e21c86d5a76739e43ffe42df4c602f344d2798b2308ee41',
        '戰死', 57, '普通五年', 524, '正光', '五', 520, 525, '普通五年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-beishi-005-northern:l58@14': (
        's-beishi-005-northern-ws14168264', 'ada9ccf1bd6ba680126497f74dc4ce1b189260356a708daf74470993dea76425',
        '薨', 78, '夏五月', 544, '大統', '十', 535, 551, '夏五月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-suishu-039-northern:l68@46': (
        's-suishu-039-northern-ws14167965', '57b085a35344ef353187dde7b4f74bd6befc60a80cc29bf2249403472dfa18c3',
        '遂見害', 418, '煬帝即位', 604, '仁壽', '四', 601, 604, '煬帝即位',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-douluqinwang-excerpts:p001@2': (
        's-epitaph-douluqinwang-excerpts-study', '51f91aa8bb4d5d22a0d79eb7288b20aab2459364a97c59f058834a9601012e90',
        '即长安颁政里之私第', 83, '景龙三年十一月廿二日', 709, '景龍', '三', 707, 710, '景龙三年十一月廿二日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-doulu-guifei-excerpts:p001@26': (
        's-epitaph-doulu-guifei-excerpts-study', '7aee0d29dbb02b37d20ca775782c9c76a13b578daa5f7df9faa1fff46dc3f672',
        '薨于亲仁里第', 529, '开元廿八年夏四月', 740, '開元', '二十八', 713, 741, '开元廿八年夏四月',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-hebaliang-excerpts:p001@2': (
        's-epitaph-hebaliang-excerpts-study', '2a8d8f0ebcc4bf8e376f3710c73b929ed32be161298c0dcff3b484dbc4111d79',
        '薨于京城宣阳里第', 191, '贞观廿二年五月廿三日', 648, '貞觀', '二十二', 627, 649, '贞观廿二年五月廿三日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-060-northern:l45@54': (
        's-jiutangshu-060-northern-ws14168865', '8dc3d2ef5426b60ecdf7d52ced6dca6c1dd2fa7b0af79d3c813b2fd8266edb31',
        '暴薨', 1316, '十四年', 640, '貞觀', '十四', 627, 649, '十四年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-lishangdan-excerpts:p001@247': (
        's-epitaph-lishangdan-excerpts-study', '92713be33cb28efe08d36343a945835919f88a579acb4ee3c252aa7a317712a7',
        '终于私第', 331, '天宝二载', 743, '天寶', '二', 742, 756, '天宝二载',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-epitaph-cuidoulu-excerpts:p001@10': (
        's-epitaph-cuidoulu-excerpts-study', '7414a1607d12b16150fafef04737b8ecceb22df3d1294bb1aadf59f0c3c5f231',
        '卒於洛阳县毓德里之私第', 152, '天宝四载三月廿四日', 745, '天寶', '四', 742, 756, '天宝四载三月廿四日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-095-northern:l7@46': (
        's-jiutangshu-095-northern-ws14168945', '53661e6376ec711c412f030c89c6c6240604ca07e5a85b99fdeabd5c1b91d9ec',
        '九載卒', 114, '九載', 750, '天寶', '九', 742, 756, '九載',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-095-northern:l7@51': (
        's-jiutangshu-095-northern-ws14168945', '53661e6376ec711c412f030c89c6c6240604ca07e5a85b99fdeabd5c1b91d9ec',
        '至德二載卒', 157, '至德二載', 757, '至德', '二', 756, 758, '至德二載',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-xintangshu-005-northern:l262@56': (
        's-xintangshu-005-northern-ws14168989', 'e5167b8cfe9bd0534e9b957d7a75f60c3c8fc8dd1c661b60d2ce9dd88326e424',
        '薨', 57, '辛巳', 724, '開元', '十二', 713, 741, '辛巳',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-houhanshu-004-northern:l97@53': (
        's-houhanshu-004-northern-ws14158161', '8ac48db3787bcc39e077ed65d66fd0f59cfb777bbebec88a2403af6fecd895f2',
        '到皆自殺', 125, '四年', 92, '永元', '四', 89, 105, '四年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-houhanshu-004-northern:l97@119': (
        's-houhanshu-004-northern-ws14158161', '8ac48db3787bcc39e077ed65d66fd0f59cfb777bbebec88a2403af6fecd895f2',
        '到皆自殺', 125, '四年', 92, '永元', '四', 89, 105, '四年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-houhanshu-004-northern:l97@121': (
        's-houhanshu-004-northern-ws14158161', '8ac48db3787bcc39e077ed65d66fd0f59cfb777bbebec88a2403af6fecd895f2',
        '到皆自殺', 125, '四年', 92, '永元', '四', 89, 105, '四年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-houhanshu-004-northern:l225@51': (
        's-houhanshu-004-northern-ws14158161', '47aab42b0ba4c82b035af23af26e528a6b60d353a1ece22660ad7f04c83ad468',
        '崩', 53, '閏月辛巳', 97, '永元', '九', 89, 105, '閏月辛巳',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-houhanshu-008-northern:l111@34': (
        's-houhanshu-008-northern-ws14158268', '95b776735ce820ef2bad423d51deb1d14f011d90706a650e8e4cde7807f9cc0c',
        '崩', 36, '癸巳', 172, '熹平', '元', 172, 178, '癸巳',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=1'),
    'c-quantangwen-565-households:l2@2': (
        's-quantangwen-565-households-ws480537', '16238a0f0330e3e0e2d240c63fc6c8fc60280a8204568c874de0b31fd9a2b1ec',
        '卒於其家', 405, '十年正月，病遂殆。甲午', 815, '元和', '十', 806, 820, '十年正月，病遂殆。甲午',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-jiutangshu-057-households:l19@51': (
        's-jiutangshu-057-households-ws14168857', '5f86f90a5b881ba73a7e063c89497f41ec4e06b383b14dbc0e3982fd8a066221',
        '卒', 489, '三年', 629, '貞觀', '三', 627, 649, '三年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-quantangwen-393-households:l2@0': (
        's-quantangwen-393-households-ws8731172', '6a9f5cd2ad17567ca547ce515be1897b6835c1b641561bd34eb140b553b5bfb7',
        '終', 1122, '二年七月七日', 743, '天寶', '二', 742, 756, '二年七月七日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-quantangwen-393-households:l4@0': (
        's-quantangwen-393-households-ws8731172', 'ddceed083639553727c4c98612a24508009393c0483b79cfcd6cd697d525b37b',
        '終', 204, '明年歲在戊戌七月二十四日', 758, '乾元', '元', 758, 760, '明年歲在戊戌七月二十四日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-062-households:l31@1': (
        's-jiutangshu-062-households-ws14168869', '09a0f26e304aadbc9e4f2f65ab65bd9d1bd1e7d77741ed09df5ea4bb30d086df',
        '卒', 725, '十三年', 639, '貞觀', '十三', 627, 649, '十三年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-062-households:l39@157': (
        's-jiutangshu-062-households-ws14168869', 'b64777be6d66565fcc4269a3660d1bd70aea5596139a5d87cf0562daba9ad436',
        '二十一年卒', 545, '二十一年', 647, '貞觀', '二十一', 627, 649, '二十一年',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-xintangshu-007-households:l311@31': (
        's-xintangshu-007-households-ws14168993', '57154f4254989f7191231ad454c1ce4e425855c70ae729489c4fc8d7145a0a71',
        '薨', 32, '七月戊戌', 796, '貞元', '十二', 785, 805, '七月戊戌',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-jiutangshu-011-households:l327@108': (
        's-jiutangshu-011-households-ws14168525', '4acffa89073a23eb8b2585b6eec3970cfeb24a64f6ade22be31292a696d12449',
        '薨', 112, '乙未', 774, '大曆', '九', 766, 779, '乙未',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4'),
    'c-quantangwen-193-kinship:l4@2': (
        's-quantangwen-193-kinship-ws8728748', 'd379e5a34592e9d4ca0a72f68fa1ee0eaeece72a3b45d2cdfda917d302a66f73',
        '薨', 710, '十五年冬十一月二十五日', 641, '貞觀', '十五', 627, 649, '十五年冬十一月二十五日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jiutangshu-072-continued:p006@0': (
        's-jiutangshu-072-continued-ws14168892', '0491a5784c6d9587f1353c2f27c64a50879413024b8c93ee56d42cf5b0dbc3e4',
        '卒', 24, None, 647, '貞觀', '二十一', 627, 649, '卒',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-quantangwen-360-kinship:l2@69': (
        's-quantangwen-360-kinship-ws1142614', '2185254cb98546fe97709acac1092be366c297c6868fb7f22df8d08f4a6a9aaf',
        '卒', 71, '天寶三載五月五日', 744, '天寶', '三', 742, 756, '天寶三載五月五日',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-xintangshu-099-boling:l102@14': (
        's-xintangshu-099-boling-ws14169232', '586ec4c8cf9ce5c6c6b5b1cb1979765e48ca7d99c5d8dfa60e2de6a1e6ecdccd',
        '賜死', 148, None, 713, '開元', '元', 713, 741, '賜死',
        'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3'),
    'c-jinshu-087-ancestry:p002@0': (
        "s-jinshu-087-ancestry-ws14158746", "2e89b9a64e27b95d7c5cfa5e612c8bbfd89467c4c5d74ddcbe220d576b6f4742", "薨", 154, "十三年", 417, "義熙", "十三", 405, 418, "十三年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-beishi-003-branches:p001@8': (
        "s-beishi-003-branches-ws14168260", "da68ec93230df7e4997fb1a2d9044104b6bfaa7e3469a136e2e906bf6a50b756", "薨", 9, "六月甲辰", 481, "太和", "五", 477, 499, "六月甲辰", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-beishi-002-branches:p001@9': (
        "s-beishi-002-branches-ws14168258", "5d33d1192fbb96192371d383e827165a9d4d30b63e58a56e2eddc7287e9228b1", "薨", 12, "正月戊子", 437, "太延", "三", 435, 439, "正月戊子", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-beishi-002-branches:p002@37': (
        "s-beishi-002-branches-ws14168258", "2abcecef8699b42b0ed5dc6b9f0272d07dcf6da11d8429c07aa6f937c162f3c3", "薨", 41, "十月己巳", 451, "正平", "元", 451, 452, "十月己巳", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-weishu-weishou-031-branches:p004@90': (
        "s-weishu-weishou-031-branches-ws14167464", "0dc953405885630ebc8a671281800ee0cd3fd077cdff8602fc0fbc2eac7d5740", "卒", 5, "八月", 501, "景明", "二", 500, 503, "八月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-liangshu-009-branches:p002@20': (
        "s-liangshu-009-branches-ws14167139", "85b7aa9a99907cc60de65be23fe6653a2c6d16ba519e24cb2d2ac786e4bfdf34", "卒", 41, "明年春", 514, "天監", "十三", 502, 519, "明年春", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-nanqishu-024-branches:p001@57': (
        "s-nanqishu-024-branches-ws14165916", "acdb1b392afa4d5b5015d6e5b54fc9b6ec4b55de26c9d9c278810d9ed1123db9", "卒", 3, "九年", 491, "永明", "九", 483, 493, "九年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-liangshu-012-branches:p003@20': (
        "s-liangshu-012-branches-ws14167146", "11aafbfbdd7c14728b0f4b7c47147f6b694dfe7d8602d9ead0d5567b73cc090d", "卒", 81, "六年十月", 507, "天監", "六", 502, 519, "六年十月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-liangshu-012-branches:p005@6': (
        "s-liangshu-012-branches-ws14167146", "31b01e942e7df2b935114f66aa671bc732e71f4c80de502f212273064cdcfa12", "卒", 153, "十年", 511, "天監", "十", 502, 519, "十年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-songshu-007-branches:p001@27': (
        "s-songshu-007-branches-ws14165036", "a5548313826a49a3a9a86a9eef847a5dd31098394d5c6da2377d570b457d6c0e", "誅", 10, "八月癸酉", 465, "永光", "元", 465, 465, "八月癸酉", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jiutangshu-012-branches:p001@5': (
        "s-jiutangshu-012-branches-ws14168547", "0d045b85403e0a76851bc960f1944333799c36c0dd25c9b493949016048b337d", "卒", 24, "九月庚申", 785, "貞元", "元", 785, 805, "九月庚申", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4"),
    'c-epitaph-liwanshun-excerpts:p001@15': (
        "s-epitaph-liwanshun-excerpts-study", "14eedf01a6be72a4b2b06a1a8add467e3738e465d494fe309544dad82c69cee3", "薨", 815, "六月六日", 661, "龍朔", "元", 661, 663, "六月六日", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jinshu-036-continued:p003@0': (
        "s-jinshu-036-continued-ws14158637", "a09c7d87c117402af2fdc4725c20788fa99e45fe3cbc09a07253101dc1af98ed", "害之", 137, "四月癸巳", 300, "永康", "元", 300, 301, "四月癸巳", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-004-continued:p001@32': (
        "s-jinshu-004-continued-ws14158566", "3478142fe213ed05c20a86d5a506aea27a2120ec71ef704c24fe588fd02e50d2", "遇害", 42, "四月癸巳", 300, "永康", "元", 300, 301, "四月癸巳", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-004-continued:p001@39': (
        "s-jinshu-004-continued-ws14158566", "3478142fe213ed05c20a86d5a506aea27a2120ec71ef704c24fe588fd02e50d2", "遇害", 42, "四月癸巳", 300, "永康", "元", 300, 301, "四月癸巳", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-034-continued:p002@0': (
        "s-jinshu-034-continued-ws14158631", "ee2c39a685381e7f10b46d09f77dfcfa5c3e062d98eed87c8e088e7f1a1d39b4", "卒", 61, "閏月", 284, "太康", "五", 280, 289, "閏月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-003-continued:p001@12': (
        "s-jinshu-003-continued-ws14158564", "fa5dd4ceb718ec01cdd764d543aa9d45d05a684ccecfea2155edf32949195b97", "卒", 14, "閏月", 284, "太康", "五", 280, 289, "閏月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-032-continued:p001@6': (
        "s-jinshu-032-continued-ws14158627", "fc5120f44e44c2f052c90d67f4e709a04f660d811a88caa0af3c842503dc530c", "崩", 133, "七年三月", 341, "咸康", "七", 335, 342, "七年三月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jinshu-035-continued:p007@10': (
        "s-jinshu-035-continued-ws14158634", "94e37a418e1ef099ce75d0633046b78c7f0481eb44210265b11e5c16abbd2021", "誅之", 58, "四月癸巳", 300, "永康", "元", 300, 301, "四月癸巳", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-chenshu-019-continued:p005@0': (
        "s-chenshu-019-continued-ws14167274", "8483803d51b82983a68735d4249fc7afa38f050fc2723ddf3575dd702bba54f4", "卒", 103, "十一年", 579, "太建", "十一", 569, 582, "十一年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-chenshu-034-continued:p003@3': (
        "s-chenshu-034-continued-ws14167310", "44a227edd6233475068aa6fb5a907d12aa80b8fba1f5b46af4c620028e007f8f", "卒", 52, "十二年", 580, "太建", "十二", 569, 582, "十二年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-liangshu-036-continued:p003@10': (
        "s-liangshu-036-continued-ws14167197", "6a6bf3998d6e3539c9b2179adeabb64b19bf4b61092c022ab9bcb8d09ad5caee", "卒", 64, "其年五月", 532, "中大通", "四", 529, 534, "其年五月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-xintangshu-102-continued:p001@67': (
        "s-xintangshu-102-continued-ws14169239", "38f8dd25aa0730eae0ed166c23dafa6f068387733a5672c0356bfaf0a86f957b", "卒", 34, "十二年", 638, "貞觀", "十二", 627, 649, "十二年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-liangshu-002-continued:p001@26': (
        "s-liangshu-002-continued-ws14167123", "467254d8f2f7ceea225b4c7a527a3d694b028d531c424f9b0ce67292829a954c", "害", 22, "五月乙亥夜", 502, "天監", "元", 502, 519, "五月乙亥夜", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=2"),
    'c-jiutangshu-003-continued:p001@17': (
        "s-jiutangshu-003-continued-ws14168793", "69f3b47e79ee07326d67bf955243442dc9a1a80da4d812e721c98297008bf0f9", "卒", 20, "五月壬申", 638, "貞觀", "十二", 627, 649, "五月壬申", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-003-continued:p002@29': (
        "s-jiutangshu-003-continued-ws14168793", "1c221f8b4979cf7f2f810e86ecb969d27fe23e5ef24635d1aeb8977b8b8b4cca", "卒於師", 32, "四月丁未", 645, "貞觀", "十九", 627, 649, "四月丁未", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zizhitongjian-200-continued:p001@7': (
        "s-zizhitongjian-200-continued-ws14175184", "0a9a3688befcad0acc1383924449e9f8701ed4d958cedcec8976805db7049e2c", "卒", 10, "是歲", 658, "顯慶", "三", 656, 661, "是歲", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-080-continued:p001@2': (
        "s-jiutangshu-080-continued-ws14168911", "a0429de79dad1b3b12e0024469fbcb9a6ef55aff7027013b1035ad30ddae2bf7", "卒", 34, "明年", 658, "顯慶", "三", 656, 661, "明年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zhoushu-023-continued:p002@0': (
        "s-zhoushu-023-continued-ws14167793", "1e35f26305a15ec0503031a4c6d9af4519f9a9fd9f1418dc732a27f87f6cfa81", "卒", 57, "十二年", 546, "大統", "十二", 535, 551, "十二年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-suishu-037-continued:p002@50': (
        "s-suishu-037-continued-ws14167961", "fa4c5b6c0e155d71b4160f4475c5bdac74023d540495f11ee8d317b4e6056509", "卒", 10, "十五年", 595, "開皇", "十五", 581, 600, "十五年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zhoushu-017-continued:p002@148': (
        "s-zhoushu-017-continued-ws14167781", "2fd7f872255e02a50efa218306c817c9fbe2004127adf5d4b4f5e0dff9ee8941", "薨", 92, "四年", 538, "大統", "四", 535, 551, "四年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-suishu-051-continued:p003@38': (
        "s-suishu-051-continued-ws14167989", "922b2ae2cb8379efb1cb5c38fb8b60e2c2843594fcbc037013bad549c4d69bae", "卒", 92, "六年", 610, "大業", "六", 605, 617, "六年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zhoushu-015-continued:p003@7': (
        "s-zhoushu-015-continued-ws14167777", "a625c97bd5dd2bbf50e2cc9d7a4d2098c1970b5f2659f0655f67b121cdc13357", "薨", 61, "三年", 568, "天和", "三", 566, 572, "三年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zhoushu-015-continued:p005@17': (
        "s-zhoushu-015-continued-ws14167777", "3e9c44aadad268532d9b6bab6c79ae6c6247dc958d08ee0276dba4fdffdab699", "薨", 111, "元年十月", 557, "明帝", "元", 557, 560, "元年十月", "https://zh.wikisource.org/w/index.php?oldid=14167753"),
    'c-zhoushu-019-continued:p003@49': (
        "s-zhoushu-019-continued-ws14167785", "13d7b3ecf98402e1542ef3d4638cc036e01c9ae5a6c4127c4428a90ac812516a", "薨", 58, "五年", 565, "保定", "五", 561, 565, "五年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-suishu-039-continued:p003@11': (
        "s-suishu-039-continued-ws14167965", "c7fb53609d5e12f7f2192aead27f919b232ab95a1b42e25a636583dacf8c1b7f", "卒", 155, "十年", 590, "開皇", "十", 581, 600, "十年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-suishu-039-continued:p006@0': (
        "s-suishu-039-continued-ws14167965", "a2a1f06012903541c1680eeebade048b222cfe6d386d7d95c297f8cc32dc7892", "卒", 227, "十七年", 597, "開皇", "十七", 581, 600, "十七年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-zhoushu-030-continued:p003@45': (
        "s-zhoushu-030-continued-ws14167809", "ebd5d2981c0c6bba612964efade6e2efc9986a108a487757f0e1188a51b26a33", "薨", 17, "三年五月", 583, "開皇", "三", 581, 600, "三年五月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-078-continued:p002@0': (
        "s-jiutangshu-078-continued-ws14168905", "f316024a403292d8d1e6b55b12977ea178bc0218b697a8cdad142a1a15f3f50a", "卒", 70, "二年", 665, "麟德", "二", 664, 666, "二年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-081-continued:p006@11': (
        "s-jiutangshu-081-continued-ws14168913", "3dc506f3ff1d08a13ad42834894526d4a3352ef76a176057cb4d7be709ffc885", "卒於家", 32, "四年", 688, "垂拱", "四", 685, 688, "四年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-081-continued:p007@1': (
        "s-jiutangshu-081-continued-ws14168913", "b6917a9b3fec935808059e86a5d412c064bf9af3621314c1d1a101f947d0188e", "病卒", 105, "三年", 670, "總章", "三", 668, 670, "三年", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-005-continued:p001@29': (
        "s-jiutangshu-005-continued-ws14168839", "580c0be2773a1564074ba8b05e5dd4e1ac825ae540de7dbc5251eea2b30f83b3", "薨", 32, "十二月辛未", 681, "開耀", "元", 681, 682, "十二月辛未", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-008-continued:p001@18': (
        "s-jiutangshu-008-continued-ws14168909", "572dc32ca6a188fa4cf4e9ba5ad62424d8bf234c235667fbb1edff1bbd29ae7e", "卒", 20, "八月己卯", 732, "開元", "二十", 713, 741, "八月己卯", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3"),
    'c-jiutangshu-167-continued:p002@10': (
        "s-jiutangshu-167-continued-ws14168658", "31b69ca1055766091d32d02797e80a3c17224d7515498684410ef17e70f6db3e", "卒", 119, "九年三月", 835, "太和", "九", 827, 835, "九年三月", "https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=4"),
    'c-zhoushu-004-continued:p001@12': (
        "s-zhoushu-004-continued-ws14167753", "930a22fffb1ecbe4f8cb7c2b27a8b5cdd0450e34ba3cc51624a7adc45323f55b", "薨", 14, "十月癸酉", 557, "明帝", "元", 557, 560, "十月癸酉", "https://zh.wikisource.org/w/index.php?oldid=14167753"),
}

def _xuanwu_reading(chapter, paragraph, person):
    """Check the annal headings as well as the ten names governed by 皆坐誅."""
    if (chapter['source']['revision_id'] != 14175165 or
            chapter['source']['permalink'] != 'https://zh.wikisource.org/w/index.php?oldid=14175165'):
        raise ValueError('unexpected witness')
    rows = chapter['paragraphs']
    if [p['id'] for p in rows] != [chapter['id'] + ':l' + str(i) for i in (164, 222, 244, 250, 254)]:
        raise ValueError('year, month and adjacent day entries required')
    digest = sha256('\n\n'.join(p['text'] for p in rows).encode()).hexdigest()
    if digest != '9d6e03ce79b8ecc71a7e31ee5aa29d45bcbe9874dab525b5dc0dcfd979b8a1e9':
        raise ValueError('武德九年六月庚申 context changed')
    # 建成 and 元吉 introduce the lists. Neither father is one of the ten.
    offsets = (6, 12, 18, 24, 30, 39, 45, 51, 57, 63)
    if paragraph is not rows[3] or person['start'] not in offsets:
        raise ValueError('person outside the two lists')
    start = person['start']
    if person['end'] != start + 2 or person['surface'] != paragraph['text'][start:start + 2]:
        raise ValueError('name does not match the annal')
    return ('s-zizhitongjian-191-xuanwu-ws14175165', sha256(paragraph['text'].encode()).hexdigest(),
            '皆坐誅', 66, '六月庚申', 626, '武德', '九', 618, 626, '六月庚申',
            'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3')


def death_bound_errors(chapters, records):
    """Keep the inference about the eldest son separate from dated deaths."""
    errors = []
    for chapter in chapters.values():
        for b in chapter['annotation'].get('death_bounds', []):
            try:
                if not _chengzong_bound(b, chapter, chapters, records):
                    errors.append('卒年界限與封王、早卒或坐誅名單不合')
            except (KeyError, ValueError, TypeError, IndexError, StopIteration):
                errors.append('卒年界限缺原文或封爵依據')
    return errors


def _chengzong_bound(b, annal, chapters, records):
    if annal['source_id'] != 's-jiutangshu-001-xuanwu-ws14168496':
        return False
    grant, incident = annal['paragraphs']
    digest = sha256('\n\n'.join(p['text'] for p in (grant, incident)).encode()).hexdigest()
    holding, = [h for r in records if r.get('record_type') == 'title_holding_assertion_set'
                for h in r['holdings'] if h['id'] == b['lower_event_id']]
    start = holding['effective_period']['start']
    subject, = [m for m in grant['mentions'] if m['id'] == b['mention_id']]
    biography = chapters['c-jiutangshu-064-guanlong']
    (row, eldest), = [(p, m) for p in biography['paragraphs'] for m in p['mentions']
                      if m['id'] == b['biography_mention_id']]
    parallel = chapters['c-zizhitongjian-191-xuanwu']
    names = parallel['paragraphs'][3]
    # Reuse the fixed witness and context check for the entire execution list.
    _xuanwu_reading(parallel, names, next(m for m in names['mentions'] if m['start'] == 6))
    return (digest == '2c1bae4d8fecaf7d5477ba12c1d6492eb6dadb4b4cfed4e5b3c39d2b1da778cd'
            and b['id'] == 'db-jiutangshu-001-xuanwu-l88-m0069'
            and b['status'] == 'editorial_inference' and b['human_reviewed'] is False
            and b['calendar'] == 'chinese_civil' and b['interpretation_note']
            and subject['person_id'] == eldest['person_id'] == b['person_id'] == holding['person_id']
            and subject['surface'] == '承宗' and holding['title'] == '太原王'
            and holding['mode'] == 'grant' and start['evidence'][0]['person_mention_id'] == subject['id']
            and b['not_before'] == start['normalized_date']['year'] == 620
            and biography['source_id'] == 's-jiutangshu-064-guanlong-ws2573897'
            and row['text'][eldest['start']:eldest['end'] + 2] == '太原王承宗早卒'
            and b['execution_list_paragraph_id'] == names['id']
            and all(m.get('person_id') != b['person_id'] for m in names['mentions'])
            and b['not_after'] == 626 and b['before_event'] == {
                'paragraph_id': incident['id'], 'date_expression': '六月庚申', 'exclusive': True})


# Biographies without a date use an independent entry for the very same person.
_PARALLEL = {
    'c-jinshu-036-continued': 'c-jinshu-004-continued',
    'c-jinshu-035-continued': 'c-jinshu-004-continued',
    'c-jinshu-034-continued': 'c-jinshu-003-continued',
    'c-zhoushu-015-continued': 'c-zhoushu-004-continued',
}


def office_year_valid(date, holding, chapters):
    """The stele and annals omit the era name at these changes of office."""
    try:
        proof, = date['evidence']
        chapter = chapters[proof['chapter_id']]
        row, = [p for p in chapter['paragraphs'] if p['id'] == proof['paragraph_id']]
        mention, = [m for m in row['mentions'] if m['id'] == proof['person_mention_id']]
        boundary = holding['effective_period']['start']
        if row['id'] == 'c-quantangwen-193-kinship:l4':
            source, digest = ('s-quantangwen-193-kinship-ws8728748',
                              'd379e5a34592e9d4ca0a72f68fa1ee0eaeece72a3b45d2cdfda917d302a66f73')
            era, lo, hi, year, num, expression = '貞觀', 627, 649, 633, '七', '七年'
            subject, term, titles = '義童', '七年', {'恒州刺史'}
        elif row['id'] == 'c-xintangshu-003-kinship:l66':
            source, digest = ('s-xintangshu-003-kinship-ws14168984',
                              'f5376b43ad26f343574eb3aeb607035e6278164b622e271823f467789cde2d0a')
            era, lo, hi, year, num, expression = '永徽', 650, 656, 652, '三', '三年正月'
            subject, term, titles = '遂良', '己巳', {'吏部尚書', '同中書門下三品'}
            opening = chapter['paragraphs'][0]
            if opening['id'] != 'c-xintangshu-003-kinship:l44' or not opening['text'].startswith('永徽元年'):
                return False
        else:
            return False
        ref, = date['references']
        return (chapter['source_id'] == source == proof['source_id']
                and sha256(row['text'].encode()).hexdigest() == digest
                and row['text'] == date['original_quote'] == proof['quote']
                and holding['person_id'] == mention['person_id'] and mention['surface'] == subject
                and holding['title'] in titles and holding['kind'] == 'office' and holding['mode'] == 'grant'
                and boundary['evidence'] == [proof] == holding['evidence']
                and boundary['normalized_date'] == date and boundary['date_expression'] == term
                and date['calendar'] == 'chinese_civil' and date['era'] == 'CE'
                and date['year'] == year == date['era_year'] and date['source_expression'] == expression
                and date['regnal_year_mapping'] == dict(kind='continued_office_year', reference_index=0,
                    start_ce_year=lo, end_ce_year=hi, regnal_year=year-lo+1,
                    source_number=num, era_name=era, source_era_name=era)
                and ref['columns'] == dict(dynasty='唐', era_name=era, first_year=str(lo), last_year=str(hi))
                and ref['url'] == 'https://dict.revised.moe.edu.tw/appendix.jsp?ID=3&page=3')
    except (KeyError, IndexError, TypeError, ValueError):
        return False


def valid(date, event, chapters):
    try:
        e, = date['evidence']
        chapter = chapters[e['chapter_id']]
        p, = [q for q in chapter['paragraphs'] if q['id'] == e['paragraph_id']]
        person, = [m for m in p['mentions'] if m['id'] == e['person_mention_id']]
        pid = p['id']
        text = p['text']
        source, digest, term, start, expression, year, era, number, lo, hi, original, url = (
            _xuanwu_reading(chapter, p, person) if chapter['id'] == 'c-zizhitongjian-191-xuanwu'
            else _READINGS[pid + '@' + str(person['start'])])
        if pid == 'c-xintangshu-099-boling:l102':
            ref, parallel_event, heading = date['references']
            witness = chapters['c-zizhitongjian-210-boling']
            if (parallel_event['quote'] != '乃追賜死於荊州'
                    or heading['quote'] != witness['paragraphs'][0]['text'].splitlines()[0]
                    or parallel_event['url'] != witness['source']['permalink']
                    or heading['url'] != parallel_event['url']):
                return False
            # The parallel account dates the death to the year only.
            row, = witness['paragraphs']
            if (witness['source_id'] != 's-zizhitongjian-210-boling-ws14175204'
                    or row['id'] != 'c-zizhitongjian-210-boling:l255'
                    or sha256(row['text'].encode()).hexdigest() !=
                    'e005f4c449b1f65f5dbfc509f9fe37fed447da4ce4a91f429cbb8d567e411838'
                    or not any(m['surface'] == '崔湜' and m['person_id'] == event['person_id']
                               for m in row['mentions'])):
                return False
        elif pid == 'c-jiutangshu-072-continued:p006':
            ref, parallel_event, heading = date['references']
            witness = chapters['c-jiutangshu-080-kinship']
            row, = [q for q in witness['paragraphs'] if q['id'] == 'c-jiutangshu-080-kinship:l38']
            quote = '二十一年，以本官檢校大理卿，尋丁父憂解。明年，起復舊職'
            if (witness['source_id'] != 's-jiutangshu-080-kinship-ws14168911'
                    or parallel_event['quote'] != quote or quote not in row['text']
                    or heading['quote'] != '二十一年' or '貞觀十年' not in row['text']
                    or parallel_event['url'] != witness['source']['permalink']
                    or heading['url'] != parallel_event['url']
                    or not any(m['surface'] == '亮' and m['person_id'] == event['person_id']
                               for m in row['mentions'])):
                return False
        else:
            ref, = date['references']
        columns = ref['columns']
        regnal = date['regnal_year_mapping']
        if (chapter['id'] in _PARALLEL and (year in (284, 300, 557))):
            parallel = chapters[_PARALLEL[chapter['id']]]
            if not any(m.get('person_id') == event['person_id']
                       and _READINGS.get(q['id'] + '@' + str(m['start']), [None] * 6)[5] == year
                       for q in parallel['paragraphs'] for m in q['mentions']):
                return False
        return (
            chapter['source_id'] == source == e['source_id']
            and sha256(text.encode()).hexdigest() == digest
            and date['original_quote'] == e['quote'] == text
            and event['event_type'] == 'death' and event['evidence'] == [e]
            and event['normalized_date'] == date
            and event['person_id'] == person['person_id'] and person['kind'] == 'person'
            and event['source_term'] == term and text.startswith(term, start)
            and event['source_anchor'] == dict(paragraph_id=pid, start=start,
                                                end=start + len(term), surface=term)
            and event['date_expression'] == expression and date['source_expression'] == original
            and date['calendar'] == 'chinese_civil' and date['era'] == 'CE'
            and year == date['year'] == date['era_year'] and lo <= year <= hi
            and regnal == dict(kind='continued_regnal_context', reference_index=0,
                              start_ce_year=lo, end_ce_year=hi, regnal_year=year-lo+1,
                              source_number=number, era_name=era, source_era_name=era)
            and columns['era_name'] == era and ref['url'] == url
            and columns['first_year'] == str(lo) and columns['last_year'] == str(hi))
    except (KeyError, IndexError, TypeError, ValueError):
        return False
