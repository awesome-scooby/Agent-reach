import json, math, statistics as st, sys
R=json.load(open("dffh/rent.json"))["3 bedroom house"]; V=json.load(open("vg.json"))["ts"]
METRO={'Inner Melbourne','Inner Eastern Melbourne','Southern Melbourne','North Western Melbourne','North Eastern Melbourne','Outer Eastern Melbourne','Outer Western Melbourne','South Eastern Melbourne','Mornington Peninsula'}
def pear(x,y):
    mx=st.mean(x); my=st.mean(y); return sum((a-mx)*(b-my) for a,b in zip(x,y))/math.sqrt(sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))
pairs=[]
for g,v in R.items():
    if v["region"] not in METRO or g=="Group Total": continue
    for part in g.split("-"):
        k=part.strip().upper()
        if k in V: pairs.append((k,g))
print("suburbs matched to their own rent group:",len(pairs))
def hv(n,y):
    e=V[n].get(str(y)); return e["v"] if e and e["v"] and not e["small"] else None
def rent(g,y):
    e=R[g]["s"].get(f"Jun {y}"); return e[0] if e and e[1] and e[1]>=10 else None
for t,(a,b) in [(2015,(2016,2019)),(2016,(2017,2021)),(2017,(2018,2022)),(2019,(2020,2024)),(2020,(2021,2025)),(2021,(2022,2025)),(2022,(2023,2025))]:
    xs=[];ys=[];ls=[];ms=[]
    for n,g in pairs:
        p=hv(n,t); r=rent(g,t); pa=hv(n,a); pb=hv(n,b); p0=hv(n,t-4) if t-4>=2015 else None
        if p and r and pa and pb and p<1.6e6:
            xs.append(r*52/p); ys.append((pb/pa)**(1/(b-a))-1); ls.append(math.log(p))
    print(f"yield {t} -> CAGR {a}-{b}: n={len(xs)} r={pear(xs,ys):+.2f}  (price level r={pear(ls,ys):+.2f})  1SD yield = {st.pstdev(ys)*pear(xs,ys)*100:+.2f}pp/yr")
# affordable subset
print("-- houses under $900k at the time")
for t,(a,b) in [(2016,(2017,2021)),(2019,(2020,2024)),(2020,(2021,2025)),(2021,(2022,2025))]:
    xs=[];ys=[]
    for n,g in pairs:
        p=hv(n,t); r=rent(g,t); pa=hv(n,a); pb=hv(n,b)
        if p and r and pa and pb and p<900e3: xs.append(r*52/p); ys.append((pb/pa)**(1/(b-a))-1)
    print(f"yield {t} -> CAGR {a}-{b}: n={len(xs)} r={pear(xs,ys):+.2f}  1SD = {st.pstdev(ys)*pear(xs,ys)*100:+.2f}pp/yr")
