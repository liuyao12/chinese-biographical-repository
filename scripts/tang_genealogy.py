"""Checked parent–child readings in selected 新唐書世系表 cells.

Only the listed readings qualify. Empty cells and aligned columns elsewhere
do not establish a relationship. The two row numbers can differ.
"""
from hashlib import sha256

# Child -> father, revision, cell digests in that order, literal headings.
_PAIRS = {
    # 卷七十二下，博陵安平崔氏。論、涖保留表位，未依表定父。
    'xintangshu-072c-families-t1300-r1302-c01': (
        'xintangshu-072c-families-t1300-r1302-c00', '14169167',
        'e6faae29823270b49564906fa1c039beb187c8a475385834e6fc52c9bdc5dcba',
        'e985c8611a93a9ee5d7dacd80432813ada048bdbad5db7ee3f9e98464c3427f4', '仁師', '昂'),
    'xintangshu-072c-families-t1300-r1302-c02': (
        'xintangshu-072c-families-t1300-r1302-c01', '14169167',
        '78992e6acb53a1dcac998859b5626a83c9c0166f6a9a8ff380973fbf259cfae4',
        'e6faae29823270b49564906fa1c039beb187c8a475385834e6fc52c9bdc5dcba', '揣', '仁師'),
    'xintangshu-072c-families-t1300-r1304-c02': (
        'xintangshu-072c-families-t1300-r1302-c01', '14169167',
        'c927fcc3ec46979b8e40d3fb2cbcea21f746b5816defd153eb00882ead4bc8e9',
        'e6faae29823270b49564906fa1c039beb187c8a475385834e6fc52c9bdc5dcba', '擢', '仁師'),
    'xintangshu-072c-families-t1300-r1304-c03': (
        'xintangshu-072c-families-t1300-r1304-c02', '14169167',
        '0ff06588507ce567f57b79ae2514e0a4a05ad5eaecce39468c26a4ec93b0d857',
        'c927fcc3ec46979b8e40d3fb2cbcea21f746b5816defd153eb00882ead4bc8e9', '液', '擢'),
    'xintangshu-072c-families-t1300-r1304-c04': (
        'xintangshu-072c-families-t1300-r1304-c03', '14169167',
        '752324ba188778b105a8d337d9e8351d255ddce2eec25a1bd8ccc4d50b84c203',
        '0ff06588507ce567f57b79ae2514e0a4a05ad5eaecce39468c26a4ec93b0d857', '鯨', '液'),
    'xintangshu-072c-families-t1300-r1304-c05': (
        'xintangshu-072c-families-t1300-r1304-c04', '14169167',
        '62378e3ffa02ad921be159c7f05168d6207e441f0f83bca9c27b827d47bb75f5',
        '752324ba188778b105a8d337d9e8351d255ddce2eec25a1bd8ccc4d50b84c203', '昇', '鯨'),
    'xintangshu-072c-families-t1300-r1304-c06': (
        'xintangshu-072c-families-t1300-r1304-c05', '14169167',
        'd59ac69690c874c435eac2a52fba5ce93929e5294bcb5ca49e9126eca0fbe895',
        '62378e3ffa02ad921be159c7f05168d6207e441f0f83bca9c27b827d47bb75f5', '審', '昇'),
    'xintangshu-072c-families-t1300-r1304-c07': (
        'xintangshu-072c-families-t1300-r1304-c06', '14169167',
        '4416ada1d9996391aebaa2a27b5deb75fae540e962c0c4cd38a5c428b2bb3b46',
        'd59ac69690c874c435eac2a52fba5ce93929e5294bcb5ca49e9126eca0fbe895', '鏐', '審'),
    'xintangshu-072c-families-t1300-r1306-c07': (
        'xintangshu-072c-families-t1300-r1304-c06', '14169167',
        'd7319f85dd2b235c8c1e7880e00fc2a90af7e975c28e2618647a765210c7804a',
        'd59ac69690c874c435eac2a52fba5ce93929e5294bcb5ca49e9126eca0fbe895', '鉅', '審'),
    'xintangshu-072c-families-t1300-r1306-c08': (
        'xintangshu-072c-families-t1300-r1306-c07', '14169167',
        'a7ee394a3190997014d44878cf52895c782e41886152033ab327b7d110e6ca4d',
        'd7319f85dd2b235c8c1e7880e00fc2a90af7e975c28e2618647a765210c7804a', '又新', '鉅'),
    'xintangshu-072c-families-t1300-r1308-c08': (
        'xintangshu-072c-families-t1300-r1306-c07', '14169167',
        '6a95da75421cd0134a9a7ecb3c3b476f68c0337935e90aef695cbc4987010a62',
        'd7319f85dd2b235c8c1e7880e00fc2a90af7e975c28e2618647a765210c7804a', '又初', '鉅'),
    'xintangshu-072c-families-t1300-r1310-c04': (
        'xintangshu-072c-families-t1300-r1304-c03', '14169167',
        'ec33319879f3dacb6cb87bee50ecebe52d357cb753a1ee4d2fe924d41aff540d',
        '0ff06588507ce567f57b79ae2514e0a4a05ad5eaecce39468c26a4ec93b0d857', '鯢', '液'),
    'xintangshu-072c-families-t1300-r1310-c05': (
        'xintangshu-072c-families-t1300-r1310-c04', '14169167',
        '9405af5e376a2bf76fe1e76a6596ad99c39495556807820918e79176b62d35d9',
        'ec33319879f3dacb6cb87bee50ecebe52d357cb753a1ee4d2fe924d41aff540d', '曅', '鯢'),
    'xintangshu-072c-families-t1300-r1310-c06': (
        'xintangshu-072c-families-t1300-r1310-c05', '14169167',
        'dabb05eaf917120c1b177be03a53f11bdd70215edf7b96941a9df01d071fc907',
        '9405af5e376a2bf76fe1e76a6596ad99c39495556807820918e79176b62d35d9', '簡', '曅'),
    'xintangshu-072c-families-t1300-r1310-c07': (
        'xintangshu-072c-families-t1300-r1310-c06', '14169167',
        '10332f5587dacd8608d12d3ccb8e8f4d6435cda9dd5712e681a8662940b1f7dd',
        'dabb05eaf917120c1b177be03a53f11bdd70215edf7b96941a9df01d071fc907', '鐸', '簡'),
    'xintangshu-072c-families-t1300-r1310-c08': (
        'xintangshu-072c-families-t1300-r1310-c07', '14169167',
        'dad2bfc5b8796c1b00069b74c2cc7a1de1b1e5c3914413f4a90f6500f33975ba',
        '10332f5587dacd8608d12d3ccb8e8f4d6435cda9dd5712e681a8662940b1f7dd', '弘裕', '鐸'),
    'xintangshu-072c-families-t1300-r1312-c07': (
        'xintangshu-072c-families-t1300-r1310-c06', '14169167',
        'c6c6bed231dd8f05eebeceaad9a682d12780e0f6d01d61a4f76d24890ad7678b',
        'dabb05eaf917120c1b177be03a53f11bdd70215edf7b96941a9df01d071fc907', '鐔', '簡'),
    'xintangshu-072c-families-t1300-r1314-c06': (
        'xintangshu-072c-families-t1300-r1310-c05', '14169167',
        '9117988f6e5960a04455373d0d89e12168e16dfd57a01ebc2e83d8dc065c1968',
        '9405af5e376a2bf76fe1e76a6596ad99c39495556807820918e79176b62d35d9', '策', '曅'),
    'xintangshu-072c-families-t1300-r1316-c06': (
        'xintangshu-072c-families-t1300-r1310-c05', '14169167',
        'bad6367601c43a72e21f04888fc6fe10d801e3110ad5d71229ac831b9082c33c',
        '9405af5e376a2bf76fe1e76a6596ad99c39495556807820918e79176b62d35d9', '筥', '曅'),
    'xintangshu-072c-families-t1300-r1318-c02': (
        'xintangshu-072c-families-t1300-r1302-c01', '14169167',
        'b64c3888f59aeacd08ad221a835292abb6e634b3ab9558304d7c4f7c2f3a1678',
        'e6faae29823270b49564906fa1c039beb187c8a475385834e6fc52c9bdc5dcba', '攝', '仁師'),
    'xintangshu-072c-families-t1300-r1320-c02': (
        'xintangshu-072c-families-t1300-r1302-c01', '14169167',
        '142e2301e69e32be2aecca4a358ab7b3b6e4f5840e7a92589b47d20ff8be575a',
        'e6faae29823270b49564906fa1c039beb187c8a475385834e6fc52c9bdc5dcba', '挹', '仁師'),
    'xintangshu-072c-families-t1300-r1320-c03': (
        'xintangshu-072c-families-t1300-r1320-c02', '14169167',
        'a4e260fb2be4e4c9dbc525eb2fc51d4317ae12f250181b64c622b124258a9193',
        '142e2301e69e32be2aecca4a358ab7b3b6e4f5840e7a92589b47d20ff8be575a', '湜', '挹'),
    'xintangshu-072c-families-t1300-r1322-c03': (
        'xintangshu-072c-families-t1300-r1320-c02', '14169167',
        '368f973f5dbe34191c37bc2401982764768e4eab39351620cffe1339a326c322',
        '142e2301e69e32be2aecca4a358ab7b3b6e4f5840e7a92589b47d20ff8be575a', '泌', '挹'),
    'xintangshu-072c-families-t1300-r1322-c04': (
        'xintangshu-072c-families-t1300-r1322-c03', '14169167',
        '11de91e4bf13b880eb0779ef81750230db02b4997b9b294843f848cd193e35af',
        '368f973f5dbe34191c37bc2401982764768e4eab39351620cffe1339a326c322', '諷', '泌'),
    'xintangshu-072c-families-t1300-r1326-c03': (
        'xintangshu-072c-families-t1300-r1320-c02', '14169167',
        'a81baa2174464e29c8a44bcac3f6f540555a3fae115f6832bf7abbdbf923e678',
        '142e2301e69e32be2aecca4a358ab7b3b6e4f5840e7a92589b47d20ff8be575a', '滌', '挹'),
    'xintangshu-072c-families-t1300-r1330-c01': (
        'xintangshu-072c-families-t1300-r1302-c00', '14169167',
        'fb32525864880344d67e4808457283b71fc0443c6e4cbfd5bb5ec4f3d8ac43cc',
        'e985c8611a93a9ee5d7dacd80432813ada048bdbad5db7ee3f9e98464c3427f4', '仁術', '昂'),
    'xintangshu-072c-families-t1300-r1330-c02': (
        'xintangshu-072c-families-t1300-r1330-c01', '14169167',
        '1df9884419b75d8c66f28f9d6de7256e3d0bfc1ed1c3f9140dee27f93b5a928f',
        'fb32525864880344d67e4808457283b71fc0443c6e4cbfd5bb5ec4f3d8ac43cc', '晃', '仁術'),
    'xintangshu-072c-families-t1300-r1330-c03': (
        'xintangshu-072c-families-t1300-r1330-c02', '14169167',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa',
        '1df9884419b75d8c66f28f9d6de7256e3d0bfc1ed1c3f9140dee27f93b5a928f', '表', '晃'),
    'xintangshu-072c-families-t1300-r1330-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        '527311f4490094350faaa652ef2b2f45f9023c93ce9890ca87e30b6bf5d1192a',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道雅', '表'),
    'xintangshu-072c-families-t1300-r1332-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        'd198466cd5c30952da0c66f319ac3f578c8d6e226c4980e657306f8d6ea0ca2b',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道音', '表'),
    'xintangshu-072c-families-t1300-r1334-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        '02ce99e7c37a909e4720512c37dd03121d21edd0895d5b7baf5e23113590d8d0',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道融', '表'),
    'xintangshu-072c-families-t1300-r1334-c05': (
        'xintangshu-072c-families-t1300-r1334-c04', '14169167',
        '692496411907e1cdf85645283b239fed28aad55e1d0defaa212d48b64d05a5d5',
        '02ce99e7c37a909e4720512c37dd03121d21edd0895d5b7baf5e23113590d8d0', '隋', '道融'),
    'xintangshu-072c-families-t1300-r1334-c06': (
        'xintangshu-072c-families-t1300-r1334-c05', '14169167',
        '8220fa428eb2836f9ae31f28844dbe5be24a314cf0ba90a206074efab2844565',
        '692496411907e1cdf85645283b239fed28aad55e1d0defaa212d48b64d05a5d5', '筠', '隋'),
    'xintangshu-072c-families-t1300-r1334-c07': (
        'xintangshu-072c-families-t1300-r1334-c06', '14169167',
        'd36b9516b6d1f9d7d74ad29da302dac476fa28b0b1f135557bd8275284b4aadd',
        '8220fa428eb2836f9ae31f28844dbe5be24a314cf0ba90a206074efab2844565', '溥', '筠'),
    'xintangshu-072c-families-t1300-r1334-c08': (
        'xintangshu-072c-families-t1300-r1334-c07', '14169167',
        'b69a91e5a6cc1f104fe6a57ddecaab9a3f18f02cd0df87d1404003c8f326aa15',
        'd36b9516b6d1f9d7d74ad29da302dac476fa28b0b1f135557bd8275284b4aadd', '絢', '溥'),
    'xintangshu-072c-families-t1300-r1336-c05': (
        'xintangshu-072c-families-t1300-r1334-c04', '14169167',
        'c0ec5905a4c8111901a7b59d956ffdcd1c875c11f2375d790bd64c656a42001c',
        '02ce99e7c37a909e4720512c37dd03121d21edd0895d5b7baf5e23113590d8d0', '晉', '道融'),
    'xintangshu-072c-families-t1300-r1338-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        '947273c192752bef0b23538909c28af70f712a7b14cd6a8d3ab752907422f407',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道猷', '表'),
    'xintangshu-072c-families-t1300-r1340-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        '90bca0390c7f794d05ddb5d1954f993a18f33b460c1c9f83e019502f45f5ee80',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道紀', '表'),
    'xintangshu-072c-families-t1300-r1340-c05': (
        'xintangshu-072c-families-t1300-r1340-c04', '14169167',
        '3434227c8bceb39d374ba86d01fa90b7445f94f8708470884daef2ac72867308',
        '90bca0390c7f794d05ddb5d1954f993a18f33b460c1c9f83e019502f45f5ee80', '涯', '道紀'),
    'xintangshu-072c-families-t1300-r1342-c05': (
        'xintangshu-072c-families-t1300-r1340-c04', '14169167',
        '850427a43cc8558f86ce9439b568da0941db8cd3da1469ca8b9a3a953ccc5e24',
        '90bca0390c7f794d05ddb5d1954f993a18f33b460c1c9f83e019502f45f5ee80', '淘', '道紀'),
    'xintangshu-072c-families-t1300-r1344-c04': (
        'xintangshu-072c-families-t1300-r1330-c03', '14169167',
        'b059c18a44cb70fc6eb39c75d2eb496711366850d05d59ce84609e68320234d8',
        'fcc6b259eabbfbe2753f232fd188fc0dddfde46ebd4adf7b4cae0153216135aa', '道樞', '表'),
    'xintangshu-072c-families-t1300-r1344-c05': (
        'xintangshu-072c-families-t1300-r1344-c04', '14169167',
        'e0a7259470afa65c633b72456cb1469618ebc4a80d9b8d4869eda825cd1355a5',
        'b059c18a44cb70fc6eb39c75d2eb496711366850d05d59ce84609e68320234d8', '昌範', '道樞'),
    'xintangshu-072c-families-t1300-r1346-c05': (
        'xintangshu-072c-families-t1300-r1344-c04', '14169167',
        '76ec74c24ebfe9ff870b2eaa56bbe8713badbd8895be8909f6b2b77c4ae7eb72',
        'b059c18a44cb70fc6eb39c75d2eb496711366850d05d59ce84609e68320234d8', '昌遠', '道樞'),
    'xintangshu-072c-families-t1300-r1348-c05': (
        'xintangshu-072c-families-t1300-r1344-c04', '14169167',
        '393962f1b1b0bd88e7f2bab7ec0c737588a7195060744c62faf04aea164d3f2b',
        'b059c18a44cb70fc6eb39c75d2eb496711366850d05d59ce84609e68320234d8', '昌符', '道樞'),
    'xintangshu-072c-families-t1300-r1350-c05': (
        'xintangshu-072c-families-t1300-r1344-c04', '14169167',
        '12d2d97a1c05b451c36ef334f046a929d2714b08a1beb53bfcaa89b35ad91744',
        'b059c18a44cb70fc6eb39c75d2eb496711366850d05d59ce84609e68320234d8', '昌胤', '道樞'),
    'xintangshu-072c-families-t1300-r1352-c03': (
        'xintangshu-072c-families-t1300-r1330-c02', '14169167',
        'a2338d32724d53a96c92297a0d437eddbd6ab8d1796316292e6fc93aa705cfc1',
        '1df9884419b75d8c66f28f9d6de7256e3d0bfc1ed1c3f9140dee27f93b5a928f', '實', '晃'),
    # 卷七十一下，蕭瑀一支。鉞為表中原字，見惠源誌釴。
    'xintangshu-071-xia-families-t61-r0119-c03': (
        'xintangshu-071-xia-families-t61-r0119-c02', '14169163',
        '429fb1d8150472f8deb4dbfebf7fb2eab98c1e71a38e83895ae6d043605885e9',
        '056018b5e1391c098204c7573f20029fe783926b1192abcbe42d71cb4d999137', '銳', '瑀'),
    'xintangshu-071-xia-families-t61-r0119-c04': (
        'xintangshu-071-xia-families-t61-r0119-c03', '14169163',
        '3c530beb1bc2dbdbe12194746bb4874b7aabb1a0527592e062ffa43c1df4d96e',
        '429fb1d8150472f8deb4dbfebf7fb2eab98c1e71a38e83895ae6d043605885e9', '守業', '銳'),
    'xintangshu-071-xia-families-t61-r0121-c04': (
        'xintangshu-071-xia-families-t61-r0119-c03', '14169163',
        'ef59a6fb4b267499fd8025a32c4e2b604b681d75f1420bdba12055ba6b787d11',
        '429fb1d8150472f8deb4dbfebf7fb2eab98c1e71a38e83895ae6d043605885e9', '守道', '銳'),
    'xintangshu-071-xia-families-t61-r0121-c05': (
        'xintangshu-071-xia-families-t61-r0121-c04', '14169163',
        '791242ffa049ff8adaf1add7d5fea0b55bc71025e209b4222b8f568e9f7d5ccd',
        'ef59a6fb4b267499fd8025a32c4e2b604b681d75f1420bdba12055ba6b787d11', '籍', '守道'),
    'xintangshu-071-xia-families-t61-r0123-c04': (
        'xintangshu-071-xia-families-t61-r0119-c03', '14169163',
        '671e14877fa3e9c6742aceb2165f6078a3f6a9a4fbd7a16487251dc24ab6335f',
        '429fb1d8150472f8deb4dbfebf7fb2eab98c1e71a38e83895ae6d043605885e9', '守規', '銳'),
    'xintangshu-071-xia-families-t61-r0125-c03': (
        'xintangshu-071-xia-families-t61-r0119-c02', '14169163',
        '7eb0620f87377cf1a2dc978f2d2878f4b3160d7147e725526f0b5968faf66a7e',
        '056018b5e1391c098204c7573f20029fe783926b1192abcbe42d71cb4d999137', '鍇', '瑀'),
    'xintangshu-071-xia-families-t61-r0127-c03': (
        'xintangshu-071-xia-families-t61-r0119-c02', '14169163',
        'd0e0ec4a9e57d0df2cb1ab6395e1e6bcd28e3f8bf1874726a6df76225ed45470',
        '056018b5e1391c098204c7573f20029fe783926b1192abcbe42d71cb4d999137', '鉞', '瑀'),
    'xintangshu-071-xia-families-t61-r0127-c04': (
        'xintangshu-071-xia-families-t61-r0127-c03', '14169163',
        'f07db61fdf427243f328e6480973cd8e8d6e31921034a9d2226572acd9e7df46',
        'd0e0ec4a9e57d0df2cb1ab6395e1e6bcd28e3f8bf1874726a6df76225ed45470', '恕', '鉞'),
    'xintangshu-071-xia-families-t61-r0127-c05': (
        'xintangshu-071-xia-families-t61-r0127-c04', '14169163',
        'ec5aa0b36e85533d1cb7d0e78467aab994d6c5c7fe024571fa46870aea958787',
        'f07db61fdf427243f328e6480973cd8e8d6e31921034a9d2226572acd9e7df46', '定', '恕'),
    'xintangshu-072a-families-t434-r0436-c01': (
        'xintangshu-072a-families-t434-r0436-c00', '14169165',
        '0ed93bcdc01d66558bc56db62b565dda83a1a114236e959f2a47ebb83ef611c0',
        'b7d0a25e0cdd06d30e334eec172dd5ff2d762cc846f44b05da894986bbca1d10', '韶', '承'),
    'xintangshu-072a-families-t434-r0436-c02': (
        'xintangshu-072a-families-t434-r0436-c01', '14169165',
        '300eee18d18a603bb02c3323e8e3391193371b9c09a87ac0d2573a2da7352489',
        '0ed93bcdc01d66558bc56db62b565dda83a1a114236e959f2a47ebb83ef611c0', '璵', '韶'),
    'xintangshu-072a-families-t434-r0446-c02': (
        'xintangshu-072a-families-t434-r0436-c01', '14169165',
        '3862b9ebc33efb32b2bfbab605495e73e1ac65563dd3f500d801d78e49a80689',
        '0ed93bcdc01d66558bc56db62b565dda83a1a114236e959f2a47ebb83ef611c0', '瑾', '韶'),
    'xintangshu-072a-families-t434-r0446-c03': (
        'xintangshu-072a-families-t434-r0446-c02', '14169165',
        '2496aede9b3ba63b119d1615ac4bc706d4b97ab83de28dd97213f72455155703',
        '3862b9ebc33efb32b2bfbab605495e73e1ac65563dd3f500d801d78e49a80689', '蒨之', '瑾'),
    'xintangshu-072a-families-t434-r0476-c04': (
        'xintangshu-072a-families-t434-r0446-c03', '14169165',
        '6fab5eb646818f25fd249ddc96412288c3d764f15aed9f710c08711179b35a98',
        '2496aede9b3ba63b119d1615ac4bc706d4b97ab83de28dd97213f72455155703', '武卿', '蒨之'),
    'xintangshu-071a-families-t940-r0942-c01': (
        'xintangshu-071a-families-t940-r0942-c00', '14169160',
        'f1ec97e5171ab2763166487ef0c7c7ee826734c3242a003c8ac73a71faa98311',
        '6fb4b8c13317f89f8301317f4dcec2ae671ad7fefe96bb0ddb1d9215efe45ef1', '矜', '藻'),
    'xintangshu-071a-families-t940-r0942-c04': (
        'xintangshu-071a-families-t940-r0942-c03', '14169160',
        '4692fbab5b4642ba0dff6e829020e1da15df35db8b251dc8e6391e7b58d11591',
        '36b6d3296bc07bbaf1d12ff8f8d39101d565b3dc692846875fea0b2decdce228', '祥道', '林甫'),
    'xintangshu-071a-families-t940-r0942-c05': (
        'xintangshu-071a-families-t940-r0942-c04', '14169160',
        '4760e602473d4c308c6d7fe1259378b57202dd59b905e4e457b1c976a2a8b48a',
        '4692fbab5b4642ba0dff6e829020e1da15df35db8b251dc8e6391e7b58d11591', '齊賢', '祥道'),
    'xintangshu-072a-families-t434-r0476-c05': (
        'xintangshu-072a-families-t434-r0476-c04', '14169165',
        'bd632be5b4f850172221335a0b22a0d05e9eff215355b4b13c4b2d75a58d7e43',
        '6fab5eb646818f25fd249ddc96412288c3d764f15aed9f710c08711179b35a98', '玄德', '武卿'),
    'xintangshu-072a-families-t434-r0476-c06': (
        'xintangshu-072a-families-t434-r0476-c05', '14169165',
        '37de2bddbd169fbe150dd922230f1173f86aef1c046957999a7dfde812042a31',
        'bd632be5b4f850172221335a0b22a0d05e9eff215355b4b13c4b2d75a58d7e43', '義琰', '玄德'),
    'xintangshu-072a-families-t434-r0476-c07': (
        'xintangshu-072a-families-t434-r0476-c06', '14169165',
        '7a5354da19c090aa7ddff4285fd95dc19bb6dec9d46977a0e0da0cddfe2f0c45',
        '37de2bddbd169fbe150dd922230f1173f86aef1c046957999a7dfde812042a31', '起', '義琰'),
    'xintangshu-072a-families-t434-r0476-c08': (
        'xintangshu-072a-families-t434-r0476-c07', '14169165',
        '1d7b3b6010a0f8402921555ccfb59c8b567cde6013037007fb8c828edffb3c73',
        '7a5354da19c090aa7ddff4285fd95dc19bb6dec9d46977a0e0da0cddfe2f0c45', '詢甫', '起'),
    'xintangshu-072a-families-t2329-r2331-c02': (
        'xintangshu-072a-families-t2329-r2331-c01', '14169165',
        '133477d51e2fcf8d7559fd09e46808f2de533ddc7b2e82e127fb9f6fcbd2ac65',
        'e6efe6a23bc84bdb55be2ee2898705c11431fa56f13c027daccfaf82c43ff380', '貴', '宣'),
    'xintangshu-072a-families-t2329-r2331-c03': (
        'xintangshu-072a-families-t2329-r2331-c02', '14169165',
        'f678ec550e757dc770d7cecc7bdacd98a184c26b8c997dced2f465b56a46eb79',
        '133477d51e2fcf8d7559fd09e46808f2de533ddc7b2e82e127fb9f6fcbd2ac65', '永', '貴'),
    'xintangshu-072a-families-t2329-r2331-c04': (
        'xintangshu-072a-families-t2329-r2331-c03', '14169165',
        '660b9494fcba3afe6f4d507eb9edf4959176669bf454d8aa681cae73ac8ea015',
        'f678ec550e757dc770d7cecc7bdacd98a184c26b8c997dced2f465b56a46eb79', '弼', '永'),
    'xintangshu-072a-families-t2329-r2331-c05': (
        'xintangshu-072a-families-t2329-r2331-c04', '14169165',
        'bcddbfccab2cb47202211f0f72ae8d05d668cc9e3cf4635ba8c1002d366698d8',
        '660b9494fcba3afe6f4d507eb9edf4959176669bf454d8aa681cae73ac8ea015', '耀', '弼'),
    'xintangshu-072a-families-t2329-r2331-c06': (
        'xintangshu-072a-families-t2329-r2331-c05', '14169165',
        '2d79a9a6f54a73f9d0ebd25e9c1238824240ea1d4baa9305be3d761fc7ee4b35',
        'bcddbfccab2cb47202211f0f72ae8d05d668cc9e3cf4635ba8c1002d366698d8', '寬', '耀'),
    'xintangshu-072a-families-t2329-r2331-c07': (
        'xintangshu-072a-families-t2329-r2331-c06', '14169165',
        'fda436491afa70188063ca077055ddd61f2146d005ace832f8f335084b1273b8',
        '2d79a9a6f54a73f9d0ebd25e9c1238824240ea1d4baa9305be3d761fc7ee4b35', '密', '寬'),
    'xintangshu-072a-families-t2329-r2331-c08': (
        'xintangshu-072a-families-t2329-r2331-c07', '14169165',
        '56e9aaa8e09ba3040f55a87b0fe28a957c5984eea41ab630ebf01c6c862969c6',
        'fda436491afa70188063ca077055ddd61f2146d005ace832f8f335084b1273b8', '知古', '密'),
    'xintangshu-072b-families-t659-r0661-c01': (
        'xintangshu-072b-families-t659-r0661-c00', '14169169',
        '2b56286f36ed4c3fa436b2b2f44e3a0870b719e0fb30dd7d7c384d93439a002c',
        '5b7e67161fced6167cc3d3c3a9723dc30d75fdde9a073ccbd8b779e3ff666e40', '襲', '叡'),
    'xintangshu-072b-families-t659-r0661-c02': (
        'xintangshu-072b-families-t659-r0661-c01', '14169169',
        '67bada1b382c43d62ac0b49061b7ea40034f2f28400d297d509685c7bb3e1f72',
        '2b56286f36ed4c3fa436b2b2f44e3a0870b719e0fb30dd7d7c384d93439a002c', '忻', '襲'),
    'xintangshu-072b-families-t659-r0661-c03': (
        'xintangshu-072b-families-t659-r0661-c02', '14169169',
        '18069555afbcc4e186dca8656e9f3832026ec3d08571aeb067a09c56953e2188',
        '67bada1b382c43d62ac0b49061b7ea40034f2f28400d297d509685c7bb3e1f72', '子景', '忻'),
    'xintangshu-072b-families-t659-r0661-c04': (
        'xintangshu-072b-families-t659-r0661-c03', '14169169',
        'd62c5bd46d23092f9c1dd7cc6afe049d652ce8088af3df8144216d0b91b50ff0',
        '18069555afbcc4e186dca8656e9f3832026ec3d08571aeb067a09c56953e2188', '元季', '子景'),
    'xintangshu-072b-families-t659-r0661-c05': (
        'xintangshu-072b-families-t659-r0661-c04', '14169169',
        '8fdfff7fd5f7312f421e5fcda7b68c90448568ace4be19a87e612f538cf491c6',
        'd62c5bd46d23092f9c1dd7cc6afe049d652ce8088af3df8144216d0b91b50ff0', '有方', '元季'),
    'xintangshu-072b-families-t659-r0661-c06': (
        'xintangshu-072b-families-t659-r0661-c05', '14169169',
        '87ade151308196df742eee4979294d5da826933434997da8603b251ee7531250',
        '8fdfff7fd5f7312f421e5fcda7b68c90448568ace4be19a87e612f538cf491c6', '行果', '有方'),
    'xintangshu-072b-families-t659-r0661-c07': (
        'xintangshu-072b-families-t659-r0661-c06', '14169169',
        'fde31a38e438331d5eaebcd226e0e793002675b6c65cf9decc110f3dc30f1299',
        '87ade151308196df742eee4979294d5da826933434997da8603b251ee7531250', '晙', '行果'),
    'xintangshu-073a-families-t173-r0183-c01': (
        'xintangshu-073a-families-t173-r0183-c00', '14169171',
        '79fff4641233148adbc2c4cd6a193189ba34786bc5d06aee48592a755733b323',
        'ff58f5c38da16ed13f49089198551dd7bcf72fba4fe63d38e145d91db73ce12f', '憑', '恬'),
    'xintangshu-073a-families-t173-r0183-c02': (
        'xintangshu-073a-families-t173-r0183-c01', '14169171',
        'f3f0a297e84504be0c7e8fa4e8817f7f3425b02c8cf7998ef9e0251069449e58',
        '79fff4641233148adbc2c4cd6a193189ba34786bc5d06aee48592a755733b323', '叔宗', '憑'),
    'xintangshu-073a-families-t173-r0183-c03': (
        'xintangshu-073a-families-t173-r0183-c02', '14169171',
        '24ac27936cb5bb9c2b9ff170203838e7589dc350099c384fc2f6bcfaad3b3923',
        'f3f0a297e84504be0c7e8fa4e8817f7f3425b02c8cf7998ef9e0251069449e58', '世隆', '叔宗'),
    'xintangshu-073a-families-t173-r0193-c02': (
        'xintangshu-073a-families-t173-r0183-c01', '14169171',
        '4d1f601d0939caf13cd52458257c05dda7b1f9cc259df059e40922477ef4fd22',
        '79fff4641233148adbc2c4cd6a193189ba34786bc5d06aee48592a755733b323', '叔珍', '憑'),
    'xintangshu-073a-families-t173-r0193-c03': (
        'xintangshu-073a-families-t173-r0193-c02', '14169171',
        'c8881348bc3ba36dcdc55d5609a88d6bbc7c0fcbc781fbc0f43f333e25af2a21',
        '4d1f601d0939caf13cd52458257c05dda7b1f9cc259df059e40922477ef4fd22', '慶遠', '叔珍'),
    'xintangshu-073a-families-t173-r0193-c04': (
        'xintangshu-073a-families-t173-r0193-c03', '14169171',
        '2be124b7819f25caef944932e180a77f23b94604723fecbe5f19d0dc9e011061',
        'c8881348bc3ba36dcdc55d5609a88d6bbc7c0fcbc781fbc0f43f333e25af2a21', '津', '慶遠'),
    'xintangshu-073a-families-t173-r0193-c05': (
        'xintangshu-073a-families-t173-r0193-c04', '14169171',
        '95a32a36d0756dc700d3498f121e225e036def66c37301b327a48fe066892d58',
        '2be124b7819f25caef944932e180a77f23b94604723fecbe5f19d0dc9e011061', '仲禮', '津'),
    'xintangshu-073a-families-t226-r0228-c01': (
        'xintangshu-073a-families-t226-r0228-c00', '14169171',
        'ef372137634a2d2e5b728af3e20e1c8b03c6c8a1d4652f19f726fc3094a3385d',
        '5525204d3dceb34e39594088fe58cd1de9d6eba077b3a86731e3d401651dd9bb', '紹', '褒'),
    'xintangshu-073a-families-t226-r0236-c03': (
        'xintangshu-073a-families-t226-r0236-c02', '14169171',
        'c185664948f81a045f47a0199cc02fd93cceb9872acfe38f1da5f1384cda65fe',
        'e18dac49fb2303df83736c5a85b486fbb6935460cba3ee8dc4966a2c4e40d87d', '純臣', '瑗'),
    'xintangshu-073c-families-t530-r0532-c01': (
        'xintangshu-073c-families-t530-r0532-c00', '14169173',
        'b927eefef2b64b5a2e26bc6e5c62e662caf7af088e180f1687a70068c3937619',
        'c9fc87ff2b0f71c960c6fe98e98a35f075c04581153a362f025d665327e1b222', '破敵', '迴'),
    'xintangshu-073c-families-t530-r0532-c04': (
        'xintangshu-073c-families-t530-r0532-c03', '14169173',
        '7333647bd00d86323895cc0311fa2a259d2b18539ec15aa7d822b8162a4dea9b',
        '9a612f45a8c5140d0b60ad9d498d7766df696e0003c06afa16b101e991b3a3d5', '處俊', '相貴'),
    'xintangshu-073c-families-t530-r0532-c05': (
        'xintangshu-073c-families-t530-r0532-c04', '14169173',
        '824f5e6c006140802c9776f3153ea774379074d6efee7b84984b3ab746b45df1',
        '7333647bd00d86323895cc0311fa2a259d2b18539ec15aa7d822b8162a4dea9b', '北叟', '處俊'),
}


