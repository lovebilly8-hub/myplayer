#!/usr/bin/env python3
"""Put your real website address into the SEO tags (canonical, social share links, sitemap, robots).
Usage:  python3 set-site-url.py https://YOURNAME.github.io/YOURREPO/
        python3 set-site-url.py https://www.yourdomain.com/
Run it inside the folder that contains the 'site' folder. Safe to run again with a new address
(e.g. when you move to your own domain)."""
import sys,glob,re,os
if len(sys.argv)!=2 or not sys.argv[1].startswith('http'):
    sys.exit(__doc__)
new=sys.argv[1].rstrip('/')+'/'
here=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
state=os.path.join(os.path.dirname(os.path.abspath(__file__)),'.siteurl')
old=open(state).read().strip() if os.path.exists(state) else '%%SITE%%'
n=0
for f in glob.glob(here+'/*.html')+[here+'/sitemap.xml',here+'/robots.txt']:
    s=open(f,encoding='utf-8').read()
    if old in s:
        open(f,'w',encoding='utf-8').write(s.replace(old,new)); n+=1
open(state,'w').write(new)
print('Updated',n,'files. Site address is now',new)
