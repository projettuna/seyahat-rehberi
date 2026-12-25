#include <vector>
#include <queue>
#include <cstdint>
#include <cmath>
#include <omp.h>
using namespace std;
// ç: ns kaynak; hb: hedef başları; sonuç ow, ok; yol istenirse dosya yerine bellek
struct P{vector<int32_t> v;};
static vector<vector<int32_t>> YOL;
extern "C" void dij(int n,const int64_t*ip,const int32_t*ix,const double*w,const double*k,const int32_t*ed,int ns,const int32_t*src,const int64_t*hb,const int32_t*hd,const double*sinir,double*ow,double*ok,int yol){
  if(yol){YOL.assign(hb[ns],{});}
  #pragma omp parallel
  { vector<double> D(n,1e18); vector<float> Kk(n); vector<int32_t> pe(n,-1),pn(n,-1); vector<int32_t> dok; vector<char> hed(n,0);
    #pragma omp for schedule(dynamic,16)
    for(int s=0;s<ns;s++){ int S=src[s]; int kal=0; for(int64_t h=hb[s];h<hb[s+1];h++){ow[h]=ok[h]=NAN; if(hd[h]>=0&&!hed[hd[h]]){hed[hd[h]]=1;kal++;}}
      if(S>=0){ priority_queue<pair<double,int>,vector<pair<double,int>>,greater<pair<double,int>>> q; D[S]=0;Kk[S]=0;pn[S]=-1;dok.push_back(S);q.push({0,S});
        while(!q.empty()&&kal>0){auto [d,u]=q.top();q.pop(); if(d>D[u])continue; if(d>sinir[s])break; if(hed[u]==1){hed[u]=2;kal--;}
          for(int64_t j=ip[u];j<ip[u+1];j++){int v=ix[j];double z=d+w[j]; if(z<D[v]){ if(D[v]>1e17)dok.push_back(v); D[v]=z;Kk[v]=Kk[u]+k[j];pn[v]=u;pe[v]=ed[j];q.push({z,v});}}}
        for(int64_t h=hb[s];h<hb[s+1];h++){int t=hd[h]; if(t>=0&&hed[t]==2){ow[h]=D[t];ok[h]=Kk[t]; if(yol){auto&V=YOL[h];for(int x=t;x!=S;x=pn[x])V.push_back(pe[x]);}}}
      }
      for(int64_t h=hb[s];h<hb[s+1];h++)if(hd[h]>=0)hed[hd[h]]=0; for(int x:dok){D[x]=1e18;pn[x]=-1;pe[x]=-1;} dok.clear(); }
  }}
extern "C" int64_t yolboy(int64_t h){return YOL[h].size();}
extern "C" void yolal(int64_t h,int32_t*o){for(size_t i=0;i<YOL[h].size();i++)o[i]=YOL[h][YOL[h].size()-1-i];}
extern "C" void kullan(int64_t*o){for(auto&v:YOL)for(int x:v)o[x]++;}
