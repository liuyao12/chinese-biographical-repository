"""Checked parent–child readings in selected 新唐書世系表 cells.

Only the listed readings qualify. Empty cells and aligned columns elsewhere
do not establish a relationship. The two row numbers can differ.
"""
from hashlib import sha256

# Child -> father, revision, cell digests in that order, literal headings.
_PAIRS = {
    # 卷七十一下房氏及卷七十二下褚氏。
    'xintangshu-072c-families-t699-r0701-c05': (
        'xintangshu-072c-families-t699-r0701-c04', '14169167',
        'd327f4ac4c9ed6115d6599ac2b1f0b25c5acd1da40dcb468ba4c969cbfcd4552',
        'e8381189d498701839494114d0e74ca5529a3b1eeaef471bde2cd2f9a28a8093', '亮', '玠'),
    'xintangshu-072c-families-t699-r0701-c06': (
        'xintangshu-072c-families-t699-r0701-c05', '14169167',
        'ad520411a6b0956d4424a55f5ac4fdb9e27513f27d42a62ce5f68afb79b0a2c4',
        'd327f4ac4c9ed6115d6599ac2b1f0b25c5acd1da40dcb468ba4c969cbfcd4552', '遂賢', '亮'),
    'xintangshu-072c-families-t699-r0701-c07': (
        'xintangshu-072c-families-t699-r0701-c06', '14169167',
        'd012ac949d9eb147f2f2d783f812f2649a45c092075a35dec92f135812c89f9c',
        'ad520411a6b0956d4424a55f5ac4fdb9e27513f27d42a62ce5f68afb79b0a2c4', '兼藝', '遂賢'),
    'xintangshu-072c-families-t699-r0703-c08': (
        'xintangshu-072c-families-t699-r0701-c07', '14169167',
        'b1549c0a01d91a5c338e3d76c2fc33d9d0975440b6fd6746597824120ac8ae24',
        'd012ac949d9eb147f2f2d783f812f2649a45c092075a35dec92f135812c89f9c', '琇', '兼藝'),
    'xintangshu-072c-families-t699-r0705-c08': (
        'xintangshu-072c-families-t699-r0701-c07', '14169167',
        '02877b6808648efe26182dc4704d14712f7e5e91ed458d1ba165a903a3484881',
        'd012ac949d9eb147f2f2d783f812f2649a45c092075a35dec92f135812c89f9c', '珣', '兼藝'),
    'xintangshu-072c-families-t699-r0705-c09': (
        'xintangshu-072c-families-t699-r0705-c08', '14169167',
        'bc3fe5b955cbe39cabededa20ab9825949d124e51f65e9c04dcb047af759fadd',
        '02877b6808648efe26182dc4704d14712f7e5e91ed458d1ba165a903a3484881', '元方', '珣'),
    'xintangshu-072c-families-t699-r0707-c06': (
        'xintangshu-072c-families-t699-r0701-c05', '14169167',
        '4910fef89b941147c96d59f268102dfefca866ae463575149b7d44b2daa3f079',
        'd327f4ac4c9ed6115d6599ac2b1f0b25c5acd1da40dcb468ba4c969cbfcd4552', '遂良', '亮'),
    'xintangshu-072c-families-t699-r0707-c07': (
        'xintangshu-072c-families-t699-r0707-c06', '14169167',
        '820d7cca9f293d4c6a813f34ee19dd51095627cf3634723d10a8210da84ba7c3',
        '4910fef89b941147c96d59f268102dfefca866ae463575149b7d44b2daa3f079', '彥甫', '遂良'),
    'xintangshu-072c-families-t699-r0707-c08': (
        'xintangshu-072c-families-t699-r0707-c07', '14169167',
        'b9ece5e53a370319bee923e426c00c1812f5f190063888978edb1fe09e666eb5',
        '820d7cca9f293d4c6a813f34ee19dd51095627cf3634723d10a8210da84ba7c3', '僑', '彥甫'),
    'xintangshu-072c-families-t699-r0709-c08': (
        'xintangshu-072c-families-t699-r0707-c07', '14169167',
        '1adeaf454fd65ee92658039c7f0640f2eb8c9756d3d0dc459a3694db6a01b129',
        '820d7cca9f293d4c6a813f34ee19dd51095627cf3634723d10a8210da84ba7c3', '休', '彥甫'),
    'xintangshu-072c-families-t699-r0715-c07': (
        'xintangshu-072c-families-t699-r0707-c06', '14169167',
        'b93916a2485819c75c0729363f7c4a95fde9de0b4803b10c78da3189a27589f7',
        '4910fef89b941147c96d59f268102dfefca866ae463575149b7d44b2daa3f079', '彥沖', '遂良'),
    'xintangshu-072c-families-t699-r0715-c08': (
        'xintangshu-072c-families-t699-r0715-c07', '14169167',
        '151ae42743da3bb258ebaf5478103fbe0571141ae28e1c308dcf545e86b0f0fa',
        'b93916a2485819c75c0729363f7c4a95fde9de0b4803b10c78da3189a27589f7', '倫', '彥沖'),
    'xintangshu-072c-families-t699-r0717-c08': (
        'xintangshu-072c-families-t699-r0715-c07', '14169167',
        '2f5edb52c24258a9d962acf2c4592fbe982ef2a6407e1aee3d061cf350f394fa',
        'b93916a2485819c75c0729363f7c4a95fde9de0b4803b10c78da3189a27589f7', '儼', '彥沖'),
    'xintangshu-072c-families-t699-r0719-c07': (
        'xintangshu-072c-families-t699-r0707-c06', '14169167',
        '8de3ec385b43b703b26cb5ab2175afc72e64214dbee4d7c6ca1697e779439d48',
        '4910fef89b941147c96d59f268102dfefca866ae463575149b7d44b2daa3f079', '彥季', '遂良'),
    'xintangshu-072c-families-t699-r0719-c08': (
        'xintangshu-072c-families-t699-r0719-c07', '14169167',
        '881642fa327cd82475043403b3e266de5d765363f1c1073c12220bef190bd06b',
        '8de3ec385b43b703b26cb5ab2175afc72e64214dbee4d7c6ca1697e779439d48', '松', '彥季'),
    'xintangshu-072c-families-t699-r0721-c06': (
        'xintangshu-072c-families-t699-r0701-c05', '14169167',
        '7f7a4114aacbc0e53ed9e40f5bc80c202ab494dad54c01e48fc1a6ae9a1b1321',
        'd327f4ac4c9ed6115d6599ac2b1f0b25c5acd1da40dcb468ba4c969cbfcd4552', '遂功', '亮'),
    'xintangshu-072c-families-t699-r0723-c06': (
        'xintangshu-072c-families-t699-r0701-c05', '14169167',
        '931fe28ed50fbb72bcb1163f00c640e4df1b8897d91f8e021d3eecd5a06412f9',
        'd327f4ac4c9ed6115d6599ac2b1f0b25c5acd1da40dcb468ba4c969cbfcd4552', '逢年', '亮'),
    'xintangshu-072c-families-t699-r0723-c07': (
        'xintangshu-072c-families-t699-r0723-c06', '14169167',
        '636b06073f586603ab36e9e72052c7e77cd1aa451b3a4bad5989eb4f0aab9804',
        '931fe28ed50fbb72bcb1163f00c640e4df1b8897d91f8e021d3eecd5a06412f9', '鳴鶴', '逢年'),
    'xintangshu-072c-families-t699-r0725-c07': (
        'xintangshu-072c-families-t699-r0723-c06', '14169167',
        '959245d8ac5714951a5b2d6f4afbd68cf41ec8edfa6da955b000b08aed20dd97',
        '931fe28ed50fbb72bcb1163f00c640e4df1b8897d91f8e021d3eecd5a06412f9', '鳴謙', '逢年'),
    'xintangshu-071-xia-families-t1412-r1414-c01': (
        'xintangshu-071-xia-families-t1412-r1414-c00', '14169163',
        'c695327a0d8ff8a41e7108716d6ee7b35c77d5cfff91095a78d45280842ec3a2',
        '953dde88efb304a539df2bcc2d56f7297cdd1ff5f90bae7fa6dbfc4b4da92330', '玄齡', '彥謙'),
    'xintangshu-071-xia-families-t1412-r1414-c02': (
        'xintangshu-071-xia-families-t1412-r1414-c01', '14169163',
        'c38112b27b358ead51ab6702303b23a8455bdf332648fdd9bff0baa6d424eb03',
        'c695327a0d8ff8a41e7108716d6ee7b35c77d5cfff91095a78d45280842ec3a2', '遺直', '玄齡'),
    'xintangshu-071-xia-families-t1412-r1422-c02': (
        'xintangshu-071-xia-families-t1412-r1414-c01', '14169163',
        '67d81f8c29c3761e52fc1f096d58c104a02859fdef526e760dda12d849862b8b',
        'c695327a0d8ff8a41e7108716d6ee7b35c77d5cfff91095a78d45280842ec3a2', '遺則', '玄齡'),
    'xintangshu-071-xia-families-t1412-r1424-c02': (
        'xintangshu-071-xia-families-t1412-r1414-c01', '14169163',
        'db48df7b563a9c49988aa267d902ad883551258ee7667f914f5f5b46892df485',
        'c695327a0d8ff8a41e7108716d6ee7b35c77d5cfff91095a78d45280842ec3a2', '遺愛', '玄齡'),
    'xintangshu-071-xia-families-t1434-r1436-c03': (
        'xintangshu-071-xia-families-t1434-r1436-c02', '14169163',
        '45ec325407413c2d1f07f4372addfbb344c8d9753251a4490587248d26af97a1',
        '08d6b0352caf63a2d42a04a2f8f579d636d4d7276a1c710294d7337da1414a5f', '廣深', '謨'),
    'xintangshu-071-xia-families-t1434-r1438-c03': (
        'xintangshu-071-xia-families-t1434-r1436-c02', '14169163',
        '7d38f7c4cf9a506461f509051ee74bdb43146df434dca694c74bfd9996930992',
        '08d6b0352caf63a2d42a04a2f8f579d636d4d7276a1c710294d7337da1414a5f', '恭懿', '謨'),
    'xintangshu-071-xia-families-t1434-r1438-c04': (
        'xintangshu-071-xia-families-t1434-r1438-c03', '14169163',
        '4aee279274851df5b8e4ef1c6762815524c739945561cfd9e3457643c119a811',
        '7d38f7c4cf9a506461f509051ee74bdb43146df434dca694c74bfd9996930992', '彥雲', '恭懿'),
    'xintangshu-071-xia-families-t1434-r1438-c05': (
        'xintangshu-071-xia-families-t1434-r1438-c04', '14169163',
        '98c80de5b9163e25e4761138c20ed2ab5f9598ee9c82d8b72b53fa6f682133b7',
        '4aee279274851df5b8e4ef1c6762815524c739945561cfd9e3457643c119a811', '玄基', '彥雲'),
    'xintangshu-071-xia-families-t1434-r1438-c06': (
        'xintangshu-071-xia-families-t1434-r1438-c05', '14169163',
        'cb3145d188500fffc1fc97384c989b3a8cd0d6951f4781059b4d775b7dd074aa',
        '98c80de5b9163e25e4761138c20ed2ab5f9598ee9c82d8b72b53fa6f682133b7', '元陽', '玄基'),
    'xintangshu-071-xia-families-t1434-r1440-c06': (
        'xintangshu-071-xia-families-t1434-r1438-c05', '14169163',
        '094f8c064d9fe69ef762fc5ac75ad5fddd3dcc8948aabbdd7a96e50ab1218fb3',
        '98c80de5b9163e25e4761138c20ed2ab5f9598ee9c82d8b72b53fa6f682133b7', '融', '玄基'),
    'xintangshu-071-xia-families-t1434-r1440-c07': (
        'xintangshu-071-xia-families-t1434-r1440-c06', '14169163',
        '87d256bddcc49a5b114911216c1937e4be818462d977554cac289366793600a2',
        '094f8c064d9fe69ef762fc5ac75ad5fddd3dcc8948aabbdd7a96e50ab1218fb3', '琯', '融'),
    'xintangshu-071-xia-families-t1434-r1440-c08': (
        'xintangshu-071-xia-families-t1434-r1440-c07', '14169163',
        '16f03aed20ad6d28ffb9056fc054219a0ca5bf89584f9a93cd8d5777d82255bc',
        '87d256bddcc49a5b114911216c1937e4be818462d977554cac289366793600a2', '宗偃', '琯'),
    'xintangshu-071-xia-families-t1434-r1442-c08': (
        'xintangshu-071-xia-families-t1434-r1440-c07', '14169163',
        'fc987f3a0eb8792d6441ed96b5dc7c032fb4a2d2c085c9df167b00d4c514a30e',
        '87d256bddcc49a5b114911216c1937e4be818462d977554cac289366793600a2', '乘', '琯'),
    'xintangshu-071-xia-families-t1434-r1442-c09': (
        'xintangshu-071-xia-families-t1434-r1442-c08', '14169163',
        'bcb52e848e434d002132bb3630c455fa4bb3294b8814587438218d4fd99520af',
        'fc987f3a0eb8792d6441ed96b5dc7c032fb4a2d2c085c9df167b00d4c514a30e', '啟', '乘'),
    'xintangshu-071-xia-families-t1434-r1442-c10': (
        'xintangshu-071-xia-families-t1434-r1442-c09', '14169163',
        'a6e38cfb67017ede793322d881d1ed22c29f6ba30863e6cda33fc62fbcc0a0c0',
        'bcb52e848e434d002132bb3630c455fa4bb3294b8814587438218d4fd99520af', '越', '啟'),
    'xintangshu-071-xia-families-t1434-r1444-c08': (
        'xintangshu-071-xia-families-t1434-r1440-c07', '14169163',
        '68d3a27f7dc6cfc135ff10646bfe77a6c19d722acde49e92f1d86317a4345240',
        '87d256bddcc49a5b114911216c1937e4be818462d977554cac289366793600a2', '孺復', '琯'),
    'xintangshu-071-xia-families-t1434-r1446-c07': (
        'xintangshu-071-xia-families-t1434-r1440-c06', '14169163',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c',
        '094f8c064d9fe69ef762fc5ac75ad5fddd3dcc8948aabbdd7a96e50ab1218fb3', '璩', '融'),
    'xintangshu-071-xia-families-t1434-r1446-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        '588442ba0de0fefeb048905104f7207d2954d6dca3c48f008e0cd87824a878a9',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '履', '璩'),
    'xintangshu-071-xia-families-t1434-r1448-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        '2dc1ebb2056dddeab1aedde8c65b7202f21557167d3d2f757e594b30b842aa8b',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '潔', '璩'),
    'xintangshu-071-xia-families-t1434-r1450-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        '9de184aaf86cc2fb381108fa3c1b17b1eaaab598583fd327b95e60d8439dda4d',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '覲', '璩'),
    'xintangshu-071-xia-families-t1434-r1452-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        '1de789e1b77e77d0d1c65e6a09f05552ed3a6924d6f21c4277061d0d38fb8622',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '興', '璩'),
    'xintangshu-071-xia-families-t1434-r1454-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        'fb29f43969051c723fda69f3c8075857fcb3632b4af485d819b6fb9300b84bfa',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '奉若', '璩'),
    'xintangshu-071-xia-families-t1434-r1456-c08': (
        'xintangshu-071-xia-families-t1434-r1446-c07', '14169163',
        '86bf2db67009bd8e3824444f2f474235342549211c02198c0c49ee8e2cf1a841',
        'e36b0b029208dd35e1d35d2566c3a27fcffac3b3b983a3cc78a00799368d149c', '濟', '璩'),
    'xintangshu-071-xia-families-t1434-r1458-c07': (
        'xintangshu-071-xia-families-t1434-r1440-c06', '14169163',
        'afb4174fcc35b1adf3a714dc053f782f3994f93ee18bea6408307d9711fa46fe',
        '094f8c064d9fe69ef762fc5ac75ad5fddd3dcc8948aabbdd7a96e50ab1218fb3', '璋', '融'),
    'xintangshu-071-xia-families-t1434-r1460-c07': (
        'xintangshu-071-xia-families-t1434-r1440-c06', '14169163',
        'e70ba225d9b030f817998aeebbeb4d4a1e3003fa3945977dc683bf98f2250314',
        '094f8c064d9fe69ef762fc5ac75ad5fddd3dcc8948aabbdd7a96e50ab1218fb3', '瑜', '融'),
    'xintangshu-071-xia-families-t1434-r1462-c06': (
        'xintangshu-071-xia-families-t1434-r1438-c05', '14169163',
        'c1e44fc627ae48c0fe9e63d98da2e15756c7ec8949ebcdd2ae9ae9972ab802f0',
        '98c80de5b9163e25e4761138c20ed2ab5f9598ee9c82d8b72b53fa6f682133b7', '昶', '玄基'),
    'xintangshu-071-xia-families-t1434-r1464-c05': (
        'xintangshu-071-xia-families-t1434-r1438-c04', '14169163',
        '97768cc0ac53d1ca6862e6a545e7cca0a0a95e69a1bc906d89ac5d1bf1979e27',
        '4aee279274851df5b8e4ef1c6762815524c739945561cfd9e3457643c119a811', '玄靜', '彥雲'),
    'xintangshu-071-xia-families-t1434-r1464-c06': (
        'xintangshu-071-xia-families-t1434-r1464-c05', '14169163',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e',
        '97768cc0ac53d1ca6862e6a545e7cca0a0a95e69a1bc906d89ac5d1bf1979e27', '肱', '玄靜'),
    'xintangshu-071-xia-families-t1434-r1464-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'a33d3a52ae09230b4775b20dc2d8f47ee1af272746a8d868a50023bf38c630e0',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '岳', '肱'),
    'xintangshu-071-xia-families-t1434-r1466-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'f43f80a17838c1e84da37ef75f97614094c1249f98a43e9272ca3907757c4924',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '巒', '肱'),
    'xintangshu-071-xia-families-t1434-r1468-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        '566b938ad504525116afafa3b2efc089a24e3f8efa45b2cec90620076de904bd',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '陟', '肱'),
    'xintangshu-071-xia-families-t1434-r1470-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'a183b63e4f1414edf916ad1bf4d37fc5bf8b1374e6944c8a1503c8902714a9fe',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '武', '肱'),
    'xintangshu-071-xia-families-t1434-r1470-c08': (
        'xintangshu-071-xia-families-t1434-r1470-c07', '14169163',
        'b1409e2230e5807e1aa0439a2f7c966636ef8fe6847931440394e7bca8eea5ee',
        'a183b63e4f1414edf916ad1bf4d37fc5bf8b1374e6944c8a1503c8902714a9fe', '次卿', '武'),
    'xintangshu-071-xia-families-t1434-r1474-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        '31e3891dd59a6d279e91703eab74c525d296a8f7d3add4e92f23c166326e9f90',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '岱', '肱'),
    'xintangshu-071-xia-families-t1434-r1476-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'b943c2d250d2a474f657a0f31919221e371db2c8181ac5ec80077a4c1d51383f',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '密', '肱'),
    'xintangshu-071-xia-families-t1434-r1476-c08': (
        'xintangshu-071-xia-families-t1434-r1476-c07', '14169163',
        'd4b7acb5a187bcb5593e60330ea4619da2795e0ff739230a612d7c1d588bd224',
        'b943c2d250d2a474f657a0f31919221e371db2c8181ac5ec80077a4c1d51383f', '署', '密'),
    'xintangshu-071-xia-families-t1434-r1478-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'a0160c786d53e3b4b2b91c7c9454b8937b786c79fe0cfe29d69cfa2002772a8a',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '喦', '肱'),
    'xintangshu-071-xia-families-t1434-r1478-c08': (
        'xintangshu-071-xia-families-t1434-r1478-c07', '14169163',
        '751652a8d561bdde5b88f00d78300cc136e57963f1ce9317e88770d87cf43ccf',
        'a0160c786d53e3b4b2b91c7c9454b8937b786c79fe0cfe29d69cfa2002772a8a', '諶', '喦'),
    'xintangshu-071-xia-families-t1434-r1478-c09': (
        'xintangshu-071-xia-families-t1434-r1478-c08', '14169163',
        'a6846b581c271a89100d34636efad75c19941ec280ddab80516687ba818f5c0f',
        '751652a8d561bdde5b88f00d78300cc136e57963f1ce9317e88770d87cf43ccf', '全慶', '諶'),
    'xintangshu-071-xia-families-t1434-r1480-c08': (
        'xintangshu-071-xia-families-t1434-r1478-c07', '14169163',
        'c2f752a14d15c7d6f592ab0b22a9784c397ff098753305007fe1d8ea70604e25',
        'a0160c786d53e3b4b2b91c7c9454b8937b786c79fe0cfe29d69cfa2002772a8a', '說', '喦'),
    'xintangshu-071-xia-families-t1434-r1480-c09': (
        'xintangshu-071-xia-families-t1434-r1480-c08', '14169163',
        '2e4ca2b67761943091afe2a6cc6b9a9972acc7d3d6e059d408996eaffa01a2c7',
        'c2f752a14d15c7d6f592ab0b22a9784c397ff098753305007fe1d8ea70604e25', '夷則', '說'),
    'xintangshu-071-xia-families-t1434-r1480-c10': (
        'xintangshu-071-xia-families-t1434-r1480-c09', '14169163',
        '9554cb0a5031c2c2ff966ac808d56067c799c986bc869b270d410e1a4e6d60ea',
        '2e4ca2b67761943091afe2a6cc6b9a9972acc7d3d6e059d408996eaffa01a2c7', '千里', '夷則'),
    'xintangshu-071-xia-families-t1434-r1482-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        '86adbe0e34331cb2393283e312c8aceb2efa2fb972ce4b0da56775fea45e7c8c',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '岡', '肱'),
    'xintangshu-071-xia-families-t1434-r1484-c07': (
        'xintangshu-071-xia-families-t1434-r1464-c06', '14169163',
        'fc8cf457c2a4fa0e576772d924db99995102c7411f6eca40cfdf50587a8241e9',
        '738c82b18fcec94297c87da1478ebc0ce59564215abce29d7019ea8aaabec12e', '垂', '肱'),
    'xintangshu-071-xia-families-t1434-r1484-c08': (
        'xintangshu-071-xia-families-t1434-r1484-c07', '14169163',
        '11d2af8f4fb191ef34ce0d35e123ff5c5956395ed31f625b534284c150b6a8ec',
        'fc8cf457c2a4fa0e576772d924db99995102c7411f6eca40cfdf50587a8241e9', '挺', '垂'),
    'xintangshu-071-xia-families-t1434-r1484-c09': (
        'xintangshu-071-xia-families-t1434-r1484-c08', '14169163',
        '82346858b2a9b3de8a9c6b1f1ccb8f17783169009673ed17c4723028303fda1c',
        '11d2af8f4fb191ef34ce0d35e123ff5c5956395ed31f625b534284c150b6a8ec', '禋', '挺'),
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
