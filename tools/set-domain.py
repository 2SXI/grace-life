#!/usr/bin/env python3
"""Usage: python3 tools/set-domain.py https://www.example.org  (run from the project root)"""
import sys,glob
new=sys.argv[1].rstrip('/');old='https://www.blessingchigodora.org'
for f in glob.glob('*.html')+['sitemap.xml','robots.txt']:
    t=open(f,encoding='utf-8').read();open(f,'w',encoding='utf-8').write(t.replace(old,new))
print('Domain updated to',new)
