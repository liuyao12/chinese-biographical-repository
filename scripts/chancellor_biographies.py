"""Explicit navigation judgements. These do not change CBR person identities.
Keys are (volume suffix, source line, zero-based column). Each destination
uses a registered local chapter and paragraph, never a global name search.
"""
import json
from pathlib import Path

# Two transcription links, followed by editorial routes to matching biographies.
SECTIONS = {
    ('5下',651,2): ('孔穎達','198-kong-yingda','原表內鏈。表作「字冲遠」，傳作「字仲達」。'),
    ('5下',665,3): ('孔戣','163-kong-kui','原表內鏈指孔巢父傳。從子戣別有小題，傳文亦載改給事中。'),
    ('1上',29,5): ('裴寂','088-pei-ji','高祖時宰相。表作「字真玄」，傳作「字玄真」。'),
    ('1下',119,2): ('蕭瑀','101-xiao-yu','字時文，後梁明帝子。'),
    ('1下',709,0): ('竇威','095-dou-wei','字文蔚，熾子。'),
    ('1下',1414,1): ('房玄齡','096-fang-xuanling','彥謙子。表作「字喬松」，傳作「字喬」。'),
    ('1下',802,2): ('陳叔達','100-chen-shuda','字子聰，陳宣帝子。'),
    ('2中',611,3): ('王珪','098-wang-gui','字叔玠，父顗，祖僧辯。'),
    ('2中',786,3): ('魏徵','097-wei-zheng','字玄成，相太宗。'),
    ('4下',67,2): ('狄仁傑','115-di-renjie','字懷英，相武后。'),
}

EXCERPTS = {
    ('2上',134,1): ('杜如晦','096-clans',1,'太宗時與房玄齡同相。'),
    ('2上',2331,7): ('李密','084-continued',1,'字玄邃，曾祖弼。'),
    ('4下',830,8): ('唐儉','089-continued',1,'字茂約。'),
    ('5下',288,1): ('段志玄','089-guanlong',4,'褒國公段志玄。'),
    ('5下',290,5): ('段文昌','089-continued',3,'字墨卿，志玄後。'),
    ('5下',290,6): ('段成式','089-continued',2,'字柯古，文昌子。'),
    ('2下',615,0): ('張公謹','089-guanlong',1,'字弘慎。'),
    ('3上',519,2): ('許紹','090-continued',1,'父法光。'),
    ('1下',571,1): ('竇抗','095-clans',1,'字道生，父榮定。'),
    ('1下',1529,2): ('宇文士及','100-continued',1,'父述。'),
    ('1下',127,5): ('蕭定','101-lanling',1,'字梅臣，瑀曾孫。'),
    ('2中',925,2): ('岑文本','102-continued',3,'字景仁，祖善方。'),
    ('2中',965,3): ('岑長倩','102-continued',4,'岑文本傳附長倩。'),
    ('2中',937,4): ('岑羲','102-continued',6,'字伯華，伯父長倩。'),
    ('2下',1935,2): ('于志寧','104-continued',1,'字仲謐，父宣道。'),
    ('2下',1953,6): ('于休烈','104-continued',2,'志寧曾孫。'),
    ('2下',1963,9): ('于琮','104-continued',6,'字禮用。'),
    ('2上',476,6): ('李義琰','105-branches',1,'高宗時同中書門下三品。'),
    ('3下',15,3): ('上官儀','105-clans',1,'表作「游韶」，傳作「遊韶」。'),
    ('2下',707,6): ('褚遂良','105-continued',1,'字登善，父亮。'),
    ('3上',236,2): ('韓瑗','105-continued',5,'字伯玉，父仲良。'),
    ('3上',493,3): ('來濟','105-continued',6,'父護兒。'),
    ('3上',491,3): ('來恒','105-continued',8,'來濟異母兄。'),
    ('2上',24,2): ('長孫操','105-continued',9,'父覽。'),
    ('1上',942,4): ('劉祥道','106-continued',1,'父林甫。'),
    ('1上',942,5): ('劉齊賢','106-branches',1,'劉祥道傳附齊賢，表載更名景先。'),
    ('1上',948,7): ('劉從一','106-branches',2,'令植孫。'),
    ('3上',771,4): ('盧承慶','106-continued',2,'字子餘，父赤松。'),
    ('2下',800,5): ('崔知溫','106-guanlong',1,'許州鄢陵房。'),
    ('1下',1405,1): ('高智周','106-guanlong',2,'晉陵高氏。'),
    ('2中',661,7): ('王晙','111-continued',1,'父行果，相玄宗。'),
    ('4下',265,7): ('豆盧欽望','114-continued',1,'祖寬。'),
    ('3下',532,4): ('郝處俊','115-branches',1,'父相貴。'),
    ('2中',143,1): ('王綝','116-xintang116',1,'字方慶，父弘直。'),
}

SOURCE_LINKS = {('5下',651,2):'../卷198#孔穎達', ('5下',665,3):'../卷163#孔巢父'}


def biography(volume, line, column, raw, surname, first):
    key = (volume[-2:],line,column)
    if '[[' in raw:
        assert '[[' + SOURCE_LINKS[key] + '|' + first + ']]' in raw
    elif key in SOURCE_LINKS:
        raise ValueError(key)
    if key in SECTIONS:
        name, chapter, note = SECTIONS[key]
        paragraph = 1
    elif key in EXCERPTS:
        name, chapter, paragraph, note = EXCERPTS[key]
    else:
        return None
    assert name == surname + first
    path = Path(__file__).resolve().parents[1] / 'corpus/xintangshu' / (chapter+'.json')
    source = json.loads(path.read_text())
    passage = source['paragraphs'][paragraph-1]
    assert first in passage['text'] and source['id'] == 'c-xintangshu-' + chapter
    target = dict(work_id=source['work_id'], book_id=source['book_id'],
                  chapter_id=source['id'], paragraph_id=passage['id'])
    return dict(name=name, target=target, note=note, excerpt=key in EXCERPTS,
                original_link=SOURCE_LINKS.get(key))
