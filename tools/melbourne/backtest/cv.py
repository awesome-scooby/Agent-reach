import json, math, statistics as st
R=json.load(open("bt_rows.json"))
for r in R: r["lhinc"]=math.log(r["hinc"]); r["lbaPre"]=math.log1p(r["baPre"])
def ols(X,y):
    # normal equations, small k
    k=len(X[0]); A=[[sum(X[i][a]*X[i][b] for i in range(len(X))) for b in range(k)] for a in range(k)]
    v=[sum(X[i][a]*y[i] for i in range(len(X))) for a in range(k)]
    for c in range(k):
        p=max(range(c,k),key=lambda r_:abs(A[r_][c])); A[c],A[p]=A[p],A[c]; v[c],v[p]=v[p],v[c]
        for r_ in range(k):
            if r_!=c:
                f=A[r_][c]/A[c][c]; A[r_]=[a-f*b for a,b in zip(A[r_],A[c])]; v[r_]-=f*v[c]
    return [v[i]/A[i][i] for i in range(k)]
def pear(x,y):
    mx=st.mean(x); my=st.mean(y); return sum((a-mx)*(b-my) for a,b in zip(x,y))/math.sqrt(sum((a-mx)**2 for a in x)*sum((b-my)**2 for b in y))
def rank(v):
    o=sorted(range(len(v)),key=lambda i:v[i]); r=[0]*len(v)
    for k,i in enumerate(o): r[i]=k
    return r
def loo(feats):
    y=[r["y"] for r in R]; preds=[]
    for i in range(len(R)):
        tr=[r for j,r in enumerate(R) if j!=i]
        # standardise on train
        mu={f:st.mean(r[f] for r in tr) for f in feats}; sd={f:st.pstdev([r[f] for r in tr]) for f in feats}
        X=[[1]+[(r[f]-mu[f])/sd[f] for f in feats] for r in tr]
        b=ols(X,[r["y"] for r in tr])
        preds.append(b[0]+sum(b[k+1]*(R[i][f]-mu[f])/sd[f] for k,f in enumerate(feats)))
    rmse=math.sqrt(st.mean((p-t)**2 for p,t in zip(preds,y)))
    return rmse, pear(preds,y), pear(rank(preds),rank(y))
y=[r["y"] for r in R]
base=math.sqrt(st.mean((t-st.mean(y))**2 for t in y))
print(f"observed sd {st.pstdev(y)*100:.2f}pp  mean {st.mean(y)*100:+.2f}%  baseline RMSE {base*100:.2f}pp")
for feats in [["sd"],["dip1719"],["lhinc"],["pti"],["mti"],["lbaPre"],["dip1719","lhinc"],["dip1719","pti"],["dip1719","lhinc","lbaPre"],["dip1719","pti","lbaPre"],["lhinc","lbaPre"],["dip1719","lhinc","km"],["dip1719","lhinc","pop1621"],["dip1719","mti","lbaPre"]]:
    rm,p,s=loo(feats); print(f"{'+'.join(feats):28} LOO rmse {rm*100:.2f}pp  r {p:+.2f}  rho {s:+.2f}")
# does income also explain the EARLIER downturn (2017-19)? out-of-period check
print("hinc vs dip1719:", round(pear([r['lhinc'] for r in R],[r['dip1719'] for r in R]),2), " pti vs dip1719:", round(pear([r['pti'] for r in R],[r['dip1719'] for r in R]),2))
print("corr lhinc~lbaPre", round(pear([r['lhinc'] for r in R],[r['lbaPre'] for r in R]),2), " lhinc~km", round(pear([r['lhinc'] for r in R],[r['km'] for r in R]),2))
