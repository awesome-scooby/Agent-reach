import json, sys, math
H=json.load(open(sys.argv[1])); A=json.load(open(sys.argv[2]))["suburbs"]
yrs=H["years"]; ix={y:i for i,y in enumerate(yrs)}
def rank(v):
    o=sorted(range(len(v)),key=lambda i:v[i]); r=[0]*len(v)
    for k,i in enumerate(o): r[i]=k
    return r
def pear(x,y):
    n=len(x); mx=sum(x)/n; my=sum(y)/n
    sx=math.sqrt(sum((a-mx)**2 for a in x)); sy=math.sqrt(sum((b-my)**2 for b in y))
    return sum((a-mx)*(b-my) for a,b in zip(x,y))/(sx*sy)
rows=[]
for s in H["suburbs"]:
    t=s["ts"]; a=A[s["n"]]
    if not all(t[ix[y]] for y in (2017,2019,2020,2021,2022,2023)): continue
    rows.append(dict(n=s["n"], y=t[ix[2023]]/t[ix[2022]]-1,
      dip1719=t[ix[2019]]/t[ix[2017]]-1, boom2022=t[ix[2022]]/t[ix[2020]]-1,
      sd=s["sd"], km=s["km"], pti=t[ix[2021]]/(a["hinc"]*52), mti=a["mort"]*12/(a["hinc"]*52),
      ry=a["rent"]*52/t[ix[2021]], pop1621=a["pop1621"], baPre=a["baPre"], hinc=a["hinc"], price21=t[ix[2021]], hs=s["hs"]))
print("n =",len(rows))
ys=[r["y"] for r in rows]
for f in ["dip1719","boom2022","sd","km","pti","mti","ry","pop1621","baPre","hinc","price21","hs"]:
    x=[r[f] for r in rows]
    print(f"{f:9} pearson {pear(x,ys):+.2f}  spearman {pear(rank(x),rank(ys)):+.2f}")
json.dump(rows,open("bt_rows.json","w"))
