import{m as B}from"./chunk-BAOP5US2-FvrhNHwX-DjuPmeb-.js";import{a5 as S,a6 as T,aj as z,ak as D,a7 as P,a8 as W,_ as i,aC as x,aV as A,aa as F,aq as v,aD as E,aE as R,l as $}from"./ApiDocumentationPage-BDUcjZLx.js";import{X}from"./gitGraph-YCYPL57B-Dl-tvbav-CLHieEQM.js";import"./vue-DE4clbaf.js";import"./index-D0cx-Blf.js";import"./kongponents-Bs0s0gSe.js";import"./specRenderer-8eUQ0HjW.js";import"./getMessageFromError-CVBKUFoN.js";import"./document-BCe1FcFv.js";import"./feature-flags-a_UQYQzK.js";import"./_baseUniq-DOzgCiWZ-CfHKv64B.js";import"./_basePickBy-BojYVULa-CoYtOBsj.js";import"./clone-Cbmb4CrZ-2I4d8OrK.js";var C={packet:[]},u=structuredClone(C),Y=E.packet,_=i(()=>{const t=x({...Y,...R().packet});return t.showBits&&(t.paddingY+=10),t},"getConfig"),H=i(()=>u.packet,"getPacket"),L=i(t=>{t.length>0&&u.packet.push(t)},"pushWord"),M=i(()=>{v(),u=structuredClone(C)},"clear"),h={pushWord:L,getPacket:H,getConfig:_,clear:M,setAccTitle:W,getAccTitle:P,setDiagramTitle:D,getDiagramTitle:z,getAccDescription:T,setAccDescription:S},j=1e4,q=i(t=>{B(t,h);let e=-1,o=[],s=1;const{bitsPerRow:n}=h.getConfig();for(let{start:a,end:r,label:p}of t.blocks){if(r&&r<a)throw new Error(`Packet block ${a} - ${r} is invalid. End must be greater than start.`);if(a!==e+1)throw new Error(`Packet block ${a} - ${r??a} is not contiguous. It should start from ${e+1}.`);for(e=r??a,$.debug(`Packet block ${a} - ${e} with label ${p}`);o.length<=n+1&&h.getPacket().length<j;){const[f,c]=I({start:a,end:r,label:p},s,n);if(o.push(f),f.end+1===s*n&&(h.pushWord(o),o=[],s++),!c)break;({start:a,end:r,label:p}=c)}}h.pushWord(o)},"populate"),I=i((t,e,o)=>{if(t.end===void 0&&(t.end=t.start),t.start>t.end)throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);return t.end+1<=e*o?[t,void 0]:[{start:t.start,end:e*o-1,label:t.label},{start:e*o,end:t.end,label:t.label}]},"getNextFittingBlock"),G={parse:i(async t=>{const e=await X("packet",t);$.debug(e),q(e)},"parse")},J=i((t,e,o,s)=>{const n=s.db,a=n.getConfig(),{rowHeight:r,paddingY:p,bitWidth:f,bitsPerRow:c}=a,m=n.getPacket(),l=n.getDiagramTitle(),g=r+p,d=g*(m.length+1)-(l?0:r),k=f*c+2,b=A(e);b.attr("viewbox",`0 0 ${k} ${d}`),F(b,d,k,a.useMaxWidth);for(const[w,y]of m.entries())K(b,y,w,a);b.append("text").text(l).attr("x",k/2).attr("y",d-g/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),K=i((t,e,o,{rowHeight:s,paddingX:n,paddingY:a,bitWidth:r,bitsPerRow:p,showBits:f})=>{const c=t.append("g"),m=o*(s+a)+a;for(const l of e){const g=l.start%p*r+1,d=(l.end-l.start+1)*r-n;if(c.append("rect").attr("x",g).attr("y",m).attr("width",d).attr("height",s).attr("class","packetBlock"),c.append("text").attr("x",g+d/2).attr("y",m+s/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(l.label),!f)continue;const k=l.end===l.start,b=m-2;c.append("text").attr("x",g+(k?d/2:0)).attr("y",b).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",k?"middle":"start").text(l.start),k||c.append("text").attr("x",g+d).attr("y",b).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(l.end)}},"drawWord"),N={draw:J},O={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},U=i(({packet:t}={})=>{const e=x(O,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles"),dt={parser:G,db:h,renderer:N,styles:U};export{dt as diagram};
