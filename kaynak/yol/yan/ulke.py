# Overture ülke sınırları (kara) -> <iş klasörü>/ulke.pkl
from saha import W
import pyarrow.compute as pc,pyarrow.dataset as ds,pyarrow.fs as pf,shapely,pickle
D=ds.dataset('overturemaps-us-west-2/release/2026-12-16.0/theme=divisions/type=division_area',filesystem=pf.S3FileSystem(region='us-west-2',anonymous=True),format='parquet')
f=lambda k:pc.field('bbox',k)
T=D.to_table(columns=['country','class','geometry'],filter=(pc.field('subtype')=='country')&(f('xmax')>-12)&(f('xmin')<46)&(f('ymax')>33)&(f('ymin')<72))
o={}
for r in T.to_pylist():
    g=shapely.make_valid(shapely.simplify(shapely.clip_by_rect(shapely.from_wkb(r['geometry']),-32,27,50,72),.0002)); print(r['country'],r['class'],shapely.get_num_coordinates(g)); o.setdefault((r['country'],r['class']),[]).append(g)
pickle.dump(o,open(W+'/ulke.pkl','wb'))
