import json, math, sys
vg = json.load(open(sys.argv[1])); OUT = sys.argv[2]
H, U, L, TS = vg["house"], vg["unit"], vg["land"], vg["ts"]
CBD = (-37.8136, 144.9631)
# name: (region, lat, lng, highway_score, highway, train)  — geography is author knowledge, approximate
G = {
 "DALLAS":("North",-37.672,144.937,3,"M80 Ring Rd · Hume Hwy","Craigieburn line (Broadmeadows)"),
 "COOLAROO":("North",-37.655,144.928,3,"M80 Ring Rd · Hume Fwy","Craigieburn line"),
 "BROADMEADOWS":("North",-37.682,144.918,3,"M80 Ring Rd","Craigieburn line"),
 "MEADOW HEIGHTS":("North",-37.651,144.918,3,"M80 Ring Rd · Hume Fwy","Craigieburn line (Coolaroo)"),
 "JACANA":("North",-37.687,144.913,3,"M80 Ring Rd","Craigieburn line"),
 "CAMPBELLFIELD":("North",-37.668,144.955,3,"M80 Ring Rd · Hume Hwy","Upfield line"),
 "ROXBURGH PARK":("North",-37.627,144.930,3,"Hume Fwy","Craigieburn line"),
 "CRAIGIEBURN":("North",-37.600,144.942,3,"Hume Fwy","Craigieburn line"),
 "MICKLEHAM":("North",-37.560,144.905,2,"Mickleham Rd → Hume Fwy","None (bus)"),
 "KALKALLO":("North",-37.535,144.946,3,"Hume Fwy","Seymour V/Line (Donnybrook)"),
 "DONNYBROOK":("North",-37.540,144.970,3,"Hume Fwy","Seymour V/Line"),
 "BEVERIDGE":("North",-37.475,144.990,3,"Hume Fwy","None (Wallan V/Line)"),
 "WALLAN":("North",-37.416,144.978,3,"Hume Fwy","Seymour V/Line"),
 "WOLLERT":("North",-37.600,145.030,2,"Craigieburn Rd → Hume Fwy","None (bus to Epping)"),
 "EPPING":("North",-37.640,145.012,3,"M80 Ring Rd · Hume Fwy","Mernda line"),
 "MERNDA":("North",-37.601,145.097,1,"Plenty Rd","Mernda line"),
 "THOMASTOWN":("North",-37.681,145.015,3,"M80 Ring Rd","Mernda line"),
 "LALOR":("North",-37.666,145.018,3,"M80 Ring Rd","Mernda line"),
 "SUNBURY":("North",-37.578,144.727,3,"Calder Fwy","Sunbury line"),
 "DIGGERS REST":("North",-37.627,144.718,3,"Calder Fwy","Sunbury line"),
 "MELTON":("West",-37.683,144.585,3,"Western Fwy","Ballarat V/Line"),
 "MELTON SOUTH":("West",-37.703,144.575,3,"Western Fwy","Ballarat V/Line"),
 "MELTON WEST":("West",-37.680,144.555,3,"Western Fwy","Ballarat V/Line (Melton)"),
 "KURUNJANG":("West",-37.668,144.598,3,"Western Fwy","Ballarat V/Line (Melton)"),
 "BROOKFIELD":("West",-37.700,144.545,3,"Western Fwy","Ballarat V/Line (Melton)"),
 "HARKNESS":("West",-37.665,144.555,2,"Western Fwy (via Melton)","None (bus)"),
 "WEIR VIEWS":("West",-37.720,144.560,3,"Western Fwy","Ballarat V/Line (Melton)"),
 "STRATHTULLOH":("West",-37.725,144.590,3,"Western Fwy","Ballarat V/Line (Cobblebank)"),
 "THORNHILL PARK":("West",-37.712,144.620,3,"Western Fwy","Ballarat V/Line (Cobblebank)"),
 "COBBLEBANK":("West",-37.712,144.605,3,"Western Fwy","Ballarat V/Line"),
 "ROCKBANK":("West",-37.730,144.655,3,"Western Fwy","Ballarat V/Line"),
 "AINTREE":("West",-37.715,144.675,3,"Western Fwy","Ballarat V/Line (Rockbank)"),
 "DEANSIDE":("West",-37.733,144.700,3,"Western Fwy","Ballarat V/Line (Rockbank)"),
 "FRASER RISE":("West",-37.705,144.718,2,"Plumpton Rd → Western Fwy","Ballarat V/Line (Caroline Springs)"),
 "CAROLINE SPRINGS":("West",-37.740,144.740,3,"Western Fwy","Ballarat V/Line"),
 "WYNDHAM VALE":("West",-37.893,144.630,3,"Princes Fwy","Geelong V/Line"),
 "MANOR LAKES":("West",-37.875,144.580,3,"Princes Fwy","Geelong V/Line (Wyndham Vale)"),
 "WERRIBEE":("West",-37.900,144.662,3,"Princes Fwy","Werribee line"),
 "HOPPERS CROSSING":("West",-37.882,144.700,3,"Princes Fwy","Werribee line"),
 "TARNEIT":("West",-37.835,144.668,2,"Leakes Rd → Princes Fwy","Geelong V/Line"),
 "TRUGANINA":("West",-37.820,144.735,3,"M80 Ring Rd · Princes Fwy","None (Williams Landing)"),
 "LAVERTON":("West",-37.862,144.770,3,"Princes Fwy · M80 Ring Rd","Werribee line"),
 "ALTONA MEADOWS":("West",-37.882,144.785,3,"Princes Fwy · M80 Ring Rd","Werribee line (Laverton)"),
 "ST ALBANS":("West",-37.745,144.800,3,"M80 Ring Rd","Sunbury line"),
 "KINGS PARK":("West",-37.735,144.775,2,"M80 Ring Rd (via St Albans)","Sunbury line (Watergardens)"),
 "ALBANVALE":("West",-37.745,144.770,3,"M80 Ring Rd","Sunbury line (Ginifer)"),
 "DELAHEY":("West",-37.722,144.778,2,"Calder Fwy","Sunbury line (Keilor Plains)"),
 "DEER PARK":("West",-37.770,144.770,3,"Western Fwy · M80 Ring Rd","Ballarat V/Line"),
 "ARDEER":("West",-37.777,144.800,3,"Western Fwy","Ballarat V/Line"),
 "SUNSHINE NORTH":("West",-37.770,144.830,3,"Western Fwy · M80 Ring Rd","Sunbury line (Sunshine)"),
 "BRAYBROOK":("West",-37.785,144.855,3,"Western Fwy","Sunbury line (Tottenham)"),
 "DOVETON":("South-East",-37.990,145.240,3,"Monash Fwy · EastLink","Pakenham line (Hallam)"),
 "EUMEMMERRING":("South-East",-37.997,145.252,3,"Monash Fwy","Pakenham line (Hallam)"),
 "DANDENONG":("South-East",-37.987,145.215,3,"Monash Fwy · EastLink","Pakenham + Cranbourne lines"),
 "HALLAM":("South-East",-38.005,145.270,3,"Monash Fwy","Pakenham line"),
 "NOBLE PARK":("South-East",-37.968,145.175,3,"Monash Fwy · EastLink","Pakenham line"),
 "SPRINGVALE":("South-East",-37.950,145.152,2,"Springvale Rd → Monash Fwy","Pakenham line"),
 "HAMPTON PARK":("South-East",-38.035,145.262,2,"Western Port Hwy → Monash Fwy","Cranbourne line (Lynbrook)"),
 "NARRE WARREN":("South-East",-38.028,145.302,3,"Monash Fwy","Pakenham line"),
 "CRANBOURNE":("South-East",-38.100,145.283,1,"South Gippsland Hwy","Cranbourne line"),
 "CRANBOURNE WEST":("South-East",-38.102,145.255,2,"Western Port Hwy","Cranbourne line"),
 "CRANBOURNE EAST":("South-East",-38.112,145.310,1,"South Gippsland Hwy","Cranbourne line"),
 "CLYDE":("South-East",-38.130,145.335,1,"Ballarto Rd","None (bus)"),
 "PAKENHAM":("South-East",-38.075,145.480,3,"Princes Fwy","Pakenham line"),
 "OFFICER":("South-East",-38.060,145.410,3,"Princes Fwy","Pakenham line"),
 "FRANKSTON NORTH":("South-East",-38.122,145.150,3,"EastLink · Peninsula Link","Frankston line (Kananook)"),
 "FRANKSTON":("South-East",-38.145,145.125,3,"EastLink · Peninsula Link","Frankston line"),
 "CARRUM DOWNS":("South-East",-38.098,145.180,3,"EastLink","None (bus)"),
 "BAYSWATER NORTH":("East",-37.825,145.285,3,"EastLink","Belgrave line (Bayswater)"),
 "BORONIA":("East",-37.862,145.285,2,"Burwood Hwy → EastLink","Belgrave line"),
 "CROYDON":("East",-37.795,145.282,2,"Maroondah Hwy → EastLink","Lilydale line"),
 "RINGWOOD":("East",-37.815,145.230,3,"EastLink · Maroondah Hwy","Belgrave + Lilydale lines"),
 "KILSYTH":("East",-37.805,145.315,2,"Canterbury Rd → EastLink","None (bus)"),
 "LILYDALE":("East",-37.757,145.350,1,"Maroondah Hwy","Lilydale line"),
}
P = [("Laverton North–Truganina logistics",-37.830,144.755),("Derrimut",-37.795,144.770),
     ("Sunshine–Brooklyn",-37.805,144.845),("Ravenhall",-37.760,144.735),("Werribee employment precinct",-37.888,144.690),
     ("Melbourne Airport–Tullamarine",-37.690,144.860),("Somerton–Campbellfield",-37.640,144.950),
     ("Merrifield (Mickleham)",-37.560,144.925),("Epping–Cooper St",-37.632,144.995),("Thomastown",-37.685,145.030),
     ("Dandenong South",-38.020,145.200),("Carrum Downs–Seaford",-38.085,145.170),("Braeside–Moorabbin",-37.990,145.110),
     ("Hallam–Lyndhurst",-38.020,145.255),("Pakenham employment",-38.070,145.455),
     ("Bayswater–Knoxfield–Scoresby",-37.860,145.250),("Fishermans Bend–Port Melbourne",-37.830,144.920)]
