"""Development helper: mirror the published posts from the live site into
.context/posts-mirror so `next dev` can show real writing without Redis access.
Production never reads this folder. Usage: python3 scripts/mirror-live-posts.py"""
import json, os, re, sys, urllib.request
from email.utils import parsedate_to_datetime
from bs4 import BeautifulSoup

SITE = 'https://www.nayankanaparthi.dev'
OUT = os.path.join(os.path.dirname(__file__), '..', '.context', 'posts-mirror')
os.makedirs(OUT, exist_ok=True)

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'portfolio-dev-mirror'})
    return urllib.request.urlopen(req, timeout=30).read().decode('utf-8')

# The live feed has had unescaped ampersands, so parse it leniently.
rss = BeautifulSoup(get(f'{SITE}/rss'), 'html.parser')
count = 0
for item in rss.find_all('item'):
    title = BeautifulSoup(item.find('title').get_text(), 'html.parser').get_text()
    slug = item.find('guid').get_text().rstrip('/').split('/')[-1]
    date = parsedate_to_datetime(item.find('pubdate').get_text()).date().isoformat()
    desc = item.find('description')
    summary = re.sub(r'\s+', ' ', BeautifulSoup(desc.get_text() if desc else '', 'html.parser').get_text()).strip()
    soup = BeautifulSoup(get(f'{SITE}/blogs/{slug}'), 'html.parser')
    body = soup.select_one('div.prose')
    pdf = soup.select_one('iframe[src*=".pdf"]')
    if body is not None:
        for tag in body.find_all(True):
            for attr in ('class', 'style'):
                tag.attrs.pop(attr, None)
        first = body.find(['h1'])
        if first is not None and first.get_text(strip=True) == title.strip():
            first.decompose()
        content = body.decode_contents()
    else:
        content = ''
    front = {'title': title, 'date': date, 'summary': summary[:280], 'published': True}
    if pdf is not None:
        front['pdfFile'] = pdf['src'].split('#')[0]
    with open(os.path.join(OUT, f'{slug}.md'), 'w') as f:
        f.write('---\n')
        for k, v in front.items():
            f.write(f'{k}: {json.dumps(v, ensure_ascii=False)}\n')
        f.write('---\n\n' + content + '\n')
    count += 1
print(f'mirrored {count} posts into {os.path.abspath(OUT)}')
