"""Exercise public reader tasks against either a staged site or the deployed URL."""
import argparse
import os
import re
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


def check_tasks(page, base, mobile, screenshots):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def check_width():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), page.url

    def capture(name):
        check_width()
        if screenshots:
            page.screenshot(path=screenshots / f'{name}-{"mobile" if mobile else "desktop"}.png')

    page.goto(base)
    query = page.get_by_label('搜尋書名或作者')
    expect(page.locator('.home-source-card').first).to_be_visible()
    first_book = page.locator('.home-source-card h3 a').first
    expect(first_book.locator('cite')).to_have_text('史記')
    assert first_book.inner_text() == '史記'
    assert first_book.locator('cite').evaluate("e => getComputedStyle(e).textDecorationStyle") == 'wavy'
    assert first_book.evaluate('node => node.getBoundingClientRect().bottom <= innerHeight')
    capture('catalogue')
    epitaphs = page.locator('#home-sources-epitaphs')
    expect(epitaphs.locator('.epitaph-highlights')).to_be_hidden()
    page.locator('[href="?section=qing"]').click()
    expect(page.locator('[data-source="eccp"]')).to_be_visible()
    expect(first_book).to_be_hidden()
    banners = page.get_by_role('link', name='八旗佐領數據庫', exact=True)
    expect(banners).to_be_visible()
    expect(banners).to_have_attribute('href', 'luli.html#banners')
    capture('qing')
    for term in ['佐領', 'zuoling', '佐领', '八旗通志']:
        query.fill(term)
        expect(banners).to_be_visible()
    query.fill('秦始皇')
    expect(banners).to_be_hidden()
    expect(page.locator('#rw-chapters a').first).to_be_visible()
    titles = page.locator('#rw-chapters a').first.locator('cite')
    expect(titles).to_have_text(['史記', '秦始皇本紀'])
    assert titles.evaluate_all("""([a,b]) => {
        const gap = b.getBoundingClientRect().left - a.getBoundingClientRect().right;
        return Math.abs(gap) < 1 && parseFloat(getComputedStyle(a).backgroundPositionX) === 0
          && parseFloat(getComputedStyle(b).backgroundPositionX) > 0 && [a,b].every(e => {
            const s = getComputedStyle(e);
            return s.textDecorationLine === 'none' && s.backgroundImage.includes('svg')
                && s.backgroundSize.includes('100% -');
        });
    }""")
    query.fill('陳勝項籍')
    result = page.locator('#rw-chapters a').first
    expect(result.locator('cite')).to_have_text(['漢書'])
    expect(result.locator('.rw-proper')).to_have_text(['陳勝', '項籍'])
    expect(result.locator('.rw-dynastic-names')).to_have_text('陳勝項籍傳')
    expect(result.locator('.rw-proper').first).to_have_class(re.compile('rw-gap-after'))
    query.fill('謝濟世')
    expect(page.locator('#luli-books a').first).to_be_visible()
    expect(page.locator('#home-source-total')).to_contain_text('人')
    expect(page.locator('#rw-chapters a')).to_have_count(0)
    query.clear()
    expect(page.locator('[data-source="eccp"]')).to_be_visible()
    page.go_back()
    expect(first_book).to_be_visible()
    page.locator('[href="?section=records"]').click()
    expect(epitaphs.locator('.epitaph-highlights')).to_be_visible()
    rows = epitaphs.locator('ul > li:visible')
    assert rows.evaluate_all('els => new Set(els.map(e => e.offsetTop)).size') == 10
    preview = rows.count()
    total = epitaphs.locator('ul > li').count()
    assert preview < total
    more = epitaphs.get_by_role('button', name='顯示更多', exact=True)
    more.scroll_into_view_if_needed()
    capture('epitaphs')
    more.click()
    expect(rows).to_have_count(total)
    epitaphs.get_by_role('button', name='收起列表', exact=True).click()
    expect(rows).to_have_count(preview)
    query.fill('柳子厚')
    expect(epitaphs.get_by_text('柳子厚墓誌銘', exact=False)).to_be_visible()
    expect(more).to_be_hidden()
    query.clear()
    expect(rows).to_have_count(preview)
    page.go_back()
    expect(first_book).to_be_visible()
    query.fill('李行純')
    expect(epitaphs.locator('li:visible')).to_have_count(1)
    expect(epitaphs.locator('li:visible a:visible')).to_have_count(2)
    expect(epitaphs.locator('li:visible')).to_contain_text('李行諶')
    query.fill('韓愈')
    expect(epitaphs.get_by_text('柳子厚墓誌銘', exact=False)).to_be_visible()
    query.fill('上官氏墓誌')
    expect(epitaphs.locator('li:visible')).to_have_count(1)
    expect(epitaphs.locator('li:visible a')).to_have_attribute('href', 'reader.html#work=w-inscription-dengcun-shangguan')
    query.clear()
    expect(epitaphs.locator('.epitaph-highlights')).to_be_hidden()
    query.fill('不存在的測試書名')
    expect(page.locator('#home-source-total')).to_contain_text('沒有相符')
    query.fill('陳壽')
    expect(page.locator('.home-source-card:visible')).to_have_count(1)
    page.get_by_role('link', name='三國志', exact=True).click()
    expect(page.locator('[data-catalogue]')).to_have_attribute('href', './?section=histories')
    page.get_by_label('搜尋篇名或卷號').fill('三少帝紀')
    entry = page.locator('.volume-directory-entry').filter(has=page.locator('a[href*="c-sanguozhi-004-jin033-wangxiang"]'))
    entry.locator('.volume-entry').click()
    page.locator('[data-volume-placeholder] a[href*="c-sanguozhi-004-jin033-wangxiang"]').click()
    article = page.locator('.corpus-text')
    expect(article).to_be_visible()
    pei = page.locator('[data-commentary-toggle="pei"]')
    notes = article.locator('[data-commentary-group="pei"]')
    expect(notes.first).to_be_visible()
    quote = notes.first.text_content()
    pei.uncheck()
    expect(notes.first).to_be_hidden()
    pei.check()
    expect(notes.first).to_have_text(quote)
    capture('volume')

    page.locator('.public-nav').get_by_role('link', name='文獻目錄').click()
    page.get_by_role('link', name='史記', exact=True).click()
    page.get_by_label('搜尋篇名或卷號').fill('秦始皇')
    page.locator('.chapter-entry').filter(has_text='秦始皇').click()
    person = page.locator('.corpus-text .cbr-person-link').first
    expect(person).to_be_visible()
    adjacent = page.locator('[id="c-shiji-006-shihuang:p046"] .cbr-person-link').filter(has_text=re.compile('^(侯生|盧生)$'))
    assert adjacent.evaluate_all("""links => links.some(a => {
        const b = a.nextSibling;
        if (a.textContent !== '侯生' || b?.textContent !== '盧生') return false;
        const left = a.getClientRects()[a.getClientRects().length-1], right = b.getClientRects()[0];
        const together = Math.abs(right.top - left.top) < 5;
        return [a,b].every(e => {
            const s = getComputedStyle(e);
            const inset = parseFloat(s.backgroundPositionX);
            const trimmed = parseFloat(s.backgroundSize.split(' - ')[1]) || 0;
            return s.backgroundColor === 'rgb(232, 232, 232)' && parseFloat(s.borderRadius) > 0
                && s.backgroundImage.includes('linear-gradient') && (trimmed > 0) === together
                && Math.abs(inset - (e === b ? trimmed : 0)) < .1
                && s.backgroundSize.endsWith(' 1px') && s.textDecorationLine === 'none';
          })
          && (right.top > left.top + 5 || Math.abs(right.left - left.right) < 1);
    })""")
    if mobile:
        assert not page.locator('#chapter-directory').evaluate('node => node.open')
        assert person.evaluate('node => node.getBoundingClientRect().top < innerHeight')
    original = person.locator('xpath=ancestor::p[1]').text_content()
    person.click()
    page.locator('.person-profile-button:visible').click()
    page.get_by_role('button', name='篇章引文').click()
    passages = page.locator('.profile-passage-citations')
    expect(passages).to_be_focused()
    citation = passages.locator('li').first
    href = citation.locator('a').get_attribute('href')
    cited_text = citation.locator('q').inner_text()
    citation.locator('a').click()
    passage = parse_qs(urlsplit(href).fragment)['passage'][0]
    expect(page.locator(f'[id="{passage}"]')).to_contain_text(cited_text)
    page.go_back()
    page.locator('#cbr-person-table-back').click()
    expect(page.locator('.corpus-text p').first).to_have_text(original)
    capture('chapter')

    page.locator('.public-more summary').click()
    page.locator('.public-nav').get_by_role('link', name=re.compile(r'^史記\s*年表$')).click()
    other = page.locator('.related-table a')
    other.click()
    expect(page.locator('[data-native-table] .source-cell').first).to_be_visible()
    expect(page.locator('[data-source-scope]')).to_contain_text('曲成')
    page.go_back()
    page.locator('.table-directory').get_by_role('link', name='六國年表第三').click()
    expect(page.locator('.source-cell')).to_have_count(2306)
    page.select_option('#year-select', label='前207')
    cell = page.locator('.active-cell').get_attribute('id')
    page.locator('#axis-horizontal').click()
    expect(page.locator('.active-cell')).to_have_attribute('id', cell)
    capture('table')

    page.locator('.public-nav').get_by_role('link', name='人物索引').click()
    page.locator('#person-search').fill('王珣')
    if mobile:
        filters = page.locator('#directory-filters')
        assert not filters.evaluate('node => node.open')
        filters.locator('summary').click()
        expect(filters.locator('input[data-facet]').first).to_be_visible()
        filters.locator('summary').click()
    page.locator('.person-result-name[href*="7r6_k52_qji_ABAAAA"]').first.click()
    expect(page.locator('.person-family')).to_be_visible()
    page.get_by_role('button', name='家族親屬').click()
    expect(page.locator('.person-family')).to_be_focused()
    capture('family')
    page.goto(base + 'siku.html')
    joined = page.locator('.sk-unit p .rw-proper + .rw-proper').first
    expect(joined).to_be_visible()
    assert joined.evaluate("""b => {
        const a = b.previousElementSibling;
        const left = a.getBoundingClientRect(), right = b.getBoundingClientRect();
        const wrapped = right.top > left.top + 5;
        return [a,b].every(e => getComputedStyle(e).backgroundImage.includes('linear-gradient')
            && getComputedStyle(e).backgroundSize.includes('100% -') !== wrapped)
            && (wrapped || Math.abs(right.left - left.right) < 1);
    }""")
    page.goto(base + '?section=qing')
    banners.click()
    expect(page.locator('#banners h1')).to_have_text('八旗佐領數據庫')
    expect(page.locator('.catalog')).to_be_hidden()
    members = page.locator('#banner-members .member')
    expect(members.first).to_be_visible()
    capture('banners')
    holder = page.locator('#holder')
    holder.fill('和伦')
    expect(members).to_have_count(2)
    expect(page.locator('.member div a')).to_have_count(4)
    holder.fill('夢吉')
    page.locator('.affiliation a[href*="view=units"]').click()
    expect(page.locator('#units h3').first).to_be_visible()
    expect(page.locator('#units')).to_contain_text('正藍旗滿洲第三參領第十佐領')
    expect(page.locator('#units')).to_contain_text('正藍旗滿洲第五參領第一佐領')
    expect(page.locator('#units a[href*="view=members"]').first).to_contain_text('六格')
    page.locator('#show-members').click()
    page.locator('.member a[href$="#jc-003-315"]').click()
    expect(page.locator('article.current #jc-003-315')).to_be_visible()

    def check_label(label, suffix, adjacent=False):
        expect(label).to_be_visible()
        assert label.evaluate("""(e, [suffix, adjacent]) => {
            const s = getComputedStyle(e);
            const inset = parseFloat(s.backgroundPositionX);
            const trimmed = parseFloat(s.backgroundSize.split(' - ')[1]) || 0;
            return s.backgroundColor === 'rgb(232, 232, 232)' && s.backgroundImage.includes('linear-gradient')
                && (inset > 0) === adjacent && Math.abs(trimmed - inset - suffix * parseFloat(s.fontSize)) < .1;
        }""", [suffix, adjacent])

    page.goto(base + 'luli.html?q=蘇州府')
    prefecture = page.locator('#results .geo-pick[data-path="江蘇/蘇州府"]').first
    expect(prefecture).to_have_text('蘇州府')
    check_label(prefecture, 1, adjacent=True)
    check_label(page.locator('#results .geo-pick').filter(has_text='吳縣').first, 1)
    width = prefecture.bounding_box()['width']
    prefecture.click(position={'x': width - 4, 'y': 8})
    assert '江蘇/蘇州府' in parse_qs(urlsplit(page.url).query)['geo']
    page.goto(base + 'luli.html?q=謝濟世')
    check_label(page.locator('#results .geo-pick').filter(has_text='全州').first, 1)
    heading = page.locator('#results h2 a .rw-proper')
    check_label(heading.filter(has_text='全州').first, 1)
    check_label(heading.filter(has_text='謝濟世').first, 0)
    assert not errors, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True)
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('BROWSER_EXECUTABLE'))
        static_page = browser.new_page(java_script_enabled=False)
        static_page.goto(args.url.rstrip('/') + '/')
        expect(static_page.get_by_role('link', name='《史記》', exact=True)).to_be_visible()
        expect(static_page.get_by_role('link', name='《三國志》', exact=True)).to_be_visible()
        expect(static_page.locator('.home-source-count').first).to_contain_text('130')
        static_page.close()
        for mobile in [False, True]:
            options = dict(pw.devices['iPhone 13']) if mobile else {'viewport': {'width': 1440, 'height': 900}}
            options.pop('default_browser_type', None)
            page = browser.new_page(**options)
            page.set_default_timeout(60000)
            expect.set_options(timeout=60000)
            check_tasks(page, args.url.rstrip('/') + '/', mobile, args.output)
            page.close()
            print('Mobile' if mobile else 'Desktop', 'reader tasks passed', flush=True)
        page = browser.new_page(viewport={'width': 320, 'height': 800})
        page.goto(args.url.rstrip('/') + '/reader.html')
        page.get_by_role('button', name='English', exact=True).click()
        page.locator('.public-more summary').click()
        menu = page.locator('.public-more > div')
        expect(menu).to_be_visible()
        assert menu.evaluate('node => { const r = node.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }')
        page.close()
        browser.close()


if __name__ == '__main__':
    main()
