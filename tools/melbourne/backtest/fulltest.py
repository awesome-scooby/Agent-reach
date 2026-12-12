import json, csv, re, math, statistics as st, sys
from collections import defaultdict
V=json.load(open("vg.json"))
cen=defaultdict(dict); names=defaultdict(list)
for r in csv.DictReader(open("abs/g02_sal.csv",encoding="utf-8")):
    if not r["STATE: State"].startswith("2:"): continue
    nm=r["REGION: Region"].split(": ",1)[1]; m=r["MEDAVG: Median/Average"].split(":")[0]
    if m in ("4","6") and r["OBS_VALUE"]: cen[nm]["hinc" if m=="4" else "rent"]=float(r["OBS_VALUE"])
base=defaultdict(list)
for nm in cen: base[re.sub(r"\s*\((?:[^)]*- )?Vic\.\)$","",nm).upper()].append(nm)
def pear(x,y):
    mx=st.mean(x); my=st.mean(y); return sum((a-mx)*(b-my) for a,b in zip(x,y))/math.sqrt(sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))
def rank(v):
    o=sorted(range(len(v)),key=lambda i:v[i]); r=[0]*len(v)
    for k,i in enumerate(o): r[i]=k
    return r
R=[]
for k,ts in V["ts"].items():
    c=base.get(k)
    if not c or len(c)!=1: continue
    c=cen[c[0]]
    if "hinc" not in c or "rent" not in c or c["hinc"]<=0: continue
    g=lambda y:(ts.get(str(y)) or {}).get("v")
    sm=lambda y:(ts.get(str(y)) or {}).get("small",True)
    if not all(g(y) and not sm(y) for y in range(2015,2026)): continue
    R.append(dict(n=k,y2223=g(2023)/g(2022)-1,dip=g(2019)/g(2017)-1,inc=math.log(c["hinc"]),pti=g(2021)/(c["hinc"]*52),
       yld=c["rent"]*52/g(2021),lvl21=math.log(g(2021)),lvl15=math.log(g(2015)),lvl19=math.log(g(2019)),lvl23=math.log(g(2023)),
       g1519=(g(2019)/g(2015))**.25-1,g1521=(g(2021)/g(2015))**(1/6)-1,g2125=(g(2025)/g(2021))**.25-1,g2325=(g(2025)/g(2023))**.5-1,p21=g(2021)))
def show(R,label):
    print(f"\n== {label}  n={len(R)}")
    y=[r["y2223"] for r in R]
    for f in ["inc","pti","dip","yld","lvl21"]:
        x=[r[f] for r in R]; print(f" 2022->23 change vs {f:5}: r {pear(x,y):+.2f} rho {pear(rank(x),rank(y)):+.2f}")
    for (f,t) in [("lvl15","g1519"),("lvl15","g1521"),("lvl21","g2125"),("lvl23","g2325"),("yld","g2125"),("inc","g2125"),("dip","g2125")]:
        x=[r[f] for r in R]; yy=[r[t] for r in R]; print(f" {t} vs {f:5}: r {pear(x,yy):+.2f} rho {pear(rank(x),rank(yy)):+.2f}")
show(R,"all Victoria (clean series)")
show([r for r in R if 450e3<=r["p21"]<=900e3],"2021 median $450k-$900k")
json.dump(R,open("full_rows.json","w"))
