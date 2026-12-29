# GEÇİCİ: Estonya anahtarı etkin mi; anahtar yazılmaz.
import os, urllib.request, urllib.error
try:
    with urllib.request.urlopen(urllib.request.Request('https://tarktee.ee/api/v1/datex/restrictions', headers={'X-DATEX-API-KEY': os.environ.get('YOL_EE_KEY', '').strip(), 'User-Agent': 'roadworks-fetch/1.0'}), timeout=90) as c: b = c.read(); print('EE HTTP', c.status, len(b))
except urllib.error.HTTPError as e: print('EE HTTP', e.code, e.read()[:120])