def _matches(table, cell_id, digest, name, person, mention, quote):
    fragment, pos = cell_id.rsplit('-r', 1)
    row, col = (int(n) for n in pos.split('-c'))
    cell, = (c for part in table['fragments'] if part['id'] == fragment
             for r in part['rows'] if r['id'] == fragment + '-r%04d' % row
             for c in r['cells'] if c['id'] == cell_id)
    m, = (m for m in cell['person_mentions'] if m['id'] == mention)
    return (cell['source_row'] == row and cell['column'] == col
            and cell['source_column'] == col + 1
            and quote == cell['text'] and sha256(quote.encode()).hexdigest() == digest
            and quote.startswith(name) and m['person_id'] == person
            and (m['start'], m['end'], m['surface']) == (0, len(name), name))


def genealogy_errors(e, tables, child, parent, predicate):
    try:
        key = e['subject_table_cell_id']
        dad, rev, a, b, x, y = _PAIRS[key]
        tid = key.split('-t', 1)[0]
        table = tables[tid]
        src = table['source']
        if (predicate == 'father' and child and parent and child != parent
                and e['kind'] == 'table_cell' and 'paragraph_id' not in e
                and e['relationship_layout'] == 'tang_genealogy_columns'
                and e['table_id'] == table['id'] == tid and e['table_cell_id'] == dad
                and int(key[-2:]) == int(dad[-2:]) + 1
                and e['work_id'] == src['work_id'] == 'w-xintangshu'
                and e['book_id'] == src['book_id'] == 'b-' + tid.removesuffix('-families')
                and e['chapter_id'] == src['chapter_id'] == 'table-chapter-' + tid
                and e['source_id'] == src['id'] == 'table-witness-' + tid
                and e['source_revision'] == src['revision'] == rev
                and src['revision_url'] == 'https://zh.wikisource.org/w/index.php?oldid=' + rev
                and _matches(table, key, a, x, child, e['subject_mention_id'], e['subject_quote'])
                and _matches(table, dad, b, y, parent, e['object_mention_id'], e['quote'])):
            return []
    except (AttributeError, KeyError, TypeError, ValueError):
        pass
    return ['世系表父子須與覆核的原表版本、世次、兩格文字及人名相符']
