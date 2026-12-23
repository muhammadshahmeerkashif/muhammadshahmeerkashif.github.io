import json,os
from html import escape as e
from content import *
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V='4'
def w(p,s):
    p=os.path.join(R,p); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8',newline='\n').write(s)
def pic(n,alt,mob=False,eager=False,cls='',sizes=''):
    W,H=(390,844) if mob else (1440,900)
    ss='' if mob else f' srcset="/assets/img/work/{n}-720.webp 720w, /assets/img/work/{n}.webp 1440w" sizes="{sizes or "(min-width:1240px) 1180px, 94vw"}"'
    return f'<img class="{cls}" src="/assets/img/work/{n}.webp"{ss} width="{W}" height="{H}" alt="{e(alt)}" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
NAV='<a href="/#work">Work</a><a href="/#results">Results</a><a href="/#about">About</a><a class="nav-c" href="/#contact">Contact</a>'
def page(path,title,desc,body,ld,index=True):
    url=SITE+path
    w(path.strip('/')+'/index.html' if path not in('/','/404.html') else ('index.html' if path=='/' else '404.html'),f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{f'<link rel="canonical" href="{url}">' if index else '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#050a14">
<meta property="og:type" content="website"><meta property="og:site_name" content="Shahmeer Kashif">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Shahmeer Kashif, web developer, SEO specialist and AI automation developer">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/orbitron.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v={V}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="w"><a class="brand" href="/">M. Shahmeer<span>Web Developer &amp; SEO Specialist</span></a><nav id="nav" aria-label="Main">{NAV}</nav></div></header>
<main id="main">{body}</main>
<footer class="foot"><div class="w"><p>Shahmeer Kashif, Faisalabad, Pakistan. Working remotely worldwide.</p><p><a href="mailto:{EMAIL}">Email</a><a href="{LI}" rel="noopener">LinkedIn</a><a href="{GH}" rel="noopener">GitHub</a><a href="/assets/Shahmeer-Kashif-CV.pdf">CV</a></p></div></footer>
</body>
</html>
''')
person={'@type':'Person','@id':SITE+'/#person','name':'Shahmeer Kashif','alternateName':['Muhammad Shahmeer Kashif','M. Shahmeer'],'jobTitle':'Web Developer, SEO Specialist and AI Automation Developer','url':SITE+'/','image':SITE+'/assets/img/shahmeer.webp','email':'mailto:'+EMAIL,'address':{'@type':'PostalAddress','addressLocality':'Faisalabad','addressCountry':'PK'},'sameAs':[LI,GH],'knowsAbout':['Web development','WordPress','Shopify','Search engine optimisation','Custom software','AI automation']}
service={'@type':'ProfessionalService','name':'Shahmeer Kashif, Web Development and SEO','url':SITE+'/','image':SITE+'/assets/img/og.jpg','telephone':'+923214668439','email':EMAIL,'founder':{'@id':SITE+'/#person'},'address':person['address'],'makesOffer':[{'@type':'Offer','itemOffered':{'@type':'Service','name':n,'description':d}} for n,d,_ in S]}
def seo():
    MAX=20
    row=lambda k,v:f'<tr><th scope="row">{e(k)}</th><td class="bar" aria-hidden="true"><i style="left:{(v-1)/(MAX-1)*100:.1f}%"></i></td><td>{v}</td></tr>'
    g=lambda t,b:f'<tbody><tr class="g"><th colspan="3" scope="rowgroup">{t}</th></tr>{"".join(row(k,v) for k,v,x in KW if x==b)}</tbody>'
    return f'''<section class="seo"><h2>Search results</h2><p>Google Search Console, three months ending December 2026.</p><div class="nums"><p><b>9,230</b>times shown in search, approximately</p><p><b>188</b>clicks from search</p><p><b>683</b>different searches reported</p><p><b>16.2</b>average position overall</p></div>
<table><caption>Average Google position by search. Further left is better. The shaded area is roughly page one.</caption><thead><tr><th scope="col">Search</th><th scope="col" class="ax"><span>1</span><span>10</span><span>20</span></th><th scope="col">Position</th></tr></thead>{g('Searches for the clinic by name',1)}{g('Searches for a treatment or clinic type',0)}</table><p class="t">The average click-through rate was 2%. These figures cover one period and don’t show growth over time.</p></section>'''
for i,p in enumerate(P):
    n=P[(i+1)%len(P)]
    body=f'''<article class="w case"><header><p class="back"><a href="/#work">&larr; All work</a></p><h1>{e(p['title'])}</h1><p class="lead">{e(p['line'])}</p>
<dl class="meta"><div><dt>Type</dt><dd>{e(p['kind'])}</dd></div><div><dt>Where</dt><dd>{e(p['place'])}</dd></div><div><dt>My role</dt><dd>{e(p['role'])}</dd></div><div><dt>Built with</dt><dd>{e(p['tech'])}</dd></div></dl>{f'<p class="acts"><a class="btn" href="{p["url"]}" target="_blank" rel="noopener">Visit the website</a></p>' if p['url'] else ''}</header>
{f'<div class="pair">{pic(p["desk"],p["title"]+" on a desktop screen",eager=True,sizes="(min-width:1240px) 920px, 94vw")}{pic(p["mob"],p["title"]+" on a phone",mob=True,cls="ph")}</div>' if p['desk'] else ''}
<section class="row"><h2>Overview</h2><p>{e(p['brief'])}</p></section><section class="row"><h2>The challenge</h2><p>{e(p['problem'])}</p></section>
<section class="row"><h2>{'What it does' if p['slug'] in('mira','firth') else 'What I did'}</h2><div class="did">{''.join(f'<div><h3>{e(a)}</h3><p>{e(b)}</p></div>' for a,b in p['did'])}</div></section>
{''.join(f'<figure>{pic(a,b)}<figcaption>{e(b)}</figcaption></figure>' for a,b in p.get('shots',[]))}{f'<p class="t note">{e(p["note"])}</p>' if p.get('note') else ''}
<section class="row"><h2>{'Where it stands' if p['slug'] in('mira','firth') else 'The result'}</h2><ul>{''.join(f'<li>{e(x)}</li>' for x in p['result'])}</ul></section>{seo() if p.get('seo') else ''}</article>
<nav class="next w" aria-label="More work"><a href="/work/{n['slug']}/"><span>Next project</span><b>{e(n['title'])}</b></a><a class="btn" href="/#contact">Start a project like this</a></nav>'''
    ti=f"{p['title']}: {p['kind']} | Shahmeer Kashif"
    page(f"/work/{p['slug']}/",ti,p['line'],body,{'@context':'https://schema.org','@graph':[{'@type':'CreativeWork','name':p['title'],'description':p['brief'],'url':f"{SITE}/work/{p['slug']}/",'creator' if p['slug'] not in('mira','firth') else 'contributor':{'@type':'Person','@id':SITE+'/#person','name':'Shahmeer Kashif'}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':SITE+'/'},{'@type':'ListItem','position':2,'name':p['title'],'item':f"{SITE}/work/{p['slug']}/"}]}]})
page('/404.html','Page not found | Shahmeer Kashif','This page does not exist.','<section class="w case"><h1>This page doesn’t exist.</h1><p class="lead">It may have moved when the site was rebuilt.</p><p class="acts"><a class="btn" href="/">Go to the home page</a></p></section>',{'@context':'https://schema.org','@type':'WebPage','name':'Page not found'},False)
w('case-studies.html',f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Moved to selected work</title><link rel="canonical" href="{SITE}/"><meta http-equiv="refresh" content="0;url=/#work"></head><body><a href="/#work">See selected work</a></body></html>')
w('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}{u}</loc></url>\n' for u in ['/']+[f"/work/{p['slug']}/" for p in P])+'</urlset>\n')
w('robots.txt',f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')
print('built',len(P)+1,'pages')

# Home page stylesheet: comments and spare whitespace out, everything else untouched.
import re
c=''.join(open(os.path.join(R,'assets',f),encoding='utf-8').read() for f in ('js/lenis.css','css/style.css'))
c=re.sub(r'/\*.*?\*/','',c,flags=re.S); c=re.sub(r'\s+',' ',c); c=re.sub(r'\s*([{};,])\s*',r'\1',c).replace(';}','}')
w('assets/css/style.min.css',c.strip())
