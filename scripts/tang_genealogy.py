"""Checked parent–child readings in selected 新唐書世系表 cells.

Only the listed readings qualify. Empty cells and aligned columns elsewhere
do not establish a relationship. The two row numbers can differ.
"""
from hashlib import sha256

# Child -> father, revision, cell digests in that order, literal headings.
_PAIRS = {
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
