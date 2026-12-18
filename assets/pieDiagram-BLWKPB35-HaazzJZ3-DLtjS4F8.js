import{m as j}from"./chunk-BAOP5US2-FvrhNHwX-DjuPmeb-.js";import{a6 as q,a5 as G,a7 as I,a8 as Y,aj as Z,ak as H,_ as p,l as R,g as J,aC as K,aV as Q,aX as U,aa as tt,aq as et,aD as at,aY as y,aZ as it,a_ as O}from"./ApiDocumentationPage-BDUcjZLx.js";import{X as rt}from"./gitGraph-YCYPL57B-Dl-tvbav-CLHieEQM.js";import{h as V}from"./arc-VEdygi60-i5icFfyE.js";import{h as nt}from"./ordinal-DfAQgscy-Pc8f3NoK.js";import"./vue-DE4clbaf.js";import"./index-D0cx-Blf.js";import"./kongponents-Bs0s0gSe.js";import"./specRenderer-8eUQ0HjW.js";import"./getMessageFromError-CVBKUFoN.js";import"./document-BCe1FcFv.js";import"./feature-flags-a_UQYQzK.js";import"./_baseUniq-DOzgCiWZ-CfHKv64B.js";import"./_basePickBy-BojYVULa-CoYtOBsj.js";import"./clone-Cbmb4CrZ-2I4d8OrK.js";import"./init-DjUOC4st-DHuO7-vr.js";function lt(t,a){return a<t?-1:a>t?1:a>=t?0:NaN}function ot(t){return t}function st(){var t=ot,a=lt,l=null,h=y(0),g=y(O),w=y(0);function n(e){var i,s=(e=it(e)).length,u,A,x=0,c=new Array(s),r=new Array(s),m=+h.apply(this,arguments),$=Math.min(O,Math.max(-O,g.apply(this,arguments)-m)),f,v=Math.min(Math.abs($)/s,w.apply(this,arguments)),C=v*($<0?-1:1),d;for(i=0;i<s;++i)(d=r[c[i]=i]=+t(e[i],i,e))>0&&(x+=d);for(a!=null?c.sort(function(S,T){return a(r[S],r[T])}):l!=null&&c.sort(function(S,T){return l(e[S],e[T])}),i=0,A=x?($-s*C)/x:0;i<s;++i,m=f)u=c[i],d=r[u],f=m+(d>0?d*A:0)+C,r[u]={data:e[u],index:i,value:d,startAngle:m,endAngle:f,padAngle:v};return r}return n.value=function(e){return arguments.length?(t=typeof e=="function"?e:y(+e),n):t},n.sortValues=function(e){return arguments.length?(a=e,l=null,n):a},n.sort=function(e){return arguments.length?(l=e,a=null,n):l},n.startAngle=function(e){return arguments.length?(h=typeof e=="function"?e:y(+e),n):h},n.endAngle=function(e){return arguments.length?(g=typeof e=="function"?e:y(+e),n):g},n.padAngle=function(e){return arguments.length?(w=typeof e=="function"?e:y(+e),n):w},n}var ct=at.pie,_={sections:new Map,showData:!1},M=_.sections,F=_.showData,pt=structuredClone(ct),ut=p(()=>structuredClone(pt),"getConfig"),dt=p(()=>{M=new Map,F=_.showData,et()},"clear"),gt=p(({label:t,value:a})=>{M.has(t)||(M.set(t,a),R.debug(`added new section: ${t}, with value: ${a}`))},"addSection"),mt=p(()=>M,"getSections"),ft=p(t=>{F=t},"setShowData"),ht=p(()=>F,"getShowData"),B={getConfig:ut,clear:dt,setDiagramTitle:H,getDiagramTitle:Z,setAccTitle:Y,getAccTitle:I,setAccDescription:G,getAccDescription:q,addSection:gt,getSections:mt,setShowData:ft,getShowData:ht},xt=p((t,a)=>{j(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),St={parse:p(async t=>{const a=await rt("pie",t);R.debug(a),xt(a,B)},"parse")},yt=p(t=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),wt=yt,At=p(t=>{const a=[...t.entries()].map(l=>({label:l[0],value:l[1]})).sort((l,h)=>h.value-l.value);return st().value(l=>l.value)(a)},"createPieArcs"),$t=p((t,a,l,h)=>{R.debug(`rendering pie chart
`+t);const g=h.db,w=J(),n=K(g.getConfig(),w.pie),e=40,i=18,s=4,u=450,A=u,x=Q(a),c=x.append("g");c.attr("transform","translate("+A/2+","+u/2+")");const{themeVariables:r}=w;let[m]=U(r.pieOuterStrokeWidth);m??(m=2);const $=n.textPosition,f=Math.min(A,u)/2-e,v=V().innerRadius(0).outerRadius(f),C=V().innerRadius(f*$).outerRadius(f*$);c.append("circle").attr("cx",0).attr("cy",0).attr("r",f+m/2).attr("class","pieOuterCircle");const d=g.getSections(),S=At(d),T=[r.pie1,r.pie2,r.pie3,r.pie4,r.pie5,r.pie6,r.pie7,r.pie8,r.pie9,r.pie10,r.pie11,r.pie12],D=nt(T);c.selectAll("mySlices").data(S).enter().append("path").attr("d",v).attr("fill",o=>D(o.data.label)).attr("class","pieCircle");let W=0;d.forEach(o=>{W+=o}),c.selectAll("mySlices").data(S).enter().append("text").text(o=>(o.data.value/W*100).toFixed(0)+"%").attr("transform",o=>"translate("+C.centroid(o)+")").style("text-anchor","middle").attr("class","slice"),c.append("text").text(g.getDiagramTitle()).attr("x",0).attr("y",-400/2).attr("class","pieTitleText");const z=c.selectAll(".legend").data(D.domain()).enter().append("g").attr("class","legend").attr("transform",(o,b)=>{const k=i+s,N=k*D.domain().length/2,X=12*i,P=b*k-N;return"translate("+X+","+P+")"});z.append("rect").attr("width",i).attr("height",i).style("fill",D).style("stroke",D),z.data(S).append("text").attr("x",i+s).attr("y",i-s).text(o=>{const{label:b,value:k}=o.data;return g.getShowData()?`${b} [${k}]`:b});const L=Math.max(...z.selectAll("text").nodes().map(o=>(o==null?void 0:o.getBoundingClientRect().width)??0)),E=A+e+i+s+L;x.attr("viewBox",`0 0 ${E} ${u}`),tt(x,u,E,n.useMaxWidth)},"draw"),Tt={draw:$t},Nt={parser:St,db:B,renderer:Tt,styles:wt};export{Nt as diagram};
