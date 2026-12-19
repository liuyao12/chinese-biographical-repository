"""Reading groups, scoped to a single revision. A shared heading does not
assign a generation or a parent. Evidence uses one-based wikitext lines.
"""
# (editorial heading, first through last table opening, prose evidence lines)
GROUPS = {
    '071上': [
        ('裴茂', 19, 647, [15, 17, 515]),
        ('裴黎', 19, 461, [17, 147, 460]),
        ('裴粹', 19, 56, [17, 55]),
        ('裴苞', 148, 461, [147, 257, 353, 460]),
        ('裴嗣', 148, 354, [147, 257, 353]),
        ('裴順宗', 148, 258, [147, 257]),
        ('裴沖', 516, 647, [515, 646]),
    ],
    '071下': [
        ('蕭順之 · 齊梁房', 28, 61, [27, 60]),
        ('竇略 · 三祖', 145, 689, [143, 568, 688]),
        ('楊震', 886, 1090, [885, 913, 1037, 1043, 1089]),
        ('楊孕', 886, 1038, [885, 913, 1037]),
        ('楊渠', 886, 914, [885, 913]),
        ('楊結', 1044, 1090, [1043, 1089]),
    ],
    '072上': [
        ('興聖皇帝 · 武陽、姑臧', 407, 434, [406, 433]),
        ('李楷 · 平棘', 801, 2262, [800, 861, 878, 899, 2249, 2261]),
        ('南祖', 801, 879, [800, 861, 878]),
        ('李羲', 801, 862, [800, 861]),
        ('李叡 · 東祖', 900, 2250, [800, 899, 2249]),
    ],
    '072中': [
        ('王覽 · 琅邪', 13, 409, [12, 408]),
        ('王瓊 · 太原', 459, 519, [456, 458, 518]),
        ('王冏 · 烏丸', 597, 647, [596, 646]),
        ('王景 · 京兆', 699, 731, [698, 730]),
    ],
    '072下': [
        ('張華', 13, 81, [12, 36, 60, 80]),
        ('崔泰', 732, 808, [731, 783, 807]),
        ('崔密', 952, 1266, [951, 963, 985, 1073, 1265]),
        ('崔琰', 964, 1266, [963, 985, 1073, 1265]),
        ('崔宗伯 · 清河大房、小房', 986, 1074, [985, 1073]),
        ('崔駰 · 博陵安平', 1300, 1738, [1299, 1355, 1443, 1515, 1629, 1737]),
        ('崔懿', 1356, 1738, [1355, 1515, 1737]),
        ('崔綽 · 大房', 1356, 1444, [1355, 1443]),
        ('崔琨 · 第二房', 1516, 1630, [1515, 1629]),
    ],
    '073上': [
        ('柳景猷', 13, 173, [12, 132, 172]),
        ('韓頹當', 226, 474, [225, 251, 285, 473]),
    ],
    '073下': [('薛懿 · 南祖、西祖', 542, 670, [541, 669])],
    '074上': [
        ('韋胄', 13, 805, [12, 72, 116, 354, 504, 660, 718, 764, 804]),
        ('韋閬', 73, 117, [72, 116]),
        ('韋旭', 355, 505, [354, 504]),
        ('蘇章', 1235, 1297, [1234, 1250, 1296]),
        ('蘇則', 1235, 1251, [1234, 1250]),
    ],
    '074下': [('周燕', 293, 299, [292, 298])],
}


def attach_groups(volume, fragments, lines):
    groups = []
    openings = [f['line'] for f in fragments]
    for label, start, end, evidence in GROUPS.get(volume, []):
        members = fragments[openings.index(start):openings.index(end)+1]
        assert len(members) > 1 and len({f['clan'] for f in members}) == 1
        for n in evidence:
            assert lines[n-1] and not lines[n-1].startswith(('|', '{', '}')), (volume, n)
        groups.append(dict(id=members[0]['id'] + '-through-' + str(end), label=label,
                           fragments=[f['id'] for f in members], evidence_lines=evidence))
    # The next table starts with an explicitly attested child of a named
    # cell in the previous table. The offset only applies in combined view.
    if volume == '072下':
        assert '蔚少子彧' in lines[782]
        earlier = fragments[openings.index(732)]
        later = fragments[openings.index(784)]
        a = earlier['rows'][0]['cells'][0]
        b = later['rows'][0]['cells'][0]
        assert a['text'].startswith('蔚，') and b['text'] == '彧。'
        assert sum(r['cells'][0]['column'] == 0 for f in (earlier,later) for r in f['rows']) == 2
        later['join'] = dict(anchor=a['id'], target=b['id'], evidence_lines=[731,783])
    return groups