def km(a,b):
    R=6371; la1,lo1,la2,lo2=map(math.radians,(a[0],a[1],b[0],b[1]))
    h=math.sin((la2-la1)/2)**2+math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 2*R*math.asin(math.sqrt(h))
def q5(rec):
    if not rec: return None
    return [[int(x["v"]) if x["v"] else None, 1 if x["small"] else 0] for x in rec["q"]]
out=[]; missing=[]
for n,(reg,la,lo,hs,hw,tr) in G.items():
    h,u,l,ts = H.get(n),U.get(n),L.get(n),TS.get(n)
    if not h and not u: missing.append(n); continue
    ser=[int(ts[str(y)]["v"]) if ts and ts.get(str(y)) and ts[str(y)]["v"] else None for y in vg["years"]] if ts else []
    pts=[v for v in ser if v]
    cagr = ((ser[-1]/ser[0])**(1/10)-1) if ser and ser[0] and ser[-1] else None
    ch=[ser[i]/ser[i-1]-1 for i in range(1,len(ser)) if ser[i] and ser[i-1]]
    sd = (sum((c-sum(ch)/len(ch))**2 for c in ch)/(len(ch)-1))**.5 if len(ch)>2 else None
    peak=0; mdd=0
    for v in pts:
        peak=max(peak,v); mdd=min(mdd, v/peak-1)
    d=km((la,lo),CBD); near=min(P,key=lambda p:km((la,lo),(p[1],p[2])))
    out.append({"n":n.title().replace("Mcc","McC"),"key":n,"r":reg,"lat":la,"lng":lo,"hs":hs,"hw":hw,"tr":tr,
      "km":round(d,1),"hub":near[0],"hubKm":round(km((la,lo),(near[1],near[2])),1),
      "h":q5(h),"hSales":int(h["sales"]) if h and h["sales"] else 0,"hYoy":h["yoy"] if h else None,
      "u":q5(u),"uSales":int(u["sales"]) if u and u["sales"] else 0,
      "l":q5(l),"lSales":int(l["sales"]) if l and l["sales"] else 0,
      "ts":ser,"cagr":round(cagr,4) if cagr else None,"sd":round(sd,4) if sd else None,"mdd":round(mdd,4)})
print("suburbs:",len(out),"| missing:",missing)
sds=sorted(x["sd"] for x in out if x["sd"]); print("sd median",sds[len(sds)//2], "range",sds[0],sds[-1])
json.dump({"suburbs":out,"hubs":[{"n":p[0],"lat":p[1],"lng":p[2]} for p in P],"years":vg["years"]},open(OUT,"w"),separators=(",",":"))
import os; print("bytes",os.path.getsize(OUT))
for x in sorted(out,key=lambda x:x["km"])[:5]: print(" ",x["n"],x["km"],"km |",x["hub"],x["hubKm"],"km | cagr",x["cagr"],"| sd",x["sd"])
