"""Checked parent–child readings in selected 新唐書世系表 cells.

Only the listed readings qualify. Empty cells and aligned columns elsewhere
do not establish a relationship. The two row numbers can differ.
"""
from hashlib import sha256

# Child -> father, revision, cell digests in that order, literal headings.
_PAIRS = {
    # 皇甫氏。
    'xintangshu-075c-families-t220-r0222-c01': (
        'xintangshu-075c-families-t220-r0222-c00', '14169183',
        '2167387f36d7c90ecc9bb2b2e780fa42e41d1025d443b273f732d1f5a60c0d60',
        'f9b656fda383c90218b8a19ccf223510b0473a09cd15f6a437aa15fa87fa1c02', '文亮', '珍義'),
    'xintangshu-075c-families-t220-r0222-c02': (
        'xintangshu-075c-families-t220-r0222-c01', '14169183',
        '1af797a089c7e3caa4d37fad48c804a7fdca7848c9bbd604c74ae17759ee8000',
        '2167387f36d7c90ecc9bb2b2e780fa42e41d1025d443b273f732d1f5a60c0d60', '鏡幾', '文亮'),
    'xintangshu-075c-families-t220-r0222-c03': (
        'xintangshu-075c-families-t220-r0222-c02', '14169183',
        '6378ac862c70daf95c3e3a8881b7e69693e472ae3f106d9f97bbd308a48b8b34',
        '1af797a089c7e3caa4d37fad48c804a7fdca7848c9bbd604c74ae17759ee8000', '恂', '鏡幾'),
    'xintangshu-075c-families-t220-r0222-c04': (
        'xintangshu-075c-families-t220-r0222-c03', '14169183',
        'a33d3a52ae09230b4775b20dc2d8f47ee1af272746a8d868a50023bf38c630e0',
        '6378ac862c70daf95c3e3a8881b7e69693e472ae3f106d9f97bbd308a48b8b34', '岳', '恂'),
    'xintangshu-075c-families-t220-r0224-c04': (
        'xintangshu-075c-families-t220-r0222-c03', '14169183',
        'a0160c786d53e3b4b2b91c7c9454b8937b786c79fe0cfe29d69cfa2002772a8a',
        '6378ac862c70daf95c3e3a8881b7e69693e472ae3f106d9f97bbd308a48b8b34', '喦', '恂'),
    'xintangshu-075c-families-t220-r0226-c03': (
        'xintangshu-075c-families-t220-r0226-c02', '14169183',
        'cb0e943b296f3260fb224dc6181cfff0a9317a7b1b75b753ca9afd0efb1974e9',
        '3c3fe4eb72f5f32247e799103d2c112a8ec5b7e58905312fdb4c5e9edf5fb2f0', '憬', '隣幾'),
    'xintangshu-075c-families-t220-r0228-c03': (
        'xintangshu-075c-families-t220-r0226-c02', '14169183',
        '8c288d596b711d2afef339b99bbd265c8950063b4c8bdd99fb05fc322a46c19f',
        '3c3fe4eb72f5f32247e799103d2c112a8ec5b7e58905312fdb4c5e9edf5fb2f0', '悰', '隣幾'),
    'xintangshu-075c-families-t220-r0230-c03': (
        'xintangshu-075c-families-t220-r0226-c02', '14169183',
        '3e6c0cc9df0446356be60522862434b7369f9337b3e3401b3e645967092532c2',
        '3c3fe4eb72f5f32247e799103d2c112a8ec5b7e58905312fdb4c5e9edf5fb2f0', '愔', '隣幾'),
    'xintangshu-075c-families-t220-r0232-c03': (
        'xintangshu-075c-families-t220-r0226-c02', '14169183',
        '8cc86738e0c503bb46fdd8f5e66e9c2fe1ead67d8469a7459d451716e51b9f8b',
        '3c3fe4eb72f5f32247e799103d2c112a8ec5b7e58905312fdb4c5e9edf5fb2f0', '愉', '隣幾'),
    'xintangshu-075c-families-t220-r0232-c04': (
        'xintangshu-075c-families-t220-r0232-c03', '14169183',
        '8e50f1f157e2baea0f0c61e12e08e85516d7557c6b8baadb1131ea1d7fcfa214',
        '8cc86738e0c503bb46fdd8f5e66e9c2fe1ead67d8469a7459d451716e51b9f8b', '鏞', '愉'),
    'xintangshu-075c-families-t220-r0232-c05': (
        'xintangshu-075c-families-t220-r0232-c04', '14169183',
        '6331bc4fd8a4dd8b6b8a0ce84e776e4745874c8645dfb5fb3c2d7647a541919a',
        '8e50f1f157e2baea0f0c61e12e08e85516d7557c6b8baadb1131ea1d7fcfa214', '璥', '鏞'),
    'xintangshu-075c-families-t220-r0234-c05': (
        'xintangshu-075c-families-t220-r0232-c04', '14169183',
        '266a1010f23c0581e6b881bca70c06d28f6b30ffb05690e3a59b0a9fc45a8236',
        '8e50f1f157e2baea0f0c61e12e08e85516d7557c6b8baadb1131ea1d7fcfa214', '珧', '鏞'),
    'xintangshu-075c-families-t220-r0236-c04': (
        'xintangshu-075c-families-t220-r0232-c03', '14169183',
        'f9255561548f2c99f7c2073ffa48a824ec155dce38e631174838b7904695d5d0',
        '8cc86738e0c503bb46fdd8f5e66e9c2fe1ead67d8469a7459d451716e51b9f8b', '鎛', '愉'),
    'xintangshu-075c-families-t220-r0236-c05': (
        'xintangshu-075c-families-t220-r0236-c04', '14169183',
        'fd925700c4e3f6cbaf5f636fed846e7ca119a278728400c379643c26a40d82c9',
        'f9255561548f2c99f7c2073ffa48a824ec155dce38e631174838b7904695d5d0', '珪', '鎛'),
    'xintangshu-075c-families-t220-r0236-c06': (
        'xintangshu-075c-families-t220-r0236-c05', '14169183',
        'bd31528636c91f5ac562b313709db989effb2500c4587651267254dde7638f65',
        'fd925700c4e3f6cbaf5f636fed846e7ca119a278728400c379643c26a40d82c9', '蘊', '珪'),
    'xintangshu-075c-families-t220-r0238-c02': (
        'xintangshu-075c-families-t220-r0222-c01', '14169183',
        '6ed281a8232427cdf61de8a021652cf75d3d153514d3d1d941ba0c22015b6466',
        '2167387f36d7c90ecc9bb2b2e780fa42e41d1025d443b273f732d1f5a60c0d60', '知常', '文亮'),
    'xintangshu-075c-families-t220-r0238-c03': (
        'xintangshu-075c-families-t220-r0238-c02', '14169183',
        'b3f86cb3064244c6ef66536e73238cccb7720dcad224ec0ac27e80507e003f77',
        '6ed281a8232427cdf61de8a021652cf75d3d153514d3d1d941ba0c22015b6466', '懌', '知常'),
    'xintangshu-075c-families-t220-r0240-c03': (
        'xintangshu-075c-families-t220-r0238-c02', '14169183',
        '622d11462d635c67e1255eb50dd93d704d2f40c0c04532a2f216fb821ffd9a99',
        '6ed281a8232427cdf61de8a021652cf75d3d153514d3d1d941ba0c22015b6466', '悟', '知常'),
    'xintangshu-075c-families-t220-r0242-c01': (
        'xintangshu-075c-families-t220-r0222-c00', '14169183',
        '09d3a09e2e127f66c9b2b0f70667543df21fd23c2e30dc3551d4f6c46c2a98d6',
        'f9b656fda383c90218b8a19ccf223510b0473a09cd15f6a437aa15fa87fa1c02', '文房', '珍義'),
    'xintangshu-075c-families-t220-r0242-c02': (
        'xintangshu-075c-families-t220-r0242-c01', '14169183',
        'a347830c87a206c88732c3f86e884a770b8a149ef81070933aacd70da5e707d0',
        '09d3a09e2e127f66c9b2b0f70667543df21fd23c2e30dc3551d4f6c46c2a98d6', '希莊', '文房'),
    'xintangshu-075c-families-t220-r0242-c03': (
        'xintangshu-075c-families-t220-r0242-c02', '14169183',
        'f2e50599f148f0c04c62e98709fcc4c80ca69185ea15b3beef4980f2c27d705a',
        'a347830c87a206c88732c3f86e884a770b8a149ef81070933aacd70da5e707d0', '翼', '希莊'),
    'xintangshu-075c-families-t220-r0242-c04': (
        'xintangshu-075c-families-t220-r0242-c03', '14169183',
        '30af109f2266a93f10510222181e69af5622ae758b89f93563c9ec20bd367332',
        'f2e50599f148f0c04c62e98709fcc4c80ca69185ea15b3beef4980f2c27d705a', '准', '翼'),
    # 竇氏、豆盧氏。
    'xintangshu-071-xia-families-t145-r0449-c01': (
        'xintangshu-071-xia-families-t145-r0149-c00', '14169163',
        'fab45ec3b1ff59d714b8a4016692806d26b87eab95e67a46e924aeb7c4d4a9fb',
        'e69d19946a675cf7925dc817800e05b0b9955fdb5db5f779630ebe521ddd4c7a', '招賢', '毅'),
    'xintangshu-071-xia-families-t145-r0449-c02': (
        'xintangshu-071-xia-families-t145-r0449-c01', '14169163',
        '6dfc8d18e5d4b8b68e692f217917d78cba298cc7224393595ea5b9cf3960349f',
        'fab45ec3b1ff59d714b8a4016692806d26b87eab95e67a46e924aeb7c4d4a9fb', '孝宣', '招賢'),
    'xintangshu-071-xia-families-t145-r0451-c02': (
        'xintangshu-071-xia-families-t145-r0449-c01', '14169163',
        '135997ede76f806043dc444ddb9d6187d59e94df0b60f9e964dd5258d10e4a3f',
        'fab45ec3b1ff59d714b8a4016692806d26b87eab95e67a46e924aeb7c4d4a9fb', '紹宣', '招賢'),
    'xintangshu-071-xia-families-t145-r0451-c03': (
        'xintangshu-071-xia-families-t145-r0449-c02', '14169163',
        'b200aec4a0750c02548892ee56f3d8177bb25785120a708bbeed8c8c892b94f1',
        '6dfc8d18e5d4b8b68e692f217917d78cba298cc7224393595ea5b9cf3960349f', '德藏', '孝宣'),
    'xintangshu-071-xia-families-t145-r0451-c04': (
        'xintangshu-071-xia-families-t145-r0451-c03', '14169163',
        'fdcf31aa02cdd9472529fa7fa568019bc7f47bfd200a9274dcfd3663b85a4532',
        'b200aec4a0750c02548892ee56f3d8177bb25785120a708bbeed8c8c892b94f1', '靈運', '德藏'),
    'xintangshu-071-xia-families-t145-r0451-c05': (
        'xintangshu-071-xia-families-t145-r0451-c04', '14169163',
        'b4f4699530a9600135649ffb005d74d674a92fc1e44b1647867c8e577cf69255',
        'fdcf31aa02cdd9472529fa7fa568019bc7f47bfd200a9274dcfd3663b85a4532', '琛', '靈運'),
    'xintangshu-071-xia-families-t145-r0451-c06': (
        'xintangshu-071-xia-families-t145-r0451-c05', '14169163',
        'c310179198603e3033a3fc6048c13b68a0611db70c369a5b00f93497ed9ddd63',
        'b4f4699530a9600135649ffb005d74d674a92fc1e44b1647867c8e577cf69255', '溫', '琛'),
    'xintangshu-071-xia-families-t145-r0451-c07': (
        'xintangshu-071-xia-families-t145-r0451-c06', '14169163',
        '8d9949478c9f2e485af91fc42159dec8be3864b38c75278ce200694e45ca44df',
        'c310179198603e3033a3fc6048c13b68a0611db70c369a5b00f93497ed9ddd63', '承胤', '溫'),
    'xintangshu-071-xia-families-t145-r0451-c08': (
        'xintangshu-071-xia-families-t145-r0451-c07', '14169163',
        '16b66c9071906234dfc4c0d452dcfec0e79c122fc107c35792146be0c867afdb',
        '8d9949478c9f2e485af91fc42159dec8be3864b38c75278ce200694e45ca44df', '邈', '承胤'),
    'xintangshu-071-xia-families-t145-r0453-c08': (
        'xintangshu-071-xia-families-t145-r0451-c07', '14169163',
        '50d8a7e199bf8c6f6925fdb10f7fc03784a23dbe4f7e48bcffeda2e71d23f519',
        '8d9949478c9f2e485af91fc42159dec8be3864b38c75278ce200694e45ca44df', '遂', '承胤'),
    'xintangshu-071-xia-families-t145-r0455-c08': (
        'xintangshu-071-xia-families-t145-r0451-c07', '14169163',
        'd63a80f90e286dfa52545bd2930e43c7b13f77f4274c1a66b4fbd80287e6b2f9',
        '8d9949478c9f2e485af91fc42159dec8be3864b38c75278ce200694e45ca44df', '連', '承胤'),
    'xintangshu-074c-families-t263-r0265-c05': (
        'xintangshu-074c-families-t263-r0265-c04', '14169177',
        '988de289fc462c5c4530d32df92701562368ee6b5438da741c6be56b0ae52c08',
        '9a7c7b4e8b689833aa2ea5cd6d37f6c2f1ba2a8a50761c79e805a8c172cb62e8', '寬', '通'),
    'xintangshu-074c-families-t263-r0265-c08': (
        'xintangshu-074c-families-t263-r0265-c07', '14169177',
        '4f1c711a2057011652ac520712ef54fa7fb7ab5aacde667463c8f6a429a080cf',
        '174ed1cd3025beb3e87657ff0c9b0b9c1ddd489f43900fe3ff45b5c03fe84670', '靈昭', '欽望'),
    'xintangshu-074c-families-t263-r0265-c09': (
        'xintangshu-074c-families-t263-r0265-c08', '14169177',
        'bd19d48af76441350941159ccafa6f362b3d977e4e419cac21f3565c768436d7',
        '4f1c711a2057011652ac520712ef54fa7fb7ab5aacde667463c8f6a429a080cf', '器', '靈昭'),
    'xintangshu-074c-families-t263-r0265-c10': (
        'xintangshu-074c-families-t263-r0265-c09', '14169177',
        '8ec1faf6874828513d7176954e67a45a0d6b9aea9db0b5c2659e9b1b07b19ed7',
        'bd19d48af76441350941159ccafa6f362b3d977e4e419cac21f3565c768436d7', '鶚', '器'),
    'xintangshu-074c-families-t263-r0265-c11': (
        'xintangshu-074c-families-t263-r0265-c10', '14169177',
        '0139e3b5c1394bb34995ff68be5f88fac66e3b250f507baabe167d59423f584f',
        '8ec1faf6874828513d7176954e67a45a0d6b9aea9db0b5c2659e9b1b07b19ed7', '署', '鶚'),
    'xintangshu-074c-families-t263-r0277-c06': (
        'xintangshu-074c-families-t263-r0265-c05', '14169177',
        '47198a296fa0fae1bccabaf06470431ab4358c71533356aafe7204a46ac95a11',
        '988de289fc462c5c4530d32df92701562368ee6b5438da741c6be56b0ae52c08', '懷讓', '寬'),
    'xintangshu-074c-families-t263-r0277-c07': (
        'xintangshu-074c-families-t263-r0277-c06', '14169177',
        '325456db3423d8866a63c6f0da7f8ccdadc25d7301466487c13802ab2de0fa1a',
        '47198a296fa0fae1bccabaf06470431ab4358c71533356aafe7204a46ac95a11', '貞松', '懷讓'),
    'xintangshu-074c-families-t263-r0277-c08': (
        'xintangshu-074c-families-t263-r0277-c07', '14169177',
        '28120a337b9e054d3156470bf3c8da6b5407628023ee29271eca2eaf64630ef1',
        '325456db3423d8866a63c6f0da7f8ccdadc25d7301466487c13802ab2de0fa1a', '光祚', '貞松'),
    'xintangshu-074c-families-t263-r0277-c09': (
        'xintangshu-074c-families-t263-r0277-c08', '14169177',
        '9c35705b3d3dcd5b932d8a553667624bcf71852e902dcfc5d8cded0b855c2cec',
        '28120a337b9e054d3156470bf3c8da6b5407628023ee29271eca2eaf64630ef1', '建', '光祚'),
    # 河東裴氏、河南長孫氏、獨孤氏及婚親。
    'xintangshu-071a-families-t19-r0021-c01': (
        'xintangshu-071a-families-t19-r0021-c00', '14169160',
        '9dac4d6335468b04f9931b571d37d7530dbf4a5eb59801b6ae593e6f8864b1a5',
        'f1810f3084f4362f3aa3e758baf1306e0a25c2cb6b2c153f011437a795cc7889', '會', '景惠'),
    'xintangshu-071a-families-t19-r0021-c02': (
        'xintangshu-071a-families-t19-r0021-c01', '14169160',
        '110a09fbb4568f46889d5c205931154dfc30b39f4b0c78d64f3f52f39105cb4c',
        '9dac4d6335468b04f9931b571d37d7530dbf4a5eb59801b6ae593e6f8864b1a5', '韜', '會'),
    'xintangshu-071a-families-t19-r0021-c03': (
        'xintangshu-071a-families-t19-r0021-c02', '14169160',
        '024685bac395319a2513eac9ea0cbf32080dd56fcab343f6e67d0c9c9d363749',
        '110a09fbb4568f46889d5c205931154dfc30b39f4b0c78d64f3f52f39105cb4c', '融', '韜'),
    'xintangshu-071a-families-t19-r0021-c04': (
        'xintangshu-071a-families-t19-r0021-c03', '14169160',
        '708f095622fe23b9938ebf97307ee097699a534a4ef172598b0b4f7911000cba',
        '024685bac395319a2513eac9ea0cbf32080dd56fcab343f6e67d0c9c9d363749', '孝瑜', '融'),
    'xintangshu-071a-families-t19-r0021-c05': (
        'xintangshu-071a-families-t19-r0021-c04', '14169160',
        'a9602a8a2231fe8cac4eebe13a82de2aa908380328174d167f3ecd8d5f2b3344',
        '708f095622fe23b9938ebf97307ee097699a534a4ef172598b0b4f7911000cba', '該', '孝瑜'),
    'xintangshu-071a-families-t19-r0025-c05': (
        'xintangshu-071a-families-t19-r0021-c04', '14169160',
        '1b23f3bd0f5e4c2254418ab618a98d6447e1941d1d97bb94b5201538de0f6a1a',
        '708f095622fe23b9938ebf97307ee097699a534a4ef172598b0b4f7911000cba', '褘', '孝瑜'),
    'xintangshu-071a-families-t19-r0027-c05': (
        'xintangshu-071a-families-t19-r0021-c04', '14169160',
        'df9553dd6fa98152c13b88e54a1aa4fb0fefb278627df7d30ab7d3b7a7d7b726',
        '708f095622fe23b9938ebf97307ee097699a534a4ef172598b0b4f7911000cba', '爽', '孝瑜'),
    'xintangshu-071a-families-t19-r0029-c05': (
        'xintangshu-071a-families-t19-r0021-c04', '14169160',
        '303ccbb2a2ea9b3502926d8273794019d284b22e76427e0a771a18b0742ee4c2',
        '708f095622fe23b9938ebf97307ee097699a534a4ef172598b0b4f7911000cba', '寂', '孝瑜'),
    'xintangshu-071a-families-t19-r0029-c06': (
        'xintangshu-071a-families-t19-r0029-c05', '14169160',
        '9cc7e74a0df85fdd00179376e91c26379c13956a5f9a5fa303a61910dcf37b83',
        '303ccbb2a2ea9b3502926d8273794019d284b22e76427e0a771a18b0742ee4c2', '律師', '寂'),
    'xintangshu-071a-families-t19-r0029-c07': (
        'xintangshu-071a-families-t19-r0029-c06', '14169160',
        'ae747181af9b757dcd8800c2cfc471579cb7bcc98f26557abb6b6a6608d11667',
        '9cc7e74a0df85fdd00179376e91c26379c13956a5f9a5fa303a61910dcf37b83', '承光', '律師'),
    'xintangshu-071a-families-t19-r0031-c07': (
        'xintangshu-071a-families-t19-r0029-c06', '14169160',
        '2873508cacd3b4484f521632258d7719337bb198cbfcd685742295e572fb748a',
        '9cc7e74a0df85fdd00179376e91c26379c13956a5f9a5fa303a61910dcf37b83', '承祿', '律師'),
    'xintangshu-071a-families-t19-r0031-c08': (
        'xintangshu-071a-families-t19-r0031-c07', '14169160',
        'a6c2f2fc3d55a81a231d1f1e50a2f4421d8a8eca59c1e645d9a2b86ea98e7049',
        '2873508cacd3b4484f521632258d7719337bb198cbfcd685742295e572fb748a', '景僊', '承祿'),
    'xintangshu-071a-families-t19-r0033-c06': (
        'xintangshu-071a-families-t19-r0029-c05', '14169160',
        'f2f7ba0b752cd65b0240d0e573bb9c4d5a2cd97de5da8c0700d07d3306b6c5a6',
        '303ccbb2a2ea9b3502926d8273794019d284b22e76427e0a771a18b0742ee4c2', '法師', '寂'),
    'xintangshu-071a-families-t19-r0035-c01': (
        'xintangshu-071a-families-t19-r0021-c00', '14169160',
        'a00255334a2309195654965c6165b4ec10915b9aa527608c264943b776686e89',
        'f1810f3084f4362f3aa3e758baf1306e0a25c2cb6b2c153f011437a795cc7889', '他', '景惠'),
    'xintangshu-071a-families-t19-r0035-c02': (
        'xintangshu-071a-families-t19-r0035-c01', '14169160',
        '7a310b00975b1df89ad6372e7ebdc21aa634e058e54d687b0ae27e105a17c88a',
        'a00255334a2309195654965c6165b4ec10915b9aa527608c264943b776686e89', '讓之', '他'),
    'xintangshu-071a-families-t19-r0041-c02': (
        'xintangshu-071a-families-t19-r0035-c01', '14169160',
        '6cb430b9bae5a845a226657dafb39285a1ad1fbbe93b5fa20b1f6f36da19504b',
        'a00255334a2309195654965c6165b4ec10915b9aa527608c264943b776686e89', '訥之', '他'),
    'xintangshu-071a-families-t19-r0045-c03': (
        'xintangshu-071a-families-t19-r0041-c02', '14169160',
        '79d68989f823d5310db825cb817c92121a097cba45c31aa7bf65b1dfd06a7d50',
        '6cb430b9bae5a845a226657dafb39285a1ad1fbbe93b5fa20b1f6f36da19504b', '世矩', '訥之'),
    'xintangshu-071a-families-t19-r0045-c04': (
        'xintangshu-071a-families-t19-r0045-c03', '14169160',
        'af8e04f24c340ebfe645a5bfa894b580f828d37a0daab294e9a97a20fcf67944',
        '79d68989f823d5310db825cb817c92121a097cba45c31aa7bf65b1dfd06a7d50', '宣機', '世矩'),
    'xintangshu-071a-families-t19-r0047-c04': (
        'xintangshu-071a-families-t19-r0045-c03', '14169160',
        'fe344a360315b9026c47f963ce23fa7c409b4fd5ec0b5bb9da12d176e28a8247',
        '79d68989f823d5310db825cb817c92121a097cba45c31aa7bf65b1dfd06a7d50', '奉高', '世矩'),
    'xintangshu-071a-families-t19-r0047-c05': (
        'xintangshu-071a-families-t19-r0047-c04', '14169160',
        'e933f1f32c2cf8207131e78c4a6624a01fbb2920df81914ffc0d7c62aa353ee1',
        'fe344a360315b9026c47f963ce23fa7c409b4fd5ec0b5bb9da12d176e28a8247', '延慶', '奉高'),
    'xintangshu-071a-families-t19-r0049-c04': (
        'xintangshu-071a-families-t19-r0045-c03', '14169160',
        '9c75f5c6ce89a4975e23a8fdf958fabcf156f1a42a9a7c58c3ac74cca0137088',
        '79d68989f823d5310db825cb817c92121a097cba45c31aa7bf65b1dfd06a7d50', '善昌', '世矩'),
    'xintangshu-072a-families-t14-r0032-c01': (
        'xintangshu-072a-families-t14-r0032-c00', '14169165',
        'dbd4e5caf850042c1273e6559f45cd18110122a86947685ef821e3b58bad466b',
        '0c6fe407db977f9ada2a3a0e241479095d3ef24c8e30be5b17305bd0101867bc', '敞', '兕'),
    'xintangshu-072a-families-t14-r0032-c02': (
        'xintangshu-072a-families-t14-r0032-c01', '14169165',
        '186497303b2c7dd7f1c01d6e8699b15526af0816ea726e5c7102a600a1144746',
        'dbd4e5caf850042c1273e6559f45cd18110122a86947685ef821e3b58bad466b', '无慮', '敞'),
    'xintangshu-072a-families-t14-r0034-c01': (
        'xintangshu-072a-families-t14-r0032-c00', '14169165',
        'c28f18b5dffc4941463ade286ffda1fd6736bb21470cc7806d717a4ae9e8996f',
        '0c6fe407db977f9ada2a3a0e241479095d3ef24c8e30be5b17305bd0101867bc', '熾', '兕'),
    'xintangshu-072a-families-t14-r0034-c02': (
        'xintangshu-072a-families-t14-r0034-c01', '14169165',
        '209fe39fabe1d5ad61c92ff267ff3dab2043e531a0d2194404769b22fba7fd09',
        'c28f18b5dffc4941463ade286ffda1fd6736bb21470cc7806d717a4ae9e8996f', '安世', '熾'),
    'xintangshu-072a-families-t14-r0034-c03': (
        'xintangshu-072a-families-t14-r0034-c02', '14169165',
        'd3d180651156bd6c7f53c8e7da0d861c3bdb465024c48b32b7c4306b8e79877c',
        '209fe39fabe1d5ad61c92ff267ff3dab2043e531a0d2194404769b22fba7fd09', '祥', '安世'),
    'xintangshu-072a-families-t14-r0036-c01': (
        'xintangshu-072a-families-t14-r0032-c00', '14169165',
        'bba5347fe160b1c108a568ed76a5cbf413f43d119a7ec091019ccda7f95c800c',
        '0c6fe407db977f9ada2a3a0e241479095d3ef24c8e30be5b17305bd0101867bc', '晟', '兕'),
    'xintangshu-072a-families-t14-r0044-c02': (
        'xintangshu-072a-families-t14-r0036-c01', '14169165',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811',
        'bba5347fe160b1c108a568ed76a5cbf413f43d119a7ec091019ccda7f95c800c', '无忌', '晟'),
    'xintangshu-072a-families-t14-r0044-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '732af373825405c25bec537ad941905c76b4236bf32cecc946d63258edb492ba',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '沖', '无忌'),
    'xintangshu-072a-families-t14-r0044-c04': (
        'xintangshu-072a-families-t14-r0044-c03', '14169165',
        '6f367c862bb56dfd38cec6279d1b575cd67cfadb02af437837f99cee0c766f72',
        '732af373825405c25bec537ad941905c76b4236bf32cecc946d63258edb492ba', '延', '沖'),
    'xintangshu-072a-families-t14-r0044-c05': (
        'xintangshu-072a-families-t14-r0044-c04', '14169165',
        '9614647de31a36a19f4d6d1dd32da07579fbe257f428bb089708a52b7efa81a7',
        '6f367c862bb56dfd38cec6279d1b575cd67cfadb02af437837f99cee0c766f72', '元翼', '延'),
    'xintangshu-072a-families-t14-r0044-c06': (
        'xintangshu-072a-families-t14-r0044-c05', '14169165',
        '9e7632cc212f43482fbc07ee233f171cd428cb446032397d6e053cc056f0e26a',
        '9614647de31a36a19f4d6d1dd32da07579fbe257f428bb089708a52b7efa81a7', '訓', '元翼'),
    'xintangshu-072a-families-t14-r0044-c07': (
        'xintangshu-072a-families-t14-r0044-c06', '14169165',
        'b9ad6b7cbbc9104e851d52351196f6ebc61a49adfb7a3cf5df83d1b97fea1083',
        '9e7632cc212f43482fbc07ee233f171cd428cb446032397d6e053cc056f0e26a', '釗', '訓'),
    'xintangshu-072a-families-t14-r0044-c08': (
        'xintangshu-072a-families-t14-r0044-c07', '14169165',
        'f94198a1ffa0bb15997e5c052067d5f1e6a5ceec8ae97eccd052d95b41296aae',
        'b9ad6b7cbbc9104e851d52351196f6ebc61a49adfb7a3cf5df83d1b97fea1083', '守貞', '釗'),
    'xintangshu-072a-families-t14-r0044-c09': (
        'xintangshu-072a-families-t14-r0044-c08', '14169165',
        '9b2434fca384e7d2ce900286a922b0faffd6c3e8c4f7c967f542eb9df8d0efd0',
        'f94198a1ffa0bb15997e5c052067d5f1e6a5ceec8ae97eccd052d95b41296aae', '全緒', '守貞'),
    'xintangshu-072a-families-t14-r0044-c10': (
        'xintangshu-072a-families-t14-r0044-c09', '14169165',
        '3735907f9124db4faac633d7330bfbfc441b30c63248f5dd9321620f0a2dd2b8',
        '9b2434fca384e7d2ce900286a922b0faffd6c3e8c4f7c967f542eb9df8d0efd0', '燧', '全緒'),
    'xintangshu-072a-families-t14-r0044-c11': (
        'xintangshu-072a-families-t14-r0044-c10', '14169165',
        'dd7cfe81ee785bdf074d486af7e2825a4923d8e6c3948cfbf3ef794289fd679f',
        '3735907f9124db4faac633d7330bfbfc441b30c63248f5dd9321620f0a2dd2b8', '紹先', '燧'),
    'xintangshu-072a-families-t14-r0046-c11': (
        'xintangshu-072a-families-t14-r0044-c10', '14169165',
        '33e6e70432782e3639445f8f2bb4813c1841de1963e76c86ce73f76c961f0102',
        '3735907f9124db4faac633d7330bfbfc441b30c63248f5dd9321620f0a2dd2b8', '恭先', '燧'),
    'xintangshu-072a-families-t14-r0048-c11': (
        'xintangshu-072a-families-t14-r0044-c10', '14169165',
        '90a90300d8815ca8ff2809ef32d42444cc355d02ff507757502a61837d3c053e',
        '3735907f9124db4faac633d7330bfbfc441b30c63248f5dd9321620f0a2dd2b8', '孝先', '燧'),
    'xintangshu-072a-families-t14-r0050-c11': (
        'xintangshu-072a-families-t14-r0044-c10', '14169165',
        '330eeea837f5bd1e39824815bee3e978679ab676f5798521dc9ff19630d056bc',
        '3735907f9124db4faac633d7330bfbfc441b30c63248f5dd9321620f0a2dd2b8', '稚先', '燧'),
    'xintangshu-072a-families-t14-r0052-c10': (
        'xintangshu-072a-families-t14-r0044-c09', '14169165',
        'a3fb8c3a35a4698ffdef7fcb5b0534c383bd78252e06359d2a0730a89b3beaca',
        '9b2434fca384e7d2ce900286a922b0faffd6c3e8c4f7c967f542eb9df8d0efd0', '慥', '全緒'),
    'xintangshu-072a-families-t14-r0052-c11': (
        'xintangshu-072a-families-t14-r0052-c10', '14169165',
        '2142b7ef6eb6492a7c8d2350ae7131bce2c7eb86a726d8fa1ec4cabc2a23a455',
        'a3fb8c3a35a4698ffdef7fcb5b0534c383bd78252e06359d2a0730a89b3beaca', '凝', '慥'),
    'xintangshu-072a-families-t14-r0054-c11': (
        'xintangshu-072a-families-t14-r0052-c10', '14169165',
        '9fef511a68a18577a9401fa2468120e048311c2021e26ccc05df5059463714ba',
        'a3fb8c3a35a4698ffdef7fcb5b0534c383bd78252e06359d2a0730a89b3beaca', '冱', '慥'),
    'xintangshu-072a-families-t14-r0056-c08': (
        'xintangshu-072a-families-t14-r0044-c07', '14169165',
        '1a7217b28e2f719d2f981e7de8008f4991ee03409cd0227395b99d2be1b0f045',
        'b9ad6b7cbbc9104e851d52351196f6ebc61a49adfb7a3cf5df83d1b97fea1083', '守英', '釗'),
    'xintangshu-072a-families-t14-r0058-c08': (
        'xintangshu-072a-families-t14-r0044-c07', '14169165',
        '70dac85fa4027aefac38f1cf9d6639c19c4b9ed0287d5918d3ac719c9c723ab6',
        'b9ad6b7cbbc9104e851d52351196f6ebc61a49adfb7a3cf5df83d1b97fea1083', '守廉', '釗'),
    'xintangshu-072a-families-t14-r0060-c06': (
        'xintangshu-072a-families-t14-r0044-c05', '14169165',
        '95f75d02a733f85b57544aa0a845b847a84fbe25e2f4d6b358c0f98851b7c24a',
        '9614647de31a36a19f4d6d1dd32da07579fbe257f428bb089708a52b7efa81a7', '節', '元翼'),
    'xintangshu-072a-families-t14-r0062-c06': (
        'xintangshu-072a-families-t14-r0044-c05', '14169165',
        'a4d0db73f66dda89fa6ce650386359ba17683ecfe7ba21117d83223ff9169a5b',
        '9614647de31a36a19f4d6d1dd32da07579fbe257f428bb089708a52b7efa81a7', '操', '元翼'),
    'xintangshu-072a-families-t14-r0064-c05': (
        'xintangshu-072a-families-t14-r0044-c04', '14169165',
        '2add21a5c2f1f49fa0ca87434e1898cb68fa072878bf149f822959b669ec98a7',
        '6f367c862bb56dfd38cec6279d1b575cd67cfadb02af437837f99cee0c766f72', '元冀', '延'),
    'xintangshu-072a-families-t14-r0066-c05': (
        'xintangshu-072a-families-t14-r0044-c04', '14169165',
        'bbfaacd3ff1db811246e218458d03e21ecf546864a7b8fb5d2dcbb4b926e692e',
        '6f367c862bb56dfd38cec6279d1b575cd67cfadb02af437837f99cee0c766f72', '元遐', '延'),
    'xintangshu-072a-families-t14-r0068-c04': (
        'xintangshu-072a-families-t14-r0044-c03', '14169165',
        'b69a91e5a6cc1f104fe6a57ddecaab9a3f18f02cd0df87d1404003c8f326aa15',
        '732af373825405c25bec537ad941905c76b4236bf32cecc946d63258edb492ba', '絢', '沖'),
    'xintangshu-072a-families-t14-r0070-c04': (
        'xintangshu-072a-families-t14-r0044-c03', '14169165',
        '6b9a53307a73d5bdd764562d85866f86b6857c9362f823efe663a2d73bde885b',
        '732af373825405c25bec537ad941905c76b4236bf32cecc946d63258edb492ba', '頊', '沖'),
    'xintangshu-072a-families-t14-r0072-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'c88e2ac84144a359434abcb2c06fc8849b2867d18fcb644e8867565c8127cfeb',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '渙', '无忌'),
    'xintangshu-072a-families-t14-r0072-c04': (
        'xintangshu-072a-families-t14-r0072-c03', '14169165',
        'c64f5d88b40737e0af1d2f52be9e981cd14ed101728bdfc5da65ef85721b841e',
        'c88e2ac84144a359434abcb2c06fc8849b2867d18fcb644e8867565c8127cfeb', '詡', '渙'),
    'xintangshu-072a-families-t14-r0074-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '5b600c813b316f918a25a3d2d651055016abef418c34f542651ed383283d7b5e',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '濬', '无忌'),
    'xintangshu-072a-families-t14-r0074-c04': (
        'xintangshu-072a-families-t14-r0074-c03', '14169165',
        'a63d69164d11bdcac02da36d6c0024832f176f6b760c2ee2dacc4d165c650a2a',
        '5b600c813b316f918a25a3d2d651055016abef418c34f542651ed383283d7b5e', '嘉平', '濬'),
    'xintangshu-072a-families-t14-r0074-c05': (
        'xintangshu-072a-families-t14-r0074-c04', '14169165',
        '9c0628ba1db1d91e486dbcbe956cd5fd6348a141419831331fa6b16cd6023079',
        'a63d69164d11bdcac02da36d6c0024832f176f6b760c2ee2dacc4d165c650a2a', '琮', '嘉平'),
    'xintangshu-072a-families-t14-r0076-c05': (
        'xintangshu-072a-families-t14-r0074-c04', '14169165',
        'df0726b41aa577d5e092866f649cfcf11162d25676a7a9933247711bbcc8630c',
        'a63d69164d11bdcac02da36d6c0024832f176f6b760c2ee2dacc4d165c650a2a', '瓌', '嘉平'),
    'xintangshu-072a-families-t14-r0078-c05': (
        'xintangshu-072a-families-t14-r0074-c04', '14169165',
        '9cbe73b7945c788cc306b4e6b99c738edd275295b487a1d943e9c61912a64780',
        'a63d69164d11bdcac02da36d6c0024832f176f6b760c2ee2dacc4d165c650a2a', '琦', '嘉平'),
    'xintangshu-072a-families-t14-r0080-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'be2877b5e534b604c8abd579519e8632b87c78a2a994dfbb3537a375a8fe2506',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '淹', '无忌'),
    'xintangshu-072a-families-t14-r0082-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'df72884b8f9628e9ef8837e62f37b87c8f71e41508a200fff2b5384430274484',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '溫', '无忌'),
    'xintangshu-072a-families-t14-r0084-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '9b98bde16c104bdb0b2eb63983260797e86edc2695469e37a16cd7ad7699344f',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '澹', '无忌'),
    'xintangshu-072a-families-t14-r0086-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '淨', '无忌'),
    'xintangshu-072a-families-t14-r0086-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        '994892660428892d9da2cbfb4a09e7505da4a9b495cadaf3198858d3ee9cdfc2',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇宗', '淨'),
    'xintangshu-072a-families-t14-r0088-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        '319608c72102aff1e7e85855e4f25c2c9835fe49a804360755ff0cc42cc41f00',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇一', '淨'),
    'xintangshu-072a-families-t14-r0090-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        'b09a3e4815ace846379e21cdff1571549bef16e7e451c2b773dc19cafe9134d1',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇信', '淨'),
    'xintangshu-072a-families-t14-r0092-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        'ce3aa9e0cf9ed94401d100a2b0a982b66a93cf47529c77eeafe55828c0a4eda3',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇質', '淨'),
    'xintangshu-072a-families-t14-r0094-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        'cabf5bcfdb507df66d7af06459270766be1f2c7cbfdd331f0c126267d2967c00',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇賢', '淨'),
    'xintangshu-072a-families-t14-r0096-c04': (
        'xintangshu-072a-families-t14-r0086-c03', '14169165',
        '51300f8da245e5840f1111712021668c24d8b59926b8880091a945ae007f38fb',
        '1c045c1f1e5b55e80bc194fcfb3b04ceee9e9700d659f4703bb73dbd815cc6c9', '崇順', '淨'),
    'xintangshu-072a-families-t14-r0098-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'bc07689e6e69a4c1e8c817fd21bfb9efe106757bb9b2c15db95d28fd33860ba9',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '漵', '无忌'),
    'xintangshu-072a-families-t14-r0098-c04': (
        'xintangshu-072a-families-t14-r0098-c03', '14169165',
        '36ce6df79510f60b1a7d296816d976a858e23198574bd4420c0cb0c2c7f3be80',
        'bc07689e6e69a4c1e8c817fd21bfb9efe106757bb9b2c15db95d28fd33860ba9', '瓚', '漵'),
    'xintangshu-072a-families-t14-r0100-c04': (
        'xintangshu-072a-families-t14-r0098-c03', '14169165',
        '515c3a008e006e4854acd29bbb5606b53abf18228ceae2eac6da66ebd7fcd22f',
        'bc07689e6e69a4c1e8c817fd21bfb9efe106757bb9b2c15db95d28fd33860ba9', '璉', '漵'),
    'xintangshu-072a-families-t14-r0102-c04': (
        'xintangshu-072a-families-t14-r0098-c03', '14169165',
        'e22dadf9b8ba7ac889530f2428881fe40e0e010395cf1176c9c215996a678eaf',
        'bc07689e6e69a4c1e8c817fd21bfb9efe106757bb9b2c15db95d28fd33860ba9', '珪', '漵'),
    'xintangshu-072a-families-t14-r0104-c04': (
        'xintangshu-072a-families-t14-r0098-c03', '14169165',
        '7f5c8d84c3f06b703f468f4520b9ce4310460cf597d5bad753ef0c36ab5cbd79',
        'bc07689e6e69a4c1e8c817fd21bfb9efe106757bb9b2c15db95d28fd33860ba9', '球', '漵'),
    'xintangshu-072a-families-t14-r0106-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'c519a2ca2708c20ed53f11bb8e4300f3ae5e24baaa106df17368d69c6188f929',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '湛', '无忌'),
    'xintangshu-072a-families-t14-r0108-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '9855c212fe3109f679e2b8e3d5050946bfdc8e6f921b96c2bbf1eb082a515e06',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '津', '无忌'),
    'xintangshu-072a-families-t14-r0110-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '澤', '无忌'),
    'xintangshu-072a-families-t14-r0110-c04': (
        'xintangshu-072a-families-t14-r0110-c03', '14169165',
        'f66a9250a4dd32c5610f115221c7bf8a321f1997a67868d801ed1f63c019e52c',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f', '瑋', '澤'),
    'xintangshu-072a-families-t14-r0112-c04': (
        'xintangshu-072a-families-t14-r0110-c03', '14169165',
        '2976899e383129a8059d19ecc34ed1e2ff5edb0ec1ff7fc72f92fdc27f03bdac',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f', '瓊', '澤'),
    'xintangshu-072a-families-t14-r0114-c04': (
        'xintangshu-072a-families-t14-r0110-c03', '14169165',
        'f04dfba415ece28c65f54e3fc29b0ce7738b578e5d9dccea0e02b23999b8452b',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f', '琓', '澤'),
    'xintangshu-072a-families-t14-r0116-c04': (
        'xintangshu-072a-families-t14-r0110-c03', '14169165',
        'fed1d7c29641d806692751590ed2f103dba0b8e1498c529966af4d2216a4d758',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f', '珩', '澤'),
    'xintangshu-072a-families-t14-r0118-c04': (
        'xintangshu-072a-families-t14-r0110-c03', '14169165',
        '5afd1fb9161b82198ee0073fae15ae5976af4fdf64273fafafcd7e8b55e723e5',
        'c45da8eae2a35f16b9836cde5c11b5072ad63c03977074a96586cd741a7dfe2f', '瑛', '澤'),
    'xintangshu-072a-families-t14-r0120-c03': (
        'xintangshu-072a-families-t14-r0044-c02', '14169165',
        '0134d9d105533664b2366cb0119bb58ad7bea4b9508b4d6f6f1c792ea55ef410',
        'bb4fd78e58f7d2c8cbb8177a5ead031a825b4453b462852acfe484b62b959811', '潤', '无忌'),
    'xintangshu-072b-families-t597-r0599-c01': (
        'xintangshu-072b-families-t597-r0599-c00', '14169169',
        'b202343ff3b6e741dde81fd3a6ff70c793cceab4bbdcfeed1ea31ef2d32b334e',
        'f8147384a95f0a48223460bb35207aeeaf1d01b1ba131f15de1708f43a0ad538', '僧辯', '神念'),
    'xintangshu-072b-families-t597-r0599-c02': (
        'xintangshu-072b-families-t597-r0599-c01', '14169169',
        '19314202741f808c99c8577e3ae5142cca486670e65100c648d33c372d33517b',
        'b202343ff3b6e741dde81fd3a6ff70c793cceab4bbdcfeed1ea31ef2d32b334e', '顗', '僧辯'),
    'xintangshu-072b-families-t597-r0599-c03': (
        'xintangshu-072b-families-t597-r0599-c02', '14169169',
        '84baf3dcd9ba1c85181d9c8795598dc13a6f922a0d0f66ad66fbbaf8f2032c61',
        '19314202741f808c99c8577e3ae5142cca486670e65100c648d33c372d33517b', '珌', '顗'),
    'xintangshu-072b-families-t597-r0599-c04': (
        'xintangshu-072b-families-t597-r0599-c03', '14169169',
        'a34d66fb277cfb3384ec2c76ac4d3953d0d7b76650127cdc273827d3aba18623',
        '84baf3dcd9ba1c85181d9c8795598dc13a6f922a0d0f66ad66fbbaf8f2032c61', '閔', '珌'),
    'xintangshu-072b-families-t597-r0599-c05': (
        'xintangshu-072b-families-t597-r0599-c04', '14169169',
        '8445dba68b9f31b2ff7046fba4afc1b442c7116fc34caa3e9f79cb7f6942808f',
        'a34d66fb277cfb3384ec2c76ac4d3953d0d7b76650127cdc273827d3aba18623', '思泰', '閔'),
    'xintangshu-072b-families-t597-r0599-c06': (
        'xintangshu-072b-families-t597-r0599-c05', '14169169',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291',
        '8445dba68b9f31b2ff7046fba4afc1b442c7116fc34caa3e9f79cb7f6942808f', '美暢', '思泰'),
    'xintangshu-072b-families-t597-r0599-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        '2b97a021116265eec7b9df0b2f78bd89b8417349e8764b72d207d9d67b826f65',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '昕', '美暢'),
    'xintangshu-072b-families-t597-r0601-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        '852ad41fc6048cf26754686e4d2d081bc270455e97ecbaa65147741af690b1ad',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '警', '美暢'),
    'xintangshu-072b-families-t597-r0603-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        'dd567006cd31e000d02ab6e0cf92c5f7a253532e3704ff7a2c6bb612b92d2690',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '翼', '美暢'),
    'xintangshu-072b-families-t597-r0605-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        '6a17187621f2395aef9a06a134554bfb8fa7e8dcde07af1c99293cdda676dc59',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '弼', '美暢'),
    'xintangshu-072b-families-t597-r0607-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        '7554416f0a0265033a7409bdb2c6ddeb7ba5d73fd00caa50b8e1f9585b18c465',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '玢', '美暢'),
    'xintangshu-072b-families-t597-r0609-c07': (
        'xintangshu-072b-families-t597-r0599-c06', '14169169',
        '9c5a79aa3247acdd0f80da0a73f86329d219f317e9f21d60b924804a4317d9ea',
        'b500b5efed5c4d24127aebf8eca3e6d3b65cd75a63b927bf397c3cb5f55c1291', '輝', '美暢'),
    'xintangshu-071-xia-families-t914-r0916-c03': (
        'xintangshu-071-xia-families-t914-r0916-c02', '14169163',
        'd4e0b4a39ad4470610116e7f817241e489957851f1e1aabb71632c4c5eb09ae5',
        '740f322df30282463567a6ecea00c47d2f8665bc27b98e83859175bc67af9fe8', '士雄', '紹'),
    'xintangshu-071-xia-families-t914-r0916-c04': (
        'xintangshu-071-xia-families-t914-r0916-c03', '14169163',
        'f249edbbc75c606178332d9ff525165030986610eb15ab6a5e12120fcc18cc11',
        'd4e0b4a39ad4470610116e7f817241e489957851f1e1aabb71632c4c5eb09ae5', '恭仁', '士雄'),
    'xintangshu-071-xia-families-t914-r0918-c05': (
        'xintangshu-071-xia-families-t914-r0916-c04', '14169163',
        '47e409a9e3cce25e7faa98a825ff4237160481a5d93615f028f396fa358812cd',
        'f249edbbc75c606178332d9ff525165030986610eb15ab6a5e12120fcc18cc11', '思訓', '恭仁'),
    'xintangshu-071-xia-families-t914-r0918-c06': (
        'xintangshu-071-xia-families-t914-r0918-c05', '14169163',
        '6ab13506dfa33554407f4c557b7cb63ab82cc0f1b3fd911db36408729079ec3f',
        '47e409a9e3cce25e7faa98a825ff4237160481a5d93615f028f396fa358812cd', '嘉本', '思訓'),
    'xintangshu-071-xia-families-t914-r0918-c07': (
        'xintangshu-071-xia-families-t914-r0918-c06', '14169163',
        'e3b0d6b65f7f33480d013e404d2bd36ede4ee03970575a2f7fd71cc5aba40605',
        '6ab13506dfa33554407f4c557b7cb63ab82cc0f1b3fd911db36408729079ec3f', '慎交', '嘉本'),
    'xintangshu-071-xia-families-t914-r0918-c08': (
        'xintangshu-071-xia-families-t914-r0918-c07', '14169163',
        'a2e02da98c316bd084c349ade82e0a776de2587ba2b716dbac2cb90a01cfbe71',
        'e3b0d6b65f7f33480d013e404d2bd36ede4ee03970575a2f7fd71cc5aba40605', '洄', '慎交'),
    'xintangshu-071-xia-families-t914-r0918-c09': (
        'xintangshu-071-xia-families-t914-r0918-c08', '14169163',
        'fdbcfce284761b26f2832e8d217dad8b722d394f4685759efef667d6026253f4',
        'a2e02da98c316bd084c349ade82e0a776de2587ba2b716dbac2cb90a01cfbe71', '悅', '洄'),
    'xintangshu-071-xia-families-t914-r0936-c04': (
        'xintangshu-071-xia-families-t914-r0916-c03', '14169163',
        '89f9e9d989858a5453754526a960d0f412e0b62da57f9a32bb92cf5535707d3f',
        'd4e0b4a39ad4470610116e7f817241e489957851f1e1aabb71632c4c5eb09ae5', '續', '士雄'),
    'xintangshu-071-xia-families-t914-r0958-c05': (
        'xintangshu-071-xia-families-t914-r0936-c04', '14169163',
        '9f4becc621f8a792237b24d51af8cc194382d4d387b0e6b5918ceeb2dba02331',
        '89f9e9d989858a5453754526a960d0f412e0b62da57f9a32bb92cf5535707d3f', '思止', '續'),
    'xintangshu-071-xia-families-t914-r0958-c06': (
        'xintangshu-071-xia-families-t914-r0958-c05', '14169163',
        '659dc0e3f98d9cb42bdf35b37ecc3bfa409f7c6fa82551296c70ad605fddec67',
        '9f4becc621f8a792237b24d51af8cc194382d4d387b0e6b5918ceeb2dba02331', '執柔', '思止'),
    'xintangshu-071-xia-families-t914-r0958-c07': (
        'xintangshu-071-xia-families-t914-r0958-c06', '14169163',
        'b9552e0e29c5398ae393a172cb48e0c9d9071d602a2b7d3bed486173877b5831',
        '659dc0e3f98d9cb42bdf35b37ecc3bfa409f7c6fa82551296c70ad605fddec67', '濬', '執柔'),
    'xintangshu-071-xia-families-t914-r0958-c08': (
        'xintangshu-071-xia-families-t914-r0958-c07', '14169163',
        '45c309ffc7694533b6c1a9fcfbfd65ca29a790fd6bb13b3ec1864a097fd6bb94',
        'b9552e0e29c5398ae393a172cb48e0c9d9071d602a2b7d3bed486173877b5831', '蕙', '濬'),
    'xintangshu-071-xia-families-t914-r0960-c07': (
        'xintangshu-071-xia-families-t914-r0958-c06', '14169163',
        'b367ba7587f69febb9659e4ce641f8ecfc6f0ee77edf638abbf24dc23f0d4596',
        '659dc0e3f98d9cb42bdf35b37ecc3bfa409f7c6fa82551296c70ad605fddec67', '湜', '執柔'),
    'xintangshu-071-xia-families-t914-r0962-c07': (
        'xintangshu-071-xia-families-t914-r0958-c06', '14169163',
        '64a9b950154cf3154dcf911d4efe344324a9a0b7c45a1afeccca42bee0f9e84e',
        '659dc0e3f98d9cb42bdf35b37ecc3bfa409f7c6fa82551296c70ad605fddec67', '滔', '執柔'),
    'xintangshu-071-xia-families-t914-r0962-c08': (
        'xintangshu-071-xia-families-t914-r0962-c07', '14169163',
        '6fb4b8c13317f89f8301317f4dcec2ae671ad7fefe96bb0ddb1d9215efe45ef1',
        '64a9b950154cf3154dcf911d4efe344324a9a0b7c45a1afeccca42bee0f9e84e', '藻', '滔'),
    'xintangshu-071-xia-families-t914-r0964-c06': (
        'xintangshu-071-xia-families-t914-r0958-c05', '14169163',
        'f6aca2fc11e37de00a2c17cff79532f9b066d5269c3d5365a7244892d574ca5e',
        '9f4becc621f8a792237b24d51af8cc194382d4d387b0e6b5918ceeb2dba02331', '執虛', '思止'),
    'xintangshu-071-xia-families-t914-r0964-c07': (
        'xintangshu-071-xia-families-t914-r0964-c06', '14169163',
        'f83ebd0dad9135a25b41e2a5c1a08c1291b20a0f5f1c158ddaae8db37100027e',
        'f6aca2fc11e37de00a2c17cff79532f9b066d5269c3d5365a7244892d574ca5e', '涉', '執虛'),
    'xintangshu-071-xia-families-t914-r0966-c06': (
        'xintangshu-071-xia-families-t914-r0958-c05', '14169163',
        'b8b10b9cf4d29a565d7289728e376f4622bf6c0d9e6a996426917041ea52d36f',
        '9f4becc621f8a792237b24d51af8cc194382d4d387b0e6b5918ceeb2dba02331', '愛業', '思止'),
    'xintangshu-071-xia-families-t914-r0968-c06': (
        'xintangshu-071-xia-families-t914-r0958-c05', '14169163',
        '28debe7b4ac0fb81d14c52fb91921828665fa3a3809d4c073d86ffb5f44e4827',
        '9f4becc621f8a792237b24d51af8cc194382d4d387b0e6b5918ceeb2dba02331', '執一', '思止'),
    'xintangshu-071-xia-families-t914-r0968-c07': (
        'xintangshu-071-xia-families-t914-r0968-c06', '14169163',
        'e9e9b0fc148b0ab676a4aaddab7a14635ebbe3822722dd47f146ebd534b24a78',
        '28debe7b4ac0fb81d14c52fb91921828665fa3a3809d4c073d86ffb5f44e4827', '濯', '執一'),
    'xintangshu-071-xia-families-t914-r0970-c07': (
        'xintangshu-071-xia-families-t914-r0968-c06', '14169163',
        '3e3dc8e6c9d132ac29ec7ccd2a6800ed7bd29b4de962995e96b56a9d8bd41575',
        '28debe7b4ac0fb81d14c52fb91921828665fa3a3809d4c073d86ffb5f44e4827', '汪', '執一'),
    'xintangshu-071-xia-families-t914-r0974-c04': (
        'xintangshu-071-xia-families-t914-r0916-c03', '14169163',
        'c8f4f2304eb734cb6b97f4bf3856860b8d6d3a156dc0f45a209b585200ab02cf',
        'd4e0b4a39ad4470610116e7f817241e489957851f1e1aabb71632c4c5eb09ae5', '縯', '士雄'),
    'xintangshu-071-xia-families-t914-r0976-c05': (
        'xintangshu-071-xia-families-t914-r0974-c04', '14169163',
        'ac471544d2a3633fd9f82a1785164d1ca234e68b56a7f6c062af081b439779c1',
        'c8f4f2304eb734cb6b97f4bf3856860b8d6d3a156dc0f45a209b585200ab02cf', '思敬', '縯'),
    'xintangshu-071-xia-families-t914-r0990-c04': (
        'xintangshu-071-xia-families-t914-r0916-c03', '14169163',
        '6b18882c4f94d05be05038024aeea46831744baf53d8fbbf8d4b6aa5b259bc3a',
        'd4e0b4a39ad4470610116e7f817241e489957851f1e1aabb71632c4c5eb09ae5', '師道', '士雄'),
    'xintangshu-071-xia-families-t914-r0990-c05': (
        'xintangshu-071-xia-families-t914-r0990-c04', '14169163',
        '6f93ca12260840e7d61319f5747d1da2bef96d351526f84c642c26185e58ad52',
        '6b18882c4f94d05be05038024aeea46831744baf53d8fbbf8d4b6aa5b259bc3a', '豫之', '師道'),
    'xintangshu-075c-families-t701-r0703-c01': (
        'xintangshu-075c-families-t701-r0703-c00', '14169183',
        '9eb742164ae8875b842f05316582ff519bedb0f656a244b285e62b156fd8dbed',
        '5908ad29088cef5f2add239905b083944da96320029fadd5e3e0417fc8b7c744', '永業', '冀'),
    'xintangshu-075c-families-t701-r0703-c02': (
        'xintangshu-075c-families-t701-r0703-c01', '14169183',
        '03092bbaea3f800baaeefadd09741e9d78040a0135fbd0291fc394a9d078cafc',
        '9eb742164ae8875b842f05316582ff519bedb0f656a244b285e62b156fd8dbed', '子佳', '永業'),
    'xintangshu-075c-families-t701-r0719-c03': (
        'xintangshu-075c-families-t701-r0703-c02', '14169183',
        'e79e8946ed670be5b15d835456585aedae7010d820870235bb6a1424713294f2',
        '03092bbaea3f800baaeefadd09741e9d78040a0135fbd0291fc394a9d078cafc', '義順', '子佳'),
    'xintangshu-075c-families-t701-r0725-c04': (
        'xintangshu-075c-families-t701-r0719-c03', '14169183',
        '5f643b64aabd2e41fe4bbcd9f4cc0821554628732894b2eaf85a8693cf943e9e',
        'e79e8946ed670be5b15d835456585aedae7010d820870235bb6a1424713294f2', '元慶', '義順'),
    'xintangshu-075c-families-t701-r0739-c07': (
        'xintangshu-075c-families-t701-r0739-c06', '14169183',
        '53c81d41a8f01e8af7a1a9c329e3d17926cffd6cf28671541b00f00bd7aca163',
        '7ef04b8c1442beaa1d265eda56004d2b039aa9de89a04367da885ae99122fc91', '汜', '通理'),
    'xintangshu-075c-families-t701-r0741-c07': (
        'xintangshu-075c-families-t701-r0739-c06', '14169183',
        '53cb4544eed2ffd32898bbc229415344a4f8e308e2c81c7c3dba774aeabb828f',
        '7ef04b8c1442beaa1d265eda56004d2b039aa9de89a04367da885ae99122fc91', '巨', '通理'),
    'xintangshu-075c-families-t701-r0743-c07': (
        'xintangshu-075c-families-t701-r0739-c06', '14169183',
        '9e7655bc8905ffda87f82ef5b104f004437cbf1e544b9042d524a78aa1250f05',
        '7ef04b8c1442beaa1d265eda56004d2b039aa9de89a04367da885ae99122fc91', '及', '通理'),
    'xintangshu-075c-families-t701-r0743-c08': (
        'xintangshu-075c-families-t701-r0743-c07', '14169183',
        '9d9064614ab32518df8a3eb319fe3d1fdd87d222043eeab6ff4be1dafa3afd86',
        '9e7655bc8905ffda87f82ef5b104f004437cbf1e544b9042d524a78aa1250f05', '朗', '及'),
    'xintangshu-075c-families-t701-r0745-c08': (
        'xintangshu-075c-families-t701-r0743-c07', '14169183',
        '0e4278798a2005224ed8293e545648bbc88bf6ba1764ff45c8ff7bd27c83989a',
        '9e7655bc8905ffda87f82ef5b104f004437cbf1e544b9042d524a78aa1250f05', '郁', '及'),
    'xintangshu-075c-families-t701-r0745-c09': (
        'xintangshu-075c-families-t701-r0745-c08', '14169183',
        '1c211e52d64e15bc3186132793898fb4972993b29de45a588fab85d65c6aa6e0',
        '0e4278798a2005224ed8293e545648bbc88bf6ba1764ff45c8ff7bd27c83989a', '庠', '郁'),
    'xintangshu-075c-families-t701-r0747-c07': (
        'xintangshu-075c-families-t701-r0739-c06', '14169183',
        'b250fc86d2109af5058d648a5bd0a45a9fdf7730331919659973a00990d027fd',
        '7ef04b8c1442beaa1d265eda56004d2b039aa9de89a04367da885ae99122fc91', '正', '通理'),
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
