(()=>{var w,Tn,ot,L,un,ln,Nn,on,zn,xn,fn,rt,W=Symbol.for("pv"),sn={},hn=[],lt=/^m(i|n|o|s|text|space)$/,An=Array.isArray,mn=hn.slice,G=Object.assign;function I(e){e&&e.parentNode&&e.remove()}function n(e,t,i){var a,c,l,p={},h=arguments.length;for(l in t)l=="key"?a=t[l]:l=="ref"&&typeof e!="function"?c=t[l]:p[l]=t[l];return h>2&&(p.children=h>3?mn.call(arguments,2):i),K(e,p,a,c,null)}function K(e,t,i,a,c){var l={type:e,props:t,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:W,__v:c||++Tn,__i:-1,__u:0};return!c&&w.vnode&&w.vnode(l),l}function u(e){return e.children}function Q(e,t){this.props=e,this.context=t,this.__g=0}function P(e,t){if(t!=null){for(var i;t<e.__k.length;t++)if((i=e.__k[t])&&i.__e)return i.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&P(e.__,e.__i+1)}function Sn(e){(8&e.__g||(e.__g|=8,L.push(e),ln++))&&un==w.debounceRendering||((un=w.debounceRendering)||queueMicrotask)(jn)}function jn(){try{for(var e,t,i,a,c,l,p,h=1;L.length;)if(w.__k&&w.__k(),L.length>h&&L.sort(Nn),e=L.shift(),h=L.length,e&&8&e.__g&&(c=e.__P)&&(a=(t=e.__v).__e,l=[],p=[],(i=G({constructor:W},t)).__v=t.__v+1,w.vnode&&w.vnode(i),bn(c,i,t,e.__n,c.namespaceURI,32&t.__u?[a]:null,l,a||P(t),32&t.__u,p),i.__v=t.__v,i.__.__k[i.__i]=i,Hn(l,i,p),t.__=t.__e=null,i.__e!=a))for(;(i=i.__)&&i.__c&&!i.props.__P;)i.__e=null,i.__k.some(function(d){return d&&(i.__e=d.__e)})}finally{(ln=L.length)&&(un||queueMicrotask)(jn)}}function qn(e,t,i,a,c,l,p,h,d,m,g){var k,v,s,x,C,y,_,b=a.__k||hn;for(An(t)||(t=[t]),d=st(i,t,b,d,y=t.length),k=0;k<y;k++)(s=i.__k[k])!=null&&(v=~s.__i&&b[s.__i]||sn,s.__i=k,_=bn(e,s,v,c,l,p,h,d,m,g),x=s.__e,(v.ref!=s.ref||8&v.__u)&&(v.ref&&yn(v.ref,null,s,v),s.ref&&g.push(s.ref,s.__c||x,s)),C=C||x,!(4&s.__u)||s.__v&&d&&d==v.__e&&typeof s.type=="function"?typeof s.type=="function"&&_!==void 0?d=_:x&&(d=x.nextSibling):d=Mn(s,d,e,!v.__v),v.__&&(v.__=v.__e=null),s.__u&=-21);return i.__e=C,d}function st(e,t,i,a,c){var l,p,h,d,m,g,k,v,s,x=i.length,C=x,y=0,_=0,b=e.__k=Array(c);for(l=0;l<c;l++)(p=t[l])!=null&&typeof p!="boolean"&&typeof p!="function"?(typeof p!="object"||p.constructor===String?p=b[l]=K(null,p):An(p)?p=b[l]=K(u,{children:p}):p.constructor===W&&p.__b?p=b[l]=K(p.type,p.props,p.key,p.ref,p.__v):b[l]=p,d=l+y,p.__=e,p.__b=e.__b+1,h=null,~(m=p.__i=ht(p,i,d,C))&&(C--,(h=i[m])&&(h.__u|=2)),h&&h.__v?(p.__u|=16,m==d-1?y--:m==d+1?y++:m!=d&&(m>d?y--:y++,_=1)):(~m||(c>x?y--:c<x&&y++),typeof p.type!="function"&&(p.__u|=4))):b[l]=null;if(_){for(g=[],k=[],l=0;l<c;l++)if((p=b[l])&&16&p.__u){for(y=0,v=g.length;y<v;)g[s=y+v>>1]<p.__i?y=s+1:v=s;g[y]=p.__i,k[l]=y+1}for(y=g.length;l--;)k[l]&&(k[l]==y?y--:b[l].__u|=4)}if(C)for(l=0;l<x;l++)!(h=i[l])||2&h.__u||(h.__e==a&&(a=P(h)),vn(h,h));return a}function Mn(e,t,i,a){var c,l,p,h,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(c=e.__k)for(l=0;l<c.length;l++)(p=c[l])&&(p.__=e,t=Mn(p,t,i,!1));return t}for(t&&!t.parentNode&&(t=P(e))&&!t.parentNode&&(t=null),h=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(h!=d&&(!a&&i.moveBefore&&h.parentNode?i.moveBefore(h,t):i.insertBefore(h,t||null)),t=h;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ht(e,t,i,a){var c,l=e.key,p=e.type,h=t[i],d=h&&!(2&h.__u);if(h===null&&l==null||d&&l==h.key&&p==h.type)return i;if(a>(d?1:0)){for(c=i-1;c>=0;c--)if((h=t[c])&&!(2&h.__u)&&l==h.key&&p==h.type)return c;for(c=i+1;c<t.length;c++)if((h=t[c])&&!(2&h.__u)&&l==h.key&&p==h.type)return c}return-1}function Cn(e,t,i){i==null&&(i=""),t[0]=="-"?e.setProperty(t,i):e[t]=i}function an(e,t,i,a,c){var l,p;if(t=="style")if(typeof i=="string")e.style.cssText=i;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)i&&t in i||Cn(e.style,t);if(i)for(t in i)a&&i[t]===a[t]||Cn(e.style,t,i[t])}else if(t[0]=="o"&&t[1]=="n")typeof i!="function"&&(i=null),(e.__e||(e.__e={}))[t]=i,i&&typeof a=="function"||(p=fn[t]||(fn[t]=ct(t)),(e.__a||(e.__a={}))[t]=xn,l=t!=(t=t.replace(zn,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),i?e.addEventListener(t,p,l):e.removeEventListener(t,p,l));else{if(c=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=i==null?"":i)}catch{}if(typeof i=="function")return;i==null||i===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&i==1?"":i)}}function ct(e){return function(t){var i=this.__e;if(i){if(i=i[e],t[on]==null)t[on]=xn++;else if(t[on]<this.__a[e])return;return i(w.event?w.event(t):t)}}}function bn(e,t,i,a,c,l,p,h,d,m){var g,k,v,s,x,C,y,_,b,F,E,R,V,D,j,q,A,z,N=t.type;if(t.constructor!==W)return null;128&i.__u&&(d=32&i.__u,g=i.__c.__z)&&(t.__u|=d,k=l=[],g.nodeType==8?h=rn(g,l):l.push(g),h=l[0]||h),(g=w.__b)&&g(t);n:if(typeof N=="function"){v=p.length;try{if(_=t.props,b=(g=N.prototype)&&g.render,F=(g=N.contextType)&&a[g.__c],E=g?F?F.props.value:g.__:a,(s=i.__c)?(t.__c=s,2&s.__g&&(s.__g|=1)):(b?t.__c=s=new N(_,E):(t.__c=s=new Q(_,E),s.constructor=N,s.render=gt),F&&F.sub(s),s.state||(s.state={}),s.__n=a,s.__g|=8,s.__h=[],s.__k=[]),b&&(s.__s||(s.__s=s.state),N.getDerivedStateFromProps&&(s.__s==s.state&&(s.__s=G({},s.__s)),G(s.__s,N.getDerivedStateFromProps(_,s.__s)))),x=s.props,C=s.state,s.__v=t,i.__c){if(_!==x&&b&&!N.getDerivedStateFromProps&&s.componentWillReceiveProps&&s.componentWillReceiveProps(_,E),t.__v==i.__v&&!(8&s.__g)||!(4&s.__g)&&s.shouldComponentUpdate&&s.shouldComponentUpdate(_,s.__s,E)===!1){t.__v!=i.__v&&(s.props=_,s.state=s.__s,s.__g&=-9),t.__e=i.__e,t.__k=i.__k,t.__k.some(function(T){T&&(T.__=t)}),hn.push.apply(s.__h,s.__k),s.__k=[],s.__h.length&&p.push(s),h=P(i);break n}s.componentWillUpdate&&s.componentWillUpdate(_,s.__s,E),b&&s.componentDidUpdate&&s.__h.push(function(){s.componentDidUpdate(x,C,y)})}else b&&!N.getDerivedStateFromProps&&s.componentWillMount&&s.componentWillMount(),b&&s.componentDidMount&&s.__h.push(s.componentDidMount);s.context=E,s.props=_,s.__P=e,s.__g&=-5,R=w.__r,V=b?1:25;do s.__g&=-9,R&&R(t),g=s.render(s.props,s.state=s.__s,s.context);while(8&s.__g&&--V);b&&(hn.push.apply(s.__h,s.__k),s.__k=[]),s.state=s.__s,s.getChildContext&&(a=G({},a,s.getChildContext())),b&&i.__c&&s.getSnapshotBeforeUpdate&&(y=s.getSnapshotBeforeUpdate(x,C)),D=g&&g.type===u&&g.key==null?g.props.children:g,_.__P&&(g=h,c=(e=_.__P).namespaceURI,d=l=null,i.props&&i.props.__P!=e&&(i.__k.some(function(T){T&&vn(T,T)}),i.__k=null),h=i.__k&&P(i,0)),h=qn(e,D,t,i,a,c,l,p,h,d,m),_.__P&&(t.__e=null,h=g),t.__u&=-161,k&&k.some(I),s.__h.length&&p.push(s),1&s.__g&&(s.__g&=-4)}catch(T){if(p.length=v,t.__v=null,d||l)if(T&&T.then){if(t.__u|=128|d,l){for(~(A=l.indexOf(h||void 0))||(A=l.length);(z=l[A-1])&&z.nodeType==8;)A--;for(;A<l.length;A++)if(z=l[A])if(l[A]=null,j){if(z==q)break}else{if(z.nodeType!=8)break;z.data.startsWith("$s")&&(q=rn(j=z))}}if(!j){for(;h&&h.nodeType==8&&h.nextSibling;)h=h.nextSibling;j=h}(g=rn(j=t.__c.__z||(t.__c.__z=j)))?(t.__e=j,h=g):t.__e=h,h=h&&h.nextSibling}else l&&l.some(I);else t.__e=i.__e;t.__k||(t.__k=i.__k||[]),t.__k.some(function(X){X&&(X.__=t)}),T&&T.then||Dn(t),(g=i.__c)&&g.__v!=t&&((t.__c=g).__v=t),w.__e(T,t,i)}}else h=t.__e=pt(i.__e,t,i,a,c,l,p,d,m,e);return(g=w.diffed)&&g(t),h}function rn(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var i=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))i++;else if(e.data.startsWith("/$s")&&!--i)return e}t&&t.push(e)}}function Dn(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Dn))}function Hn(e,t,i){for(var a=0;a<i.length;)yn(i[a++],i[a++],i[a++]);w.__c&&w.__c(t,e),e.some(function(c){try{e=c.__h,c.__h=[],e.some(function(l){l.call(c)})}catch(l){w.__e(l,c.__v)}})}function pt(e,t,i,a,c,l,p,h,d,m){var g,k,v,s,x,C,y,_,b=i.props||sn,F=t.props,E=t.type;if(E=="svg"?c="http://www.w3.org/2000/svg":E=="math"?c="http://www.w3.org/1998/Math/MathML":c||(c="http://www.w3.org/1999/xhtml"),l){for(g=0;g<l.length;g++)if((x=l[g])&&(E?x.localName==E:x.nodeType==3)){e=x,l[g]=null;break}}if(!e){if(_=m.ownerDocument||document,!E)return _.createTextNode(F);e=_.createElementNS(c,E,F.is?F:m),h&&(w.__m&&w.__m(t,l),h=!1),l=null}if(E){if(m=E=="template"&&e.content||e,l=E=="textarea"&&F.defaultValue!=null?null:l&&mn.call(m.childNodes),!h&&l)for(b={},g=0;g<e.attributes.length;g++)b[(x=e.attributes[g]).name]=x.value;for(g in b)x=b[g],g=="dangerouslySetInnerHTML"?v=x:g=="children"||g in F||g=="value"&&"defaultValue"in F||g=="checked"&&"defaultChecked"in F||an(e,g,null,x,c);for(g in F)x=F[g],g=="children"?s=x:g=="dangerouslySetInnerHTML"?k=x:g=="value"?C=x:g=="checked"?y=x:h&&typeof x!="function"||b[g]===x||an(e,g,x,b[g],c);k?(h||v&&(k.__html==v.__html||k.__html==e.innerHTML)||(e.innerHTML=k.__html),t.__k=[]):(v&&(e.textContent=""),(E=="foreignObject"||c=="http://www.w3.org/1998/Math/MathML"&&lt.test(E))&&(c="http://www.w3.org/1999/xhtml"),qn(m,s,t,i,a,c,l,p,l?l[0]:i.__k&&P(i,0),h,d),l&&l.some(I)),h&&E!="textarea"||(g="value",E=="progress"&&C==null?e.removeAttribute(g):C==null||C===e[g]&&(E!="progress"||C)||an(e,g,C,b[g],c),g="checked",y!=null&&y!=e[g]&&an(e,g,y,b[g],c))}else b===F||h&&e.data==F||(e.data=F);return e}function yn(e,t,i,a){try{typeof e=="function"?t?t.__x=e(t)||1:a&&(a=a.__c||a.__e)&&(t=a.__x)&&(a.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(c){w.__e(c,i)}}function vn(e,t,i){var a,c,l,p;if(w.unmount&&w.unmount(e),!(a=e.ref)||a.current&&a.current!=e.__e||yn(a,null,t,e),a=e.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(h){w.__e(h,t)}a.__P=a.__n=null}if(a=e.__k)for(p=0;p<a.length;p++)a[p]&&vn(a[p],t,typeof e.type!="function"||i&&!e.props.__P);i||((a=e.__c)&&(a=a.__z)&&(c=rn(a,l=[]))&&(a==e.__e&&l.some(I),I(c),I(a)),I(e.__e)),e.__e=e.__c=e.__=null}function gt(e,t,i){return this.constructor(e,i)}function Bn(e,t){var i,a,c,l;w.__&&w.__(e,t),t.nodeType==9&&(t=t.documentElement),a=(i=e&&32&e.__u)?null:t.__k,t.__k=K(u,{children:[e]}),c=[],l=[],bn(t,t.__k,a||sn,sn,t.namespaceURI,a?null:t.firstChild?mn.call(t.childNodes):null,c,a?a.__e:t.firstChild,i,l),Hn(c,t.__k,l),t.__k.props.children=null}w={__e:function(e,t,i,a){for(var c,l,p;t=t.__;)if((c=t.__c)&&(t=c.__v)&&!(1&c.__g)){c.__g|=4;try{if((p=(l=c.constructor)&&l.getDerivedStateFromError)&&c.setState(l.getDerivedStateFromError(e)),c.componentDidCatch&&(c.componentDidCatch(e,a||{}),p=1),p&&8&c.__g)return void(c.__g|=2)}catch(h){e=h}}throw ln=0,e}},Tn=0,ot=function(e){return e!=null&&e.constructor===W},Q.prototype.setState=function(e,t){var i=this.__s;i&&i!=this.state||(i=this.__s=G({},this.state)),typeof e=="function"&&(e=e(G({},i),this.props)),e&&(G(i,e),this.__v&&(t&&this.__k.push(t),Sn(this)))},Q.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Sn(this))},Q.prototype.render=u,L=[],ln=0,Nn=function(e,t){return e.__v.__b-t.__v.__b},on=Symbol(),zn=/(PointerCapture)$|Capture$/i,xn=0,fn={},rt=0;var o=(e,t)=>{let i=e;for(let a of t.split(".")){if(i==null)return;i=i[a]}return i},$=e=>e==null||e===!1?"":String(e),dt=e=>n(u,null,`
`,n("div",{style:"font-family:'DM Sans','Plus Jakarta Sans',system-ui,sans-serif;color:#0F1A44;min-width:0;overflow-x:clip",ref:o(e,"rootRef")},`
`,n("div",{class:"progress",style:"position:fixed;left:0;top:0;height:4px;width:100%;z-index:40;background:linear-gradient(90deg,#2F55E4,#8FA8FF)"}),`

`,`
`,n("header",{class:"navwrap",style:"position:sticky;top:0;z-index:20;padding:12px 24px"},`
`,n("div",{class:"glass navbar",style:"max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:10px 12px 10px 16px;border-radius:999px"},`
`,n("a",{href:"#home",style:"display:flex;align-items:center;gap:10px;color:#0F1A44"},n("img",{src:"assets/d840a3550c89d07c8c34947c3cbb168d.png",alt:"Logo ULIS Campus Sharebook",style:"width:38px;height:38px;object-fit:contain"}),n("span",{style:"font-weight:800;font-size:15px"},"ULIS Campus Sharebook")),`
`,n("nav",{"aria-label":"Điều hướng chính",style:"display:flex;gap:2px;flex-wrap:wrap;font-size:14px;font-weight:500"},`
`,(o(e,"navLinks")||[]).map(t=>{let i=Object.create(e);return i.nl=t,(a=>n(u,null,n("a",{href:o(a,"nl.href"),class:"navlink","aria-current":o(a,"nl.cur"),style:o(a,"nl.style")},o(a,"nl.label"))))(i)}),`
`),`
`,n("a",{href:"#dang-ky",class:"shine",style:"padding:12px 22px;border-radius:999px;background:#2F55E4;color:#fff;font-weight:600;font-size:14px"},"Đăng ký ngay"),`
`),`
`),`

`,`
`,n("section",{id:"home","data-spy":"home",onMouseMove:o(e,"heroMove"),style:"position:relative;margin-top:-76px;padding:140px 24px 100px;background:linear-gradient(180deg,#CFDBFF 0%,#E6EDFF 45%,#F3F6FF 100%);overflow:hidden"},`
`,n("div",{class:"blob",style:"width:600px;height:540px;left:-160px;top:20px;background:#7F98FF"}),`
`,n("div",{class:"blob",style:"width:520px;height:480px;right:-140px;top:60px;background:#A9BDFF;animation-delay:-5s"}),`
`,n("div",{class:"blob",style:"width:420px;height:380px;left:40%;top:420px;background:#FFFFFF;opacity:.8;animation-delay:-9s"}),`
`,n("div",{style:o(e,"spot")}),`
`,n("div",{style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px"},`
`,n("img",{class:"floaty",src:"assets/d840a3550c89d07c8c34947c3cbb168d.png",alt:"Logo ULIS Campus Sharebook",style:"width:128px;height:132px;object-fit:contain;filter:drop-shadow(0 18px 30px rgba(47,85,228,0.30))"}),`
`,n("h1",{style:"margin:0;font-size:68px;line-height:1.05;font-weight:900;letter-spacing:-0.015em"},"ULIS Campus Sharebook"),`
`,n("p",{style:"margin:-2px 0 0;font-size:40px;line-height:1.15;font-weight:700;letter-spacing:-0.008em"},n("span",{class:"hl"},"Chia sẻ tri thức, tiếp sức mùa thi")),`
`,n("p",{style:"margin:4px 0 0;font-size:18px;line-height:1.7;color:#3A4673;max-width:700px"},"Kho tài liệu học tập dành riêng cho sinh viên ULIS - được phân loại gọn theo mã học phần, giảng viên, học kỳ và kiểm duyệt rõ ràng."),`
`,n("a",{href:"#dang-ky",class:"shine",style:"margin-top:10px;padding:17px 36px;border-radius:999px;background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;font-weight:700;font-size:17px;box-shadow:0 14px 30px rgba(47,85,228,0.35)"},"Đăng ký ngay"),`
`,n("div",{style:"position:relative;width:100%;max-width:1040px;height:400px;margin-top:36px"},`
`,n("img",{src:"assets/485258ceb3ba49d424e9849636fec4d2.jpg",alt:"Sinh viên ULIS trong khuôn viên trường",style:o(e,"ph1")}),`
`,n("img",{src:"assets/ebe0b7af392b437a9fafe0b3186ec0f4.jpg",alt:"Nhóm sinh viên ULIS cùng xem tài liệu",style:o(e,"ph2")}),`
`,n("img",{src:"assets/f2702831a8824e6e1ef37b10607918d9.jpg",alt:"Sinh viên ULIS tạo hình trái tim",style:o(e,"ph3")}),`
`),`
`,`
`),`
`),`

`,`
`,n("section",{"aria-label":"Các khoa","data-spy":"home",style:"padding:24px 0 56px;background:#F3F6FF"},`
`,n("p",{style:"margin:0 0 20px;text-align:center;font-size:16px;color:#3A4673"},"Nền tảng được tin dùng bởi sinh viên ",n("b",{style:"color:#2F55E4"},"12 khoa")," ở ULIS"),`
`,n("div",{style:"overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)"},`
`,n("div",{class:"marq",style:"display:flex;gap:16px;width:max-content"},`
`,(o(e,"faculties")||[]).map(t=>{let i=Object.create(e);return i.f=t,(a=>n(u,null,`
`,n("div",{class:"glass",style:"display:flex;align-items:center;gap:12px;padding:8px 20px 8px 8px;border-radius:999px;white-space:nowrap;font-size:14px;font-weight:600;color:#26305A"},n("img",{src:o(a,"f.img"),alt:"",style:"width:52px;height:52px;border-radius:50%;object-fit:cover"}),o(a,"f.name")),`
`))(i)}),`
`),`
`),`
`),`

`,`
`,n("section",{id:"gioi-thieu","data-spy":"gioi-thieu",style:"position:relative;padding:96px 24px;overflow:hidden"},`
`,n("div",{class:"blob",style:"width:460px;height:440px;right:-120px;top:120px;background:#A9BDFF;opacity:.45"}),`
`,n("div",{class:"blob",style:"width:400px;height:380px;left:-140px;bottom:80px;background:#CFDBFF;opacity:.7;animation-delay:-6s"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:44px"},`
`,n("div",{style:"display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start"},`
`,n("div",{style:"flex:1 1 380px;display:flex;flex-direction:column;gap:14px"},`
`,n("span",{class:"glass",style:"align-self:flex-start;font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Giới thiệu"),`
`,n("h2",{style:"margin:0;font-size:48px;line-height:1.1;font-weight:800;letter-spacing:-0.008em"},"Câu chuyện của ",n("span",{class:"hl"},"Sharebook")),`
`),`
`,n("div",{style:"flex:1 1 520px;display:flex;flex-direction:column;gap:14px;font-size:18px;line-height:1.75;color:#3A4673"},`
`,n("p",{style:"margin:0"},"Chắc hẳn bạn cũng từng như chúng mình: mùa thi nào cũng lục tung nhóm chat, nhắn tin hỏi anh chị khóa trên, rồi nhận về một tập tài liệu mà chẳng biết có chuẩn không."),`
`,n("p",{style:"margin:0"},"Từ khảo sát thực tế 100 sinh viên trong trường, chúng mình nhận ra tài liệu không hề thiếu mà nằm rải rác và rất dễ bị trôi mất. Vì vậy, ",n("b",{style:"color:#0F1A44"},"ULIS Campus Sharebook")," ra đời để giải quyết đúng bài toán đó: một thư viện số mở nơi sinh viên toàn trường có thể tìm kiếm và tích lũy tài liệu, tiếp nối tri thức qua từng thế hệ."),`
`),`
`),`
`,n("div",{class:"zoom",style:"position:relative;border-radius:32px;overflow:hidden;aspect-ratio:16/9;background:#0F1A44;box-shadow:0 30px 70px rgba(30,50,140,0.22)"},`
`,o(e,"embedOk")?n(u,null,n("iframe",{src:"https://www.youtube.com/embed/bxWzkWAm2WM?rel=0&modestbranding=1",title:"Video giới thiệu ULIS Campus Sharebook",loading:"lazy",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowfullscreen:!0,referrerpolicy:"strict-origin-when-cross-origin",style:"position:absolute;inset:0;width:100%;height:100%;border:0"})):null,`
`,o(e,"embedBlocked")?n(u,null,`
`,n("a",{href:"https://www.youtube.com/watch?v=bxWzkWAm2WM",target:"_blank",rel:"noopener","aria-label":"Xem video trên YouTube",style:"position:absolute;inset:0;color:#fff;text-decoration:none"},`
`,n("img",{src:"assets/faa571ae7e49ea7d7b0a38fd4c4f6c56.jpg",alt:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"}),`
`,n("span",{style:"position:absolute;inset:0;background:linear-gradient(135deg,rgba(15,26,68,0.6),rgba(47,85,228,0.45))"}),`
`,n("span",{style:"position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px"},`
`,n("span",{class:"floaty",style:"width:96px;height:96px;border-radius:50%;border:1px solid rgba(255,255,255,0.7);background:rgba(255,255,255,0.25);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 16px rgba(255,255,255,0.12)"},n("svg",{width:"34",height:"34",viewBox:"0 0 24 24","aria-hidden":"true"},n("path",{d:"M8 5v14l11-7z",fill:"#fff"}))),`
`,n("span",{style:"font-size:32px;font-weight:800"},"Sharebook trong 90 giây"),`
`,n("span",{style:"font-size:15px;font-weight:600;text-shadow:0 2px 12px rgba(15,26,68,0.7)"},"Bấm để xem video trên YouTube"),`
`),`
`),`
`):null,`
`),`
`,`
`,`
`,`
`),`
`),`

`,`
`,n("section",{"aria-label":"Số liệu","data-spy":"gioi-thieu",ref:o(e,"statsRef"),style:"padding:80px 24px 56px;background:#E6EDFF"},`
`,n("div",{class:"reveal",style:"max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:28px"},`
`,n("h2",{style:"margin:0;font-size:42px;font-weight:800;text-align:center"},"Những con số ",n("span",{class:"hl"},"biết nói")),`
`,n("div",{class:"stag","data-dir":"z",style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px"},`
`,(o(e,"stats")||[]).map(t=>{let i=Object.create(e);return i.s=t,(a=>n(u,null,`
`,n("div",{class:"glass lift",style:"padding:30px;border-radius:24px"},n("div",{style:"font-size:56px;font-weight:900;letter-spacing:-0.015em;font-variant-numeric:tabular-nums"},n("span",{class:"hl"},o(a,"s.n"))),n("div",{style:"color:#3A4673;font-size:15px;line-height:1.5;margin-top:6px"},o(a,"s.t"))),`
`))(i)}),`
`),`
`),`
`),`

`,`
`,n("section",{"aria-label":"Tầm nhìn và sứ mệnh","data-spy":"gioi-thieu",style:"position:relative;padding:72px 24px 96px;background:linear-gradient(180deg,#E6EDFF,#F3F6FF);overflow:hidden"},`
`,n("div",{class:"blob",style:"width:460px;height:420px;right:-120px;top:40px;background:#A9BDFF;opacity:.45"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;"},`
`,n("div",{class:"stag","data-dir":"lr",style:"display:flex;flex-direction:column;gap:18px"},`
`,(o(e,"pillars")||[]).map(t=>{let i=Object.create(e);return i.p=t,(a=>n(u,null,`
`,n("div",{class:"glass lift",style:"display:flex;flex-wrap:wrap;gap:28px;align-items:center;padding:36px 40px;border-radius:28px"},`
`,n("div",{style:"flex:0 1 300px;display:flex;align-items:center;gap:18px"},`
`,n("span",{style:"width:64px;height:64px;border-radius:20px;background:linear-gradient(135deg,#2F55E4,#6F8CFF);display:inline-flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 10px 24px rgba(47,85,228,0.30)"},n("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},n("path",{d:o(a,"p.icon")}))),`
`,n("h3",{style:"margin:0;font-size:40px;font-weight:800;letter-spacing:-0.008em"},n("span",{class:"hl"},o(a,"p.t"))),`
`),`
`,n("p",{style:"flex:1 1 420px;margin:0;font-size:22px;line-height:1.6;color:#26305A;font-weight:500"},o(a,"p.d")),`
`),`
`))(i)}),`
`),`
`),`
`),`

`,`
`,n("section",{"aria-labelledby":"tn","data-spy":"gioi-thieu",style:"position:relative;padding:96px 24px;background:linear-gradient(180deg,#F3F6FF,#E6EDFF);overflow:hidden"},`
`,n("div",{class:"blob",style:"width:560px;height:500px;left:28%;top:180px;background:#9DB2FF;opacity:.35"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:40px;perspective:1200px"},`
`,n("div",{style:"text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px"},`
`,n("span",{class:"glass",style:"font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Tính năng nổi bật"),`
`,n("h2",{id:"tn",style:"margin:0;font-size:48px;font-weight:800;letter-spacing:-0.008em"},"Có gì hay ở ",n("span",{class:"hl"},"Sharebook?")),`
`),`
`,n("div",{class:"stag","data-dir":"z",style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px"},`
`,(o(e,"features")||[]).map(t=>{let i=Object.create(e);return i.ft=t,(a=>n(u,null,`
`,n("div",{class:"glass lift zoom",style:"border-radius:28px;padding:14px 14px 26px;display:flex;flex-direction:column;gap:12px"},`
`,n("div",{style:"border-radius:20px;overflow:hidden;height:190px"},n("img",{src:o(a,"ft.img"),alt:"",style:"width:100%;height:100%;object-fit:cover"})),`
`,n("div",{style:"padding:0 12px;font-weight:800;font-size:22px"},o(a,"ft.title")),`
`,n("div",{style:"padding:0 12px;color:#3A4673;line-height:1.55;font-size:16px"},o(a,"ft.desc")),`
`),`
`))(i)}),`
`),`
`,n("div",{class:"glass",style:"border-radius:32px;padding:44px;display:flex;flex-direction:column;gap:28px"},`
`,n("div",{style:"display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px"},`
`,n("h3",{style:"margin:0;font-size:36px;font-weight:800;letter-spacing:0em"},"Cơ chế ",n("span",{class:"hl"},"kiểm duyệt tài liệu")),`
`,n("p",{style:"margin:0;max-width:460px;color:#3A4673;line-height:1.6"},"Mọi tài liệu trên Sharebook đều đi qua quy trình kiểm soát rõ ràng và gắn nhãn nhận diện để bạn yên tâm sử dụng."),`
`),`
`,n("div",{class:"stag","data-dir":"lr",style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px"},`
`,n("div",{class:"lift",style:"border-radius:24px;padding:30px;background:linear-gradient(160deg,#FFFFFF,#EEF3FF);border:1px solid #D6E0FF;display:flex;flex-direction:column;gap:16px"},`
`,n("div",{style:"display:flex;justify-content:space-between;align-items:center;gap:10px"},n("span",{style:"font-size:13px;font-weight:700;color:#2F55E4;letter-spacing:0.06em"},"LUỒNG 1"),n("span",{style:"font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;background:#DCE5FF;color:#1E3CB0"},"✓ Đã kiểm duyệt")),`
`,n("div",{style:"font-size:24px;font-weight:800"},"Tài liệu sinh viên chia sẻ"),`
`,n("div",{style:"color:#3A4673;line-height:1.6"},"Tổng hợp ghi chú, đề cương ôn tập và mindmap do chính ULIS-er biên soạn. Đội ngũ quản trị viên rà soát kỹ từng bản trước khi đăng tải."),`
`,n("div",{style:"display:flex;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:600;color:#1E3CB0;align-items:center"},n("span",{style:"padding:8px 12px;border-radius:12px;background:#fff;border:1px solid #D6E0FF"},"Bạn tải lên"),"→",n("span",{style:"padding:8px 12px;border-radius:12px;background:#fff;border:1px solid #D6E0FF"},"Quản trị viên duyệt"),"→",n("span",{style:"padding:8px 12px;border-radius:12px;background:#fff;border:1px solid #D6E0FF"},"Lên kệ, bạn nhận điểm")),`
`),`
`,n("div",{class:"lift",style:"border-radius:24px;padding:30px;background:linear-gradient(160deg,#2F55E4,#5271FF);color:#fff;display:flex;flex-direction:column;gap:16px"},`
`,n("div",{style:"display:flex;justify-content:space-between;align-items:center;gap:10px"},n("span",{style:"font-size:13px;font-weight:700;letter-spacing:0.06em;color:#DCE5FF"},"LUỒNG 2"),n("span",{style:"font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;background:#fff;color:#1E3CB0"},"★ Chính thống")),`
`,n("div",{style:"font-size:24px;font-weight:800"},"Học liệu chính thống"),`
`,n("div",{style:"color:#E6EDFF;line-height:1.6"},"Giáo trình, tài liệu tham khảo và đề thi được phép công khai do Trung tâm Học liệu ULIS cung cấp."),`
`,n("div",{style:"display:flex;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:600;align-items:center"},n("span",{style:"padding:8px 12px;border-radius:12px;background:rgba(255,255,255,0.18)"},"Trung tâm Học liệu"),"→",n("span",{style:"padding:8px 12px;border-radius:12px;background:rgba(255,255,255,0.18)"},"Gắn nhãn Chính thống"),"→",n("span",{style:"padding:8px 12px;border-radius:12px;background:rgba(255,255,255,0.18)"},"Sẵn sàng tải về")),`
`),`
`),`
`),`
`,`
`),`
`),`

`,`
`,n("section",{id:"tai-lieu","data-spy":"tai-lieu",style:"position:relative;padding:96px 24px;overflow:hidden"},`
`,n("div",{class:"blob",style:"width:480px;height:440px;left:-150px;top:60px;background:#BCCBFF;opacity:.55"}),`
`,n("div",{class:"blob",style:"width:480px;height:440px;right:-150px;bottom:40px;background:#A9BDFF;opacity:.45;animation-delay:-7s"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:28px"},`
`,n("div",{style:"display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px"},`
`,n("div",{style:"display:flex;flex-direction:column;gap:12px"},`
`,n("span",{class:"glass",style:"align-self:flex-start;font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Tài liệu"),`
`,n("h2",{style:"margin:0;font-size:48px;font-weight:800;letter-spacing:-0.008em"},"Kho ",n("span",{class:"hl"},"tài liệu")),`
`,n("p",{style:"margin:0;color:#3A4673;font-size:17px;max-width:680px;line-height:1.6"},"Chọn môn chung hoặc ngành của bạn để lọc nhanh, hay gõ thẳng mã, tên học phần vào ô tìm kiếm nhé."),`
`),`
`,`
`),`
`,n("div",{class:"glass",style:"border-radius:26px;padding:20px;display:flex;flex-direction:column;gap:16px"},`
`,n("label",{style:"display:flex;align-items:center;gap:12px;padding:4px 8px 4px 16px;border-radius:18px;background:#fff;border:1px solid #D6E0FF"},`
`,n("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"#2F55E4","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},n("path",{d:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"})),`
`,n("input",{type:"text","aria-label":"Tìm tài liệu theo mã học phần hoặc tên môn",value:o(e,"dq"),onInput:o(e,"onDq"),placeholder:"Gõ mã hoặc tên học phần, ví dụ ENG2055, Tâm lý học",style:"flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:#0F1A44;outline:none;padding:14px 0"}),`
`,o(e,"hasDq")?n(u,null,n("button",{type:"button",onClick:o(e,"clearDq"),"aria-label":"Xóa tìm kiếm",style:"flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#E6EDFF;color:#2F55E4;font-size:20px;line-height:1;cursor:pointer"},"×")):null,`
`),`
`,o(e,"noDq")?n(u,null,`
`,n("div",{style:"display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"},`
`,n("div",{role:"tablist","aria-label":"Nhóm môn",style:"display:flex;gap:6px;padding:5px;border-radius:999px;background:rgba(15,26,68,0.06);flex-wrap:wrap"},`
`,(o(e,"groups")||[]).map(t=>{let i=Object.create(e);return i.g=t,(a=>n(u,null,n("button",{type:"button",role:"tab","aria-selected":o(a,"g.on"),onClick:o(a,"g.pick"),style:o(a,"g.style")},o(a,"g.label"))))(i)}),`
`),`
`,n("label",{style:"display:flex;align-items:center;gap:8px;font-size:14px;color:#3A4673"},"Sắp xếp",n("select",{onChange:o(e,"pickSort"),value:o(e,"sort"),"aria-label":"Sắp xếp tài liệu",style:"padding:10px 12px;border-radius:12px;border:1px solid #D6E0FF;font:inherit;background:#fff;color:#0F1A44"},n("option",{value:"pop"},"Phổ biến nhất"),n("option",{value:"az"},"Tên A đến Z"),n("option",{value:"code"},"Theo mã học phần"))),`
`),`
`):null,`
`,o(e,"showMajor")?n(u,null,`
`,n("div",{class:"fade",style:"display:flex;flex-wrap:wrap;gap:12px;align-items:center"},`
`,n("label",{style:"display:flex;align-items:center;gap:8px;font-size:14px;color:#3A4673;flex-wrap:wrap"},"Ngành",n("select",{onChange:o(e,"pickMajor"),value:o(e,"major"),"aria-label":"Chọn ngành",style:"padding:10px 12px;border-radius:12px;border:1px solid #D6E0FF;font:inherit;background:#fff;color:#0F1A44;min-width:240px;max-width:100%"},(o(e,"majors")||[]).map(t=>{let i=Object.create(e);return i.m=t,(a=>n(u,null,n("option",{value:o(a,"m.k")},o(a,"m.n"))))(i)}))),`
`,n("div",{role:"group","aria-label":"Khóa",style:"display:flex;gap:6px;flex-wrap:wrap"},`
`,(o(e,"cohorts")||[]).map(t=>{let i=Object.create(e);return i.c=t,(a=>n(u,null,n("button",{type:"button",onClick:o(a,"c.pick"),"aria-pressed":o(a,"c.on"),style:o(a,"c.style")},o(a,"c.label"))))(i)}),`
`),`
`),`
`):null,`
`,n("div",{style:"display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between"},`
`,o(e,"showFlows")?n(u,null,`
`,n("div",{role:"group","aria-label":"Lọc theo nguồn tài liệu",style:"display:flex;gap:6px;flex-wrap:wrap"},`
`,(o(e,"flows")||[]).map(t=>{let i=Object.create(e);return i.f=t,(a=>n(u,null,n("button",{type:"button","aria-pressed":o(a,"f.on"),onClick:o(a,"f.pick"),style:o(a,"f.style")},o(a,"f.label"))))(i)}),`
`),`
`):null,`
`,n("span",{class:"fade",style:"font-size:14px;color:#56618A"},o(e,"resultMsg")),`
`),`
`),`
`,o(e,"onlyCatalog")?n(u,null,`
`,n("div",{class:"glass fade",style:"border-radius:20px;padding:18px 22px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.8)"},n("div",{style:"color:#26305A;line-height:1.6;max-width:720px"},"Môn này đã có trong danh mục của Sharebook nhưng tài liệu vẫn đang được thu thập. Đăng ký để chúng mình báo bạn ngay khi có nhé!"),n("a",{href:"#dang-ky",class:"shine",style:"padding:12px 22px;border-radius:999px;background:#2F55E4;color:#fff;font-weight:600"},"Đăng ký nhận thông báo")),`
`):null,`
`,o(e,"hasDocs")?n(u,null,`
`,n("div",{style:"display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px"},`
`,(o(e,"docs")||[]).map(t=>{let i=Object.create(e);return i.d=t,(a=>n(u,null,`
`,n("div",{class:"glass lift zoom fade",style:"border-radius:24px;overflow:hidden;display:flex;flex-direction:column"},`
`,n("div",{style:"position:relative;height:280px;overflow:hidden;background:#DCE5FF"},`
`,o(a,"d.real")?n(u,null,`
`,n("img",{src:o(a,"d.cover"),alt:"","aria-hidden":"true",style:"position:absolute;left:-24px;top:-24px;width:calc(100% + 48px);height:calc(100% + 48px);object-fit:cover;filter:blur(24px) saturate(1.1);opacity:.8"}),`
`,n("img",{src:o(a,"d.cover"),alt:o(a,"d.alt"),style:"position:absolute;left:18px;top:18px;width:calc(100% - 36px);height:calc(100% - 36px);object-fit:contain;filter:drop-shadow(0 14px 22px rgba(15,26,68,0.30))"}),`
`):null,`
`,o(a,"d.soon")?n(u,null,`
`,n("img",{src:o(a,"d.cover"),alt:"",style:"width:100%;height:100%;object-fit:cover;filter:saturate(.5) brightness(1.05)"}),`
`,n("span",{style:"position:absolute;inset:0;background:linear-gradient(180deg,rgba(243,246,255,0.45),rgba(15,26,68,0.38))"}),`
`,n("span",{style:"position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 24px;border-radius:999px;background:rgba(255,255,255,0.94);color:#2F55E4;font-weight:800;font-size:16px;box-shadow:0 10px 26px rgba(15,26,68,0.22)"},"Sắp có"),`
`):null,`
`,n("span",{style:"position:absolute;left:14px;top:14px;font-size:12px;font-weight:800;color:#0F1A44;background:rgba(255,255,255,0.9);padding:5px 10px;border-radius:10px"},o(a,"d.code")),`
`,o(a,"d.real")?n(u,null,n("span",{style:"position:absolute;right:14px;top:14px;font-size:12px;font-weight:600;color:#0F1A44;background:rgba(255,255,255,0.9);padding:5px 10px;border-radius:10px"},o(a,"d.type"))):null,`
`),`
`,n("div",{style:"padding:18px;display:flex;flex-direction:column;gap:10px;flex-grow:1"},`
`,o(a,"d.real")?n(u,null,n("span",{style:o(a,"d.badgeStyle")},o(a,"d.badge"))):null,`
`,n("div",{style:"font-weight:700;font-size:17px;line-height:1.35"},o(a,"d.name")),`
`,n("div",{style:"margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;color:#56618A"},n("span",{},o(a,"d.meta")),n("a",{href:o(a,"d.href"),target:o(a,"d.target"),rel:"noopener",style:"font-weight:700"},"Xem ngay")),`
`),`
`),`
`))(i)}),`
`),`
`):null,`
`,o(e,"noBrowse")?n(u,null,`
`,n("div",{class:"glass fade",style:"border-radius:24px;padding:40px 28px;text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center"},n("div",{style:"font-size:24px;font-weight:800"},n("span",{class:"hl"},"Ngành của bạn đang được bổ sung tài liệu")),n("div",{style:"color:#3A4673;line-height:1.6"},"Nếu bạn có sẵn ghi chú hay, góp vào thử thách để nhận gấp đôi điểm nha!"),n("a",{href:"#thu-thach",style:"margin-top:6px;padding:12px 22px;border-radius:999px;background:#2F55E4;color:#fff;font-weight:600"},"Góp tài liệu")),`
`):null,`
`,o(e,"noMatch")?n(u,null,`
`,n("div",{class:"glass fade",style:"border-radius:24px;padding:40px 28px;text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center"},`
`,n("div",{style:"font-size:26px;font-weight:800"},n("span",{class:"hl"},"Chưa thấy môn này trong kho")),`
`,n("div",{style:"color:#3A4673;line-height:1.65;max-width:560px"},"Bạn đừng lo nhé, chúng mình đang bổ sung thêm mỗi ngày. Để lại email, Sharebook sẽ báo bạn ngay khi có tài liệu cho môn “"+$(o(e,"dq"))+"”."),`
`,o(e,"reqOpen")?n(u,null,`
`,n("div",{style:"display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%;max-width:540px"},n("input",{type:"email",ref:o(e,"reqRef"),"aria-label":"Email nhận thông báo",placeholder:"Email của bạn",style:"flex:1 1 240px;min-width:0;padding:14px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;background:#fff"}),n("button",{type:"button",onClick:o(e,"sendReq"),class:"shine",style:"padding:14px 24px;border-radius:999px;border:0;background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;font:inherit;font-weight:600;cursor:pointer"},"Báo mình nhé")),`
`):null,`
`,o(e,"hasReqErr")?n(u,null,n("div",{role:"alert",class:"fade",style:"font-size:14px;color:#B42318"},o(e,"reqErr"))):null,`
`,o(e,"reqSent")?n(u,null,n("div",{class:"fade",style:"padding:14px 20px;border-radius:16px;background:#E6F6EC;color:#14653A;font-weight:600"},"Đã ghi nhận! Chúng mình sẽ báo cho bạn ngay khi có tài liệu nhé.")):null,`
`,n("a",{href:"#thu-thach",style:"font-weight:600"},"Có sẵn tài liệu môn này? Góp vào thử thách nhận gấp đôi điểm"),`
`),`
`):null,`
`,n("div",{style:"text-align:center"},n("span",{class:"glass",style:"display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:999px;font-weight:600;color:#3A4673"},n("span",{class:"floaty",style:"width:8px;height:8px;border-radius:50%;background:#2F55E4"}),"Nội dung đang được cập nhật thêm")),`
`),`
`),`

`,`
`,n("section",{id:"thu-thach","data-spy":"thu-thach",style:"padding:40px 24px 96px"},`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;border-radius:36px;overflow:hidden;color:#fff"},`
`,n("img",{src:"assets/f2702831a8824e6e1ef37b10607918d9.jpg",alt:"",style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover"}),`
`,n("div",{style:"position:absolute;inset:0;background:linear-gradient(120deg,rgba(15,26,68,0.92) 0%,rgba(30,60,176,0.92) 55%,rgba(47,85,228,0.85) 100%)"}),`
`,n("div",{class:"blob",style:"width:380px;height:360px;right:-60px;top:-80px;background:#8FA8FF;opacity:.45"}),`
`,n("div",{style:"position:relative;display:flex;flex-wrap:wrap;gap:44px;align-items:center;padding:60px 52px"},`
`,n("div",{style:"flex:1 1 460px;display:flex;flex-direction:column;gap:18px"},`
`,n("h2",{style:"margin:0;font-size:52px;line-height:1.08;font-weight:900;letter-spacing:-0.008em"},"Góp tài liệu,",n("br",{}),n("span",{style:"color:#AFC2FF"},"rinh quà mùa thi")),`
`,n("p",{style:"margin:0;font-size:17px;line-height:1.7;color:#E6EDFF"},"Ghi chú của bạn có thể trở thành “phao cứu sinh” cho hàng trăm ULIS-er khác. Trong thời gian diễn ra thử thách, mỗi tài liệu được duyệt sẽ nhận ",n("b",{style:"color:#fff"},"x2 điểm thưởng")," kèm nhiều phần quà hấp dẫn dành cho những người đóng góp tích cực nhất!"),`
`,n("div",{style:"display:flex;gap:10px;flex-wrap:wrap"},`
`,n("a",{href:"#dang-ky",class:"shine",style:"padding:15px 26px;border-radius:999px;background:#fff;color:#1E3CB0;font-weight:700"},"Tham gia ngay"),`
`,n("a",{href:"#faq",style:"padding:15px 26px;border-radius:999px;border:1px solid rgba(255,255,255,0.6);color:#fff;font-weight:600;background:rgba(255,255,255,0.1)"},"Xem thể lệ"),`
`),`
`,`
`),`
`,n("div",{style:"flex:1 1 400px;display:flex;flex-direction:column;gap:14px"},`
`,n("div",{style:"font-size:14px;font-weight:700;letter-spacing:0.08em;color:#C9D6FF"},"CHỈ CÒN"),`
`,n("div",{style:"display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;text-align:center;perspective:600px"},`
`,(o(e,"countdown")||[]).map(t=>{let i=Object.create(e);return i.u=t,(a=>n(u,null,`
`,n("div",{style:"display:flex;flex-direction:column;gap:8px"},`
`,n("div",{style:"position:relative;border-radius:18px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.35);backdrop-filter:blur(14px);padding:20px 0;overflow:hidden"},`
`,n("div",{class:o(a,"u.cls"),style:"font-size:46px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1"},o(a,"u.v")),`
`,n("div",{style:"position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(15,26,68,0.3)"}),`
`),`
`,n("div",{style:"font-size:13px;color:#E6EDFF"},o(a,"u.l")),`
`),`
`))(i)}),`
`),`
`,n("div",{class:"glass",style:"border-radius:22px;padding:20px;color:#0F1A44;display:flex;flex-direction:column;gap:12px;background:rgba(255,255,255,0.88)"},`
`,n("div",{style:"font-weight:800;font-size:17px"},"Tham gia chỉ với 3 bước"),`
`,n("div",{style:"display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;font-size:13px;line-height:1.45;color:#3A4673"},`
`,n("div",{},n("div",{style:"font-weight:900;font-size:22px"},n("span",{class:"hl"},"01")),"Đăng ký tài khoản Sharebook"),`
`,n("div",{},n("div",{style:"font-weight:900;font-size:22px"},n("span",{class:"hl"},"02")),"Tải lên tài liệu bạn có"),`
`,n("div",{},n("div",{style:"font-weight:900;font-size:22px"},n("span",{class:"hl"},"03")),"Nhận x2 điểm khi tài liệu được duyệt"),`
`),`
`),`
`),`
`),`
`),`
`),`

`,`
`,n("section",{id:"dien-dan","data-spy":"dien-dan",style:"position:relative;padding:96px 24px;background:linear-gradient(180deg,#F3F6FF,#E6EDFF);overflow:hidden"},`
`,n("div",{class:"blob",style:"width:540px;height:500px;left:-160px;top:120px;background:#A9BDFF;opacity:.5"}),`
`,n("div",{class:"blob",style:"width:440px;height:420px;right:-120px;top:380px;background:#CFDBFF;opacity:.8;animation-delay:-8s"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:36px"},`
`,n("div",{style:"text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px"},`
`,n("span",{class:"glass",style:"font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Diễn đàn"),`
`,n("h2",{style:"margin:0;font-size:48px;font-weight:800;letter-spacing:-0.008em"},"ULIS-er nói gì về ",n("span",{class:"hl"},"Sharebook?")),`
`,n("div",{style:"display:flex;gap:8px;flex-wrap:wrap;justify-content:center"}),`
`),`
`,n("div",{style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:26px"},`
`,(o(e,"reviewPage")||[]).map(t=>{let i=Object.create(e);return i.r=t,(a=>n(u,null,`
`,n("figure",{class:"glass lift zoom fade",style:"margin:0;border-radius:30px;padding:14px 14px 30px;display:flex;flex-direction:column;gap:18px"},`
`,n("div",{style:"position:relative;border-radius:22px;overflow:hidden;aspect-ratio:4/5;background:"+$(o(a,"r.av"))+";display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:800;color:#fff"},`
`,o(a,"r.hasImg")?n(u,null,n("img",{src:o(a,"r.img"),alt:o(a,"r.name"),style:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:"+$(o(a,"r.pos"))})):null,`
`,o(a,"r.noImg")?n(u,null,o(a,"r.ini")):null,`
`,n("span",{style:"position:absolute;left:14px;bottom:14px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,0.92);color:#2F55E4;font-size:17px;letter-spacing:2px;box-shadow:0 8px 20px rgba(15,26,68,0.18)","aria-label":o(a,"r.starLabel")},o(a,"r.stars")),`
`),`
`,n("div",{style:"padding:0 16px;display:flex;flex-direction:column;gap:3px"},n("span",{style:"font-weight:800;font-size:20px"},o(a,"r.name")),n("span",{style:"font-size:14px;color:#56618A"},o(a,"r.info"))),`
`,n("blockquote",{style:"margin:0;padding:0 16px;font-size:16px;line-height:1.65;color:#26305A"},'"'+$(o(a,"r.q"))+'"'),`
`),`
`))(i)}),`
`),`
`,n("nav",{"aria-label":"Trang đánh giá",style:"display:flex;justify-content:center;align-items:center;gap:8px"},`
`,n("button",{type:"button",onClick:o(e,"prevPage"),"aria-label":"Trang trước",style:"width:48px;height:48px;border-radius:50%;border:1px solid #D6E0FF;background:#fff;font:inherit;font-size:18px;cursor:pointer;color:#0F1A44"},"←"),`
`,(o(e,"pages")||[]).map(t=>{let i=Object.create(e);return i.pg=t,(a=>n(u,null,`
`,n("button",{type:"button",onClick:o(a,"pg.pick"),"aria-current":o(a,"pg.cur"),style:o(a,"pg.style")},o(a,"pg.n")),`
`))(i)}),`
`,n("button",{type:"button",onClick:o(e,"nextPage"),"aria-label":"Trang sau",style:"width:48px;height:48px;border-radius:50%;border:1px solid #D6E0FF;background:#fff;font:inherit;font-size:18px;cursor:pointer;color:#0F1A44"},"→"),`
`),`
`,n("div",{class:"glass",style:"display:flex;flex-wrap:wrap;gap:28px;border-radius:30px;padding:36px"},`
`,n("div",{style:"flex:1 1 300px;display:flex;flex-direction:column;gap:12px"},`
`,n("h3",{style:"margin:0;font-size:30px;font-weight:800"},"Bạn thấy ",n("span",{class:"hl"},"Sharebook")," thế nào?"),`
`,n("p",{style:"margin:0;color:#3A4673;line-height:1.6"},"Chấm sao và chia sẻ vài dòng cảm nhận cùng chúng mình nhé. Mọi lời khen hay góp ý của bạn đều giúp Sharebook hoàn thiện hơn mỗi ngày."),`
`),`
`,o(e,"reviewOpen")?n(u,null,`
`,n("form",{ref:o(e,"fbRef"),style:"position:relative;flex:2 1 460px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px"},`
`,n("input",{type:"text",name:"website",tabindex:"-1",autocomplete:"off","aria-hidden":"true",style:"position:absolute;left:-9999px;width:1px;height:1px;opacity:0"}),`
`,n("div",{style:"grid-column:1/-1;display:flex;align-items:center;gap:14px;flex-wrap:wrap"},`
`,n("div",{role:"radiogroup","aria-label":"Chấm điểm",style:"display:flex;gap:4px",onMouseLeave:o(e,"starLeave")},`
`,(o(e,"starPick")||[]).map(t=>{let i=Object.create(e);return i.st=t,(a=>n(u,null,`
`,n("button",{type:"button",role:"radio","aria-checked":o(a,"st.checked"),"aria-label":o(a,"st.label"),onClick:o(a,"st.pick"),onMouseEnter:o(a,"st.hover"),style:o(a,"st.style")},"★"),`
`))(i)}),`
`),`
`,n("span",{class:"fade",style:"font-weight:700;color:#2F55E4"},o(e,"starText")),`
`),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Tên của bạn",n("input",{type:"text",name:"ten",placeholder:"Ví dụ: Minh Anh",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;font-weight:400;background:rgba(255,255,255,0.9)"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Khoa và khóa",n("input",{type:"text",name:"khoaKhoa",placeholder:"NN&VH Anh, QH2025",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;font-weight:400;background:rgba(255,255,255,0.9)"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;grid-column:1/-1"},"Cảm nhận của bạn",n("textarea",{name:"camNhan",rows:"3",placeholder:"Sharebook đã giúp bạn ôn thi thế nào?",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;font-weight:400;background:rgba(255,255,255,0.9)"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;grid-column:1/-1"},"Bạn thấy chúng mình có thể cải thiện điều gì nhỉ?",n("textarea",{name:"gopY",rows:"2",placeholder:"Một ý tưởng, một tính năng bạn muốn có, hay điều gì chưa ổn (không bắt buộc)",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;font-weight:400;background:rgba(255,255,255,0.9)"})),`
`,n("div",{role:"alert",style:o(e,"fbErrStyle")},o(e,"fbErr")),`
`,n("div",{style:"display:flex;justify-content:flex-end;align-items:center;grid-column:1/-1;flex-wrap:wrap;gap:10px"},n("button",{type:"button",onClick:o(e,"sendReview"),class:"shine",style:"padding:13px 24px;border-radius:999px;border:0;background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;font:inherit;font-weight:600;cursor:pointer"},"Gửi đánh giá")),`
`),`
`):null,`
`,o(e,"reviewSent")?n(u,null,`
`,n("div",{class:"fade",style:"flex:2 1 460px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px"},n("div",{style:"font-size:44px;color:#2F55E4"},o(e,"sentStars")),n("div",{style:"font-size:22px;font-weight:800"},"Cảm ơn bạn nhiều nha!"),n("div",{style:"color:#3A4673"},"Đánh giá và góp ý của bạn đã tới tay nhóm. Đánh giá sẽ hiển thị ở đây sau khi được duyệt."),n("button",{type:"button",onClick:o(e,"resetReview"),style:"margin-top:6px;padding:10px 18px;border-radius:999px;border:1px solid #D6E0FF;background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#0F1A44"},"Viết thêm đánh giá")),`
`):null,`
`),`
`,n("div",{style:"display:flex;flex-direction:column;gap:20px;margin-top:12px"},`
`,n("div",{style:"display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px"},`
`,n("h3",{style:"margin:0;font-size:30px;font-weight:800;letter-spacing:0em"},"Bài viết hay cho ",n("span",{class:"hl"},"mùa thi")),`
`,`
`),`
`,n("div",{class:"stag","data-dir":"",style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px"},`
`,(o(e,"articles")||[]).map(t=>{let i=Object.create(e);return i.a=t,(a=>n(u,null,`
`,n("button",{type:"button",onClick:o(a,"a.open"),class:"glass lift zoom",style:"border-radius:26px;overflow:hidden;display:flex;flex-direction:column;color:#0F1A44;padding:0;font:inherit;text-align:left;cursor:pointer;border:1px solid rgba(255,255,255,0.85)"},`
`,n("div",{style:"position:relative;aspect-ratio:16/10;overflow:hidden;width:100%"},n("img",{src:o(a,"a.img"),alt:"",style:"width:100%;height:100%;object-fit:cover"})),`
`,n("div",{style:"padding:22px 24px 26px;display:flex;flex-direction:column;gap:12px;width:100%"},`
`,n("span",{style:"align-self:flex-start;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#DCE5FF;color:#1E3CB0"},o(a,"a.tag")),`
`,n("div",{style:"font-weight:800;font-size:20px;line-height:1.35;letter-spacing:0em"},o(a,"a.t")),`
`,n("div",{style:"font-size:14.5px;line-height:1.6;color:#3A4673;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden"},o(a,"a.ex")),`
`,n("div",{style:"display:flex;justify-content:space-between;font-size:13px;color:#56618A;margin-top:4px"},n("span",{},o(a,"a.min")),n("span",{style:"font-weight:700;color:#2F55E4"},"Đọc tiếp")),`
`),`
`),`
`))(i)}),`
`),`
`,n("div",{style:"display:flex;flex-direction:column;align-items:center;gap:10px"},`
`,n("span",{style:"font-size:13px;color:#56618A"},o(e,"artCount")),`
`,n("button",{type:"button",onClick:o(e,"toggleArt"),"aria-expanded":o(e,"artExpanded"),class:"shine",style:"padding:13px 28px;border-radius:999px;border:1px solid #D6E0FF;background:#fff;font:inherit;font-weight:700;cursor:pointer;color:#1E3CB0"},o(e,"artMoreLabel")),`
`),`
`),`
`),`
`),`

`,`
`,n("section",{"aria-labelledby":"team","data-spy":"dien-dan",style:"position:relative;padding:96px 24px;overflow:hidden"},`
`,n("div",{class:"blob",style:"width:560px;height:480px;right:8%;top:100px;background:#BCCBFF;opacity:.5"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:36px"},`
`,n("div",{style:"text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px"},`
`,n("span",{class:"glass",style:"font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Đội ngũ"),`
`,n("h2",{id:"team",style:"margin:0;font-size:48px;font-weight:800;letter-spacing:-0.008em"},"Gặp gỡ ",n("span",{class:"hl"},"team Sharebook")),`
`),`
`,n("div",{class:"stag","data-dir":"",style:"display:flex;flex-wrap:wrap;justify-content:center;gap:22px"},`
`,(o(e,"team")||[]).map(t=>{let i=Object.create(e);return i.m=t,(a=>n(u,null,`
`,n("div",{class:"glass lift zoom",style:"flex:0 1 270px;border-radius:28px;padding:14px 14px 22px;display:flex;flex-direction:column;gap:14px;text-align:center"},`
`,n("div",{style:"height:330px;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,#DCE5FF,#F3F6FF)"},`
`,o(a,"m.hasImg")?n(u,null,n("img",{src:o(a,"m.img"),alt:o(a,"m.n"),style:"width:100%;height:100%;object-fit:cover;object-position:"+$(o(a,"m.pos"))})):null,`
`,o(a,"m.noImg")?n(u,null,n("div",{style:"height:100%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:#3A4673"},"Ảnh cập nhật sau")):null,`
`),`
`,n("div",{style:"font-weight:800;font-size:20px"},o(a,"m.n")),`
`,n("div",{style:"font-size:15px;font-weight:600;margin-top:-6px"},n("span",{class:"hl"},o(a,"m.r"))),`
`),`
`))(i)}),`
`),`
`),`
`),`

`,`
`,n("section",{id:"dang-ky","data-spy":"dang-ky",style:"position:relative;padding:96px 24px;background:linear-gradient(180deg,#E6EDFF,#F3F6FF);overflow:hidden"},`
`,n("div",{class:"blob",style:"width:560px;height:520px;left:-120px;top:80px;background:#8FA8FF;opacity:.45"}),`
`,n("div",{class:"blob",style:"width:400px;height:380px;left:34%;top:360px;background:#FFFFFF;opacity:.9;animation-delay:-6s"}),`
`,n("div",{class:"reveal",style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;gap:44px;align-items:center"},`
`,n("div",{style:"flex:1 1 380px;display:flex;flex-direction:column;gap:16px"},`
`,n("span",{class:"glass",style:"align-self:flex-start;font-size:13px;font-weight:600;color:#2F55E4;padding:6px 14px;border-radius:999px"},"Đăng ký"),`
`,n("h2",{style:"margin:0;font-size:48px;font-weight:800;line-height:1.1;letter-spacing:-0.008em"},"Tham gia cùng ",n("span",{class:"hl"},"chúng mình")," nhé!"),`
`,n("p",{style:"margin:0;color:#3A4673;line-height:1.7;font-size:17px"},"Đăng ký tại đây để bắt đầu tra cứu học liệu, chia sẻ ghi chú và tham gia thử thách rinh quà mùa thi."),`
`,`
`),`
`,n("div",{class:"glass",style:"position:relative;flex:1 1 480px;border-radius:30px;padding:32px;background:rgba(255,255,255,0.72);overflow:hidden;min-height:560px"},`
`,o(e,"formOpen")?n(u,null,`
`,n("form",{ref:o(e,"regRef"),style:"position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px"},`
`,n("input",{type:"text",name:"website",tabindex:"-1",autocomplete:"off","aria-hidden":"true",style:"position:absolute;left:-9999px;width:1px;height:1px;opacity:0"}),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Họ và tên *",n("input",{type:"text",name:"hoTen",autocomplete:"name",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Mã sinh viên",n("input",{type:"text",name:"mssv",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;grid-column:1/-1"},"Email *",n("input",{type:"email",name:"email",autocomplete:"email",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit"})),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Khóa",n("select",{name:"khoa",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;background:#fff"},n("option",{},"QH2026"),n("option",{},"QH2025"),n("option",{},"QH2024"),n("option",{},"QH2023"),n("option",{},"Khóa khác"))),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600"},"Bạn muốn tham gia",n("select",{name:"thamGia",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;background:#fff"},n("option",{},"Tìm tài liệu ôn thi"),n("option",{},"Thử thách góp tài liệu, rinh quà mùa thi"))),`
`,n("label",{style:"display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;grid-column:1/-1"},"Ngành học",n("select",{name:"nganh",style:"padding:13px;border-radius:14px;border:1px solid #D6E0FF;font:inherit;background:#fff"},(o(e,"majors")||[]).map(t=>{let i=Object.create(e);return i.m=t,(a=>n(u,null,n("option",{},o(a,"m.n"))))(i)}))),`
`,n("label",{style:"display:flex;gap:10px;align-items:center;font-size:13px;grid-column:1/-1"},n("input",{type:"checkbox",name:"nhanEmail",style:"width:18px;height:18px"}),"Mình muốn nhận email khi có tài liệu mới"),`
`,n("div",{role:"alert",style:o(e,"regErrStyle")},o(e,"regErr")),`
`,n("button",{type:"button",onClick:o(e,"submitForm"),class:"shine",style:"grid-column:1/-1;padding:16px;border-radius:999px;border:0;background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;font:inherit;font-weight:700;font-size:17px;cursor:pointer;box-shadow:0 14px 30px rgba(47,85,228,0.30)"},"Đăng ký ngay"),`
`),`
`):null,`
`,o(e,"submitted")?n(u,null,`
`,n("div",{style:"position:absolute;inset:0;pointer-events:none"},(o(e,"confetti")||[]).map(t=>{let i=Object.create(e);return i.c=t,(a=>n(u,null,n("span",{class:"conf",style:o(a,"c.s")})))(i)})),`
`,n("div",{class:"fade",style:"position:relative;min-height:490px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center"},`
`,n("img",{class:"floaty",src:"assets/d840a3550c89d07c8c34947c3cbb168d.png",alt:"",style:"width:110px;height:114px;object-fit:contain"}),`
`,n("div",{style:"font-size:30px;font-weight:900"},n("span",{class:"hl"},"Yay, chào mừng bạn!")),`
`,n("div",{style:"color:#3A4673;line-height:1.6;max-width:360px"},"Chúng mình đã ghi nhận đăng ký của bạn rồi đó. Hẹn gặp bạn trong thư viện nhé!"),`
`,n("button",{type:"button",onClick:o(e,"resetForm"),style:"margin-top:6px;padding:12px 20px;border-radius:999px;border:1px solid #D6E0FF;background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#0F1A44"},"Đăng ký cho bạn khác"),`
`),`
`):null,`
`),`
`),`
`,n("div",{id:"faq",class:"reveal",style:"position:relative;max-width:880px;margin:88px auto 0;display:flex;flex-direction:column;gap:12px"},`
`,n("h3",{style:"margin:0 0 10px;font-size:38px;font-weight:800;text-align:center"},n("span",{class:"hl"},"FAQs")),`
`,(o(e,"faqs")||[]).map(t=>{let i=Object.create(e);return i.q=t,(a=>n(u,null,`
`,n("div",{class:"glass",style:"border-radius:20px"},`
`,n("button",{type:"button",onClick:o(a,"q.toggle"),"aria-expanded":o(a,"q.open"),style:"width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px 24px;border:0;background:transparent;font:inherit;font-weight:700;font-size:16px;text-align:left;cursor:pointer;color:#0F1A44"},n("span",{},o(a,"q.q")),n("span",{style:o(a,"q.iconStyle")},"+")),`
`,o(a,"q.open")?n(u,null,n("div",{class:"fade",style:"padding:0 24px 20px;color:#3A4673;line-height:1.7"},o(a,"q.a"))):null,`
`),`
`))(i)}),`
`),`
`),`

`,`
`,n("footer",{id:"lien-he","data-foot":"lien-he",style:"position:relative;padding:80px 24px 36px;background:linear-gradient(160deg,#0F1A44,#1E3CB0);color:#C9D6FF;overflow:hidden"},`
`,n("div",{class:"blob",style:"width:500px;height:440px;right:-120px;top:-160px;background:#5271FF;opacity:.5"}),`
`,n("div",{style:"position:relative;max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:44px"},`
`,n("div",{style:"display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between"},`
`,n("div",{style:"flex:1 1 300px;display:flex;flex-direction:column;gap:14px"},`
`,n("div",{style:"display:flex;align-items:center;gap:12px"},n("span",{style:"width:56px;height:56px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center"},n("img",{src:"assets/d840a3550c89d07c8c34947c3cbb168d.png",alt:"",style:"width:50px;height:50px;object-fit:contain"})),n("span",{style:"font-weight:800;font-size:19px;color:#fff"},"ULIS Campus Sharebook")),`
`,n("p",{style:"margin:0;font-size:24px;font-weight:700;color:#AFC2FF"},"Chia sẻ tri thức, tiếp sức mùa thi"),`
`,n("p",{style:"margin:0;font-size:15px;line-height:1.6"},"Có gì thắc mắc, cứ nhắn cho chúng mình nha. Tụi mình luôn ở đây!"),`
`,`
`),`
`,n("div",{style:"flex:1 1 320px;display:flex;flex-direction:column;gap:14px;font-size:15px"},`
`,n("div",{style:"font-weight:700;color:#fff;font-size:17px"},"Liên hệ với chúng mình"),`
`,n("div",{},"Điện thoại: 0338 042 700 (Nguyễn Nguyên Hà, Trưởng nhóm)"),`
`,n("div",{},"Email: nguyenha2801.nnh@gmail.com"),`
`,n("div",{},"Fanpage: ULIS Campus Sharebook"),`
`,n("div",{},"Địa chỉ: Trường Đại học Ngoại ngữ, ĐHQGHN, số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội"),`
`),`
`,n("div",{style:"flex:1 1 340px;display:flex;flex-direction:column;gap:10px"},`
`,n("div",{style:"position:relative;height:240px;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,0.3);box-shadow:0 16px 40px rgba(0,0,0,0.25);background:#DCE5FF"},`
`,o(e,"embedOk")?n(u,null,n("iframe",{src:"https://www.google.com/maps?q=21.0392424,105.7818141&z=16&hl=vi&output=embed",title:"Bản đồ Trường Đại học Ngoại ngữ, ĐHQGHN",loading:"lazy",referrerpolicy:"no-referrer-when-downgrade",allowfullscreen:!0,style:"width:100%;height:100%;border:0"})):null,`
`,o(e,"embedBlocked")?n(u,null,`
`,n("a",{href:"https://maps.app.goo.gl/UV1kSVXYRGcJVp6Q6",target:"_blank",rel:"noopener","aria-label":"Mở Google Maps",style:"position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:16px;color:#0F1A44;text-decoration:none;background:linear-gradient(135deg,#E6EDFF,#CFDBFF)"},`
`,n("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"#2F55E4","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},n("path",{d:"M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"}),n("circle",{cx:"12",cy:"10",r:"2.5"})),`
`,n("b",{style:"font-size:15px"},"Trường Đại học Ngoại ngữ, ĐHQGHN"),`
`,n("span",{style:"font-size:12px;color:#3A4673;line-height:1.5"},"Google Maps nhúng trực tiếp ở đây khi lên web.",n("br",{}),"Bấm để mở bản đồ ngay bây giờ."),`
`),`
`):null,`
`),`
`,n("a",{href:"https://maps.app.goo.gl/UV1kSVXYRGcJVp6Q6",target:"_blank",rel:"noopener",style:"font-size:13px;font-weight:600;color:#C9D6FF"},"Mở trên Google Maps để chỉ đường"),`
`),`
`),`
`,n("div",{style:"border-top:1px solid rgba(255,255,255,0.15);padding-top:22px;font-size:13px"},"© 2026 ULIS Campus Sharebook"),`
`),`
`),`


`,`
`,o(e,"artOpen")?n(u,null,`
`,n("div",{role:"dialog","aria-modal":"true","aria-label":o(e,"artTitle"),onClick:o(e,"closeArt"),style:"position:fixed;inset:0;z-index:50;background:rgba(15,26,68,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:24px"},`
`,n("div",{class:"glass pop",onClick:o(e,"stopClick"),style:"position:relative;width:100%;max-width:760px;max-height:88vh;overflow:auto;border-radius:30px;background:rgba(255,255,255,0.94)"},`
`,n("button",{type:"button",onClick:o(e,"closeArt"),"aria-label":"Đóng bài viết",style:"position:absolute;right:16px;top:16px;z-index:2;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,0.8);background:rgba(15,26,68,0.55);color:#fff;font-size:22px;cursor:pointer;line-height:1"},"×"),`
`,n("div",{style:"height:260px;overflow:hidden;border-radius:30px 30px 0 0"},n("img",{src:o(e,"artImg"),alt:"",style:"width:100%;height:100%;object-fit:cover"})),`
`,n("div",{style:"padding:30px 38px 40px;display:flex;flex-direction:column;gap:16px"},`
`,n("div",{style:"display:flex;gap:10px;align-items:center;flex-wrap:wrap"},n("span",{style:"font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;background:#DCE5FF;color:#1E3CB0"},o(e,"artTag")),n("span",{style:"font-size:13px;color:#56618A"},o(e,"artMin"))),`
`,n("h3",{style:"margin:0;font-size:30px;line-height:1.25;font-weight:800;letter-spacing:0em"},o(e,"artTitle")),`
`,(o(e,"artParas")||[]).map(t=>{let i=Object.create(e);return i.pr=t,(a=>n(u,null,n("p",{style:"margin:0;font-size:16px;line-height:1.8;color:#26305A"},o(a,"pr.t"))))(i)}),`
`,n("div",{style:"border-radius:22px;padding:20px 22px;background:linear-gradient(160deg,#EEF3FF,#DCE5FF);border:1px solid #C9D6FF;display:flex;flex-direction:column;gap:8px"},`
`,n("div",{style:"font-weight:800;color:#1E3CB0"},"Mẹo nhanh"),`
`,(o(e,"artTips")||[]).map(t=>{let i=Object.create(e);return i.tp=t,(a=>n(u,null,n("div",{style:"display:flex;gap:10px;font-size:15px;line-height:1.6;color:#26305A"},n("span",{style:"color:#2F55E4;font-weight:800"},"✓"),o(a,"tp.t"))))(i)}),`
`),`
`,n("div",{style:"display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"},n("a",{href:"#tai-lieu",onClick:o(e,"closeArt"),class:"shine",style:"padding:13px 24px;border-radius:999px;background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;font-weight:700"},"Tìm tài liệu ngay"),n("button",{type:"button",onClick:o(e,"closeArt"),style:"padding:13px 24px;border-radius:999px;border:1px solid #D6E0FF;background:#fff;font:inherit;font-weight:600;cursor:pointer;color:#0F1A44"},"Đóng")),`
`),`
`),`
`),`
`):null,`

`,`
`,n("div",{style:"position:fixed;right:24px;bottom:24px;z-index:30;display:flex;flex-direction:column;align-items:flex-end;gap:12px"},`
`,o(e,"chatOpen")?n(u,null,`
`,n("div",{class:"glass fade",style:"width:340px;border-radius:24px;overflow:hidden;background:rgba(255,255,255,0.88)"},`
`,n("div",{style:"background:linear-gradient(135deg,#2F55E4,#5271FF);color:#fff;padding:16px;display:flex;gap:10px;align-items:center"},n("img",{src:"assets/d840a3550c89d07c8c34947c3cbb168d.png",alt:"",style:"width:36px;height:36px;background:#fff;border-radius:50%;object-fit:contain"}),n("div",{},n("div",{style:"font-weight:700"},"Sharebook đây!"),n("div",{style:"font-size:12px;opacity:0.9"},"Thường trả lời trong vài phút"))),`
`,n("div",{ref:o(e,"chatBodyRef"),style:"padding:16px;display:flex;flex-direction:column;gap:10px;font-size:14px;max-height:340px;overflow:auto"},`
`,(o(e,"msgs")||[]).map(t=>{let i=Object.create(e);return i.mg=t,(a=>n(u,null,n("div",{class:"fade",style:o(a,"mg.style")},o(a,"mg.t"))))(i)}),`
`,o(e,"typing")?n(u,null,n("div",{class:"fade","aria-label":"Sharebook đang soạn tin",style:"align-self:flex-start;background:#E6EDFF;border-radius:14px 14px 14px 4px;padding:12px 16px;display:flex;gap:5px"},n("span",{style:"width:7px;height:7px;border-radius:50%;background:#2F55E4;animation:dots 1.2s infinite"}),n("span",{style:"width:7px;height:7px;border-radius:50%;background:#2F55E4;animation:dots 1.2s .2s infinite"}),n("span",{style:"width:7px;height:7px;border-radius:50%;background:#2F55E4;animation:dots 1.2s .4s infinite"}))):null,`
`,n("div",{style:"display:flex;gap:6px;flex-wrap:wrap"},`
`,(o(e,"quick")||[]).map(t=>{let i=Object.create(e);return i.qk=t,(a=>n(u,null,n("button",{type:"button",onClick:o(a,"qk.ask"),style:"padding:8px 12px;border:1px solid #D6E0FF;border-radius:999px;font:inherit;font-size:12px;background:#fff;cursor:pointer;color:#0F1A44"},o(a,"qk.l"))))(i)}),`
`),`
`,n("div",{style:"display:flex;gap:8px;align-items:center"},n("input",{type:"text","aria-label":"Tin nhắn",value:o(e,"chatText"),onInput:o(e,"onChatText"),onKeyDown:o(e,"onChatKey"),placeholder:"Nhắn gì đó cho chúng mình nè...",style:"flex:1;min-width:0;padding:12px;border-radius:14px;border:1px solid #D6E0FF;font:inherit"}),n("button",{type:"button",onClick:o(e,"sendChat"),"aria-label":"Gửi tin nhắn",style:"flex:none;width:44px;height:44px;border-radius:50%;border:0;background:linear-gradient(135deg,#2F55E4,#5271FF);display:flex;align-items:center;justify-content:center;cursor:pointer"},n("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"#fff","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},n("path",{d:"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"})))),`
`),`
`),`
`):null,`
`,n("button",{type:"button",onClick:o(e,"toggleChat"),"aria-label":"Mở khung chat với Sharebook",class:"floaty",style:"width:62px;height:62px;border-radius:50%;border:0;background:linear-gradient(135deg,#2F55E4,#5271FF);box-shadow:0 12px 30px rgba(47,85,228,0.45);display:flex;align-items:center;justify-content:center;cursor:pointer"},n("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"#fff","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},n("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}))),`
`),`

`),`
`),kn=class extends Q{render(){return dt(this.renderVals())}},_n=class extends kn{constructor(t){super(t),this.state={dq:"",flow:"all",group:"chung",major:"spa",cohort:"QH2025",sort:"pop",reqSent:!1,reqErr:"",regErr:"",fbErr:"",faq:0,chatOpen:!1,page:0,now:Date.now(),mx:0,my:0,rating:0,hover:0,reviewSent:!1,submitted:!1,statP:0,active:"",art:-1,moreArt:!1,chatText:"",typing:!1,embedBlocked:!1,msgs:[{me:!1,t:"Hi bạn, mình là Sharebook đây! Bạn cần tìm tài liệu môn nào nè?"}]},this.statsRef=i=>{this.statsEl=i},this.rootRef=i=>{this.rootEl=i},this.chatBodyRef=i=>{this.chatEl=i},this.regRef=i=>{this.regEl=i},this.fbRef=i=>{this.fbEl=i},this.reqRef=i=>{this.reqEl=i},this.SHEET_URL="https://script.google.com/macros/s/AKfycbz3dl9BZoslMRn4_NqNI6iPtbfTB5GbbqNiFhqnIhHRW6g1xCej7pm0qW6HsZvrhFXMdQ/exec"}postSheet(t,i){try{let a=new URLSearchParams(Object.assign({form:t,website:""},i));fetch(this.SHEET_URL,{method:"POST",mode:"no-cors",body:a}).catch(()=>{})}catch{}}componentDidMount(){this.timer=setInterval(()=>this.setState({now:Date.now()}),1e3);let t=()=>{let i=performance.now(),a=c=>{let l=Math.min(1,(c-i)/1600);this.setState({statP:1-Math.pow(1-l,3)}),l<1&&(this.raf=requestAnimationFrame(a))};this.raf=requestAnimationFrame(a)};this.statsEl&&"IntersectionObserver"in window?(this.io=new IntersectionObserver(i=>{i.some(a=>a.isIntersecting)&&(this.io.disconnect(),t())},{threshold:.3}),this.io.observe(this.statsEl)):this.setState({statP:1}),this.onCsp=i=>{/frame-src|child-src/.test(i.violatedDirective||"")&&this.setState({embedBlocked:!0})},document.addEventListener("securitypolicyviolation",this.onCsp),setTimeout(()=>this.setupMotion(),60)}componentWillUnmount(){clearInterval(this.timer),this.io&&this.io.disconnect(),this.spy&&this.spy.disconnect(),this.foot&&this.foot.disconnect(),this.rvIo&&this.rvIo.disconnect(),clearTimeout(this.replyT),document.removeEventListener("securitypolicyviolation",this.onCsp),cancelAnimationFrame(this.raf)}setupMotion(){let t=this.rootEl;if(!t||!("IntersectionObserver"in window))return;this.bandActive="",this.footVis=!1;let i=(window.innerHeight||0)>2400,a=()=>{let h=this.footVis?"lien-he":this.bandActive;h!==this.state.active&&this.setState({active:h})};this.spy=new IntersectionObserver(h=>{h.forEach(d=>{if(d.isIntersecting){let m=d.target.getAttribute("data-spy");this.bandActive=m==="home"?"":m}}),a()},{rootMargin:"-38% 0px -57% 0px",threshold:0}),i||t.querySelectorAll("[data-spy]").forEach(h=>this.spy.observe(h));let c=t.querySelector("[data-foot]");c&&!i&&(this.foot=new IntersectionObserver(h=>{this.footVis=h.some(d=>d.isIntersecting&&d.intersectionRatio>=.3),a()},{threshold:[0,.3,.6]}),this.foot.observe(c));let l=(h,d)=>(Array.from(h.children).forEach(m=>{/^SC-/i.test(m.tagName)?l(m,d):d.push(m)}),d),p=[];t.querySelectorAll(".reveal").forEach(h=>{l(h,[]).forEach(d=>{if(d.classList.contains("stag")){let m=d.getAttribute("data-dir")||"";l(d,[]).forEach((g,k)=>p.push([g,k%6*90,m==="lr"?k%2?"fr":"fl":m==="z"?"fz":""]))}else p.push([d,0,""])})}),this.rvIo=new IntersectionObserver(h=>{h.forEach(d=>{d.isIntersecting&&(d.target.classList.remove("rv-pre"),this.rvIo.unobserve(d.target))})},{threshold:.12,rootMargin:"0px 0px -6% 0px"}),p.forEach(([h,d,m])=>{h.classList.add("rv","rv-pre"),m&&h.classList.add(m),h.style.transitionDelay=d+"ms",this.rvIo.observe(h)}),setTimeout(()=>p.forEach(([h])=>{h.classList.contains("rv-pre")||(h.style.transitionDelay="")}),6e3)}renderVals(){let t=this.state,i="assets/",a=[["Khoa NN&VH Anh","3abd8e0205f7863dfbfdea5dae4007fb.jpg"],["Khoa NN&VH Trung Quốc","fef3cb5020fd56e0c0c66466de3a3241.jpg"],["Khoa NN&VH Nhật Bản","20ae4311fd767877b223cc7dfd30935e.jpg"],["Khoa NN&VH Hàn Quốc","3696e6eb627b5c7e5751edec45fcc1f2.jpg"],["Khoa NN&VH Pháp","25ee943a4b6cfbf1aa66797958e793e3.jpg"],["Khoa NN&VH Đức","eb8f20cc19edc213599ab151990496ed.jpg"],["Khoa NN&VH Nga","97b2066ca46a20d823a097d3fae2e4bf.jpg"],["Khoa NN&VH Ả Rập","8dcdce5e0583d87aa43bb10839f530ca.jpg"],["Khoa NN&VH Việt Nam và Đông Nam Á","b605cc8170ab424d5c4e2b1229d2d18c.jpg"],["Khoa Giáo dục Quốc tế","ea93270d1c26b924bc92e082362d3eba.jpg"],["Khoa Tâm lý và Giáo dục khai phóng","994573a1642bbcfaa811dc2e961a4acd.jpg"],["Khoa Truyền thông quốc tế","43200f199d4cd714215710dceb1930d4.jpg"]].map(([r,f])=>({name:r,img:i+f})),c={philo:"a316d312e63b8addd9cfa2acc919c11a.svg",econ:"1474e0dc8d5f9bafbb790b077f81860c.svg",pol:"44711af239447f69968407251e21affb.svg",ling:"5885305f3a355ead4fa7460ea6ca9221.svg",trans:"1410ab0f6d0e50471d287bd321688a7f.svg",teach:"b46ca1a5feaa9238b2e1c438b8a084a8.svg",tech:"e095ba7a3abe92067cafb9e4361c9df7.svg",psych:"03ebea806fe4bd8076eae0cdb4ae8228.svg",media:"6a943a97c0b7cb81df9edd487f62e394.svg",idea:"62191d437957eab044fffde72e3e3595.svg",cult:"88e4be8895698fefef8fa5ff83e7b132.svg",res:"7bdeb103a1deeb5f4f718936978997d1.svg",biz:"2b1517bec49a006e67eb723dc2e9825a.svg"},l=[["spa","Sư phạm Tiếng Anh"],["spt","Sư phạm Tiếng Trung Quốc"],["sph","Sư phạm Tiếng Hàn Quốc"],["spn","Sư phạm Tiếng Nhật"],["spd","Sư phạm Tiếng Đức"],["nna","Ngôn ngữ Anh"],["nnt","Ngôn ngữ Trung Quốc"],["nnh","Ngôn ngữ Hàn Quốc"],["nnn","Ngôn ngữ Nhật"],["nnd","Ngôn ngữ Đức"],["nnr","Ngôn ngữ Nga"],["nnar","Ngôn ngữ Ả Rập"],["nnv","Ngôn ngữ Việt Nam (SV quốc tế)"],["ktc","Kinh tế và Tài chính (Khoa GDQT)"],["tlh","Tâm lý học giáo dục"],["ttqt","Truyền thông quốc tế"]].map(([r,f])=>({k:r,n:f})),p=[["PHI1006","Triết học Mác-Lênin","philo"],["PEC1008","Kinh tế chính trị Mác-Lênin","econ"],["PHI1002","Chủ nghĩa xã hội khoa học","pol"],["POL1001","Tư tưởng Hồ Chí Minh","pol"],["HIS1001","Lịch sử Đảng Cộng sản Việt Nam","pol"],["VNU1001","Nhập môn công nghệ số và ứng dụng AI","tech"],["PSF1050","Tâm lý học đại cương","psych"],["PHI1051","Logic học đại cương","idea"],["FLF1002","Phương pháp luận nghiên cứu khoa học","res"],["FLF1009","Tư duy sáng tạo và khởi nghiệp","idea"],["FLF1056","Tư duy phê phán","idea"],["VLF1053","Tiếng Việt thực hành","ling"]],h={spa:{QH2025:[["ENG2055","Ngôn ngữ học tiếng Anh 1","ling"],["ENG2054","Giao tiếp liên văn hóa","cult"],["ENG2065","Viết luận đại học","res"]],QH2024:[["ENG2056","Ngôn ngữ học tiếng Anh 2","ling"],["ENG2052","Đất nước học Anh-Mỹ","cult"],["ENG3047","Lý luận giảng dạy tiếng Anh","teach"],["ENG2059","Ngữ pháp chức năng","ling"]],QH2023:[["ENG3045","Kiểm tra đánh giá ngoại ngữ","teach"],["ENG3037","Công nghệ trong dạy và học ngoại ngữ","tech"],["ENG3116","Thực hành giảng dạy chiêm nghiệm","teach"],["ENG3057","Ngữ nghĩa học","ling"]]},nna:{QH2025:[["ENG2055","Ngôn ngữ học tiếng Anh 1","ling"],["ENG2054","Giao tiếp liên văn hóa","cult"],["ENG3070","Tiếng Anh du lịch","cult"],["ENG3073","Tiếng Anh tài chính ngân hàng","econ"]],QH2024:[["ENG2056","Ngôn ngữ học tiếng Anh 2","ling"],["ENG2052","Đất nước học Anh-Mỹ","cult"],["ENG2057","Ngữ dụng học","ling"],["ENG3062","Phiên dịch","trans"]],QH2023:[["ENG3032","Nghiệp vụ biên phiên dịch","trans"],["ENG3064","Phiên dịch nâng cao","trans"],["ENG2060","Phân tích diễn ngôn","ling"],["ENG3081","Dịch hội thảo: lý thuyết và thực hành","trans"]]},ttqt:{QH2025:[["FLF1058","Thiết kế sản phẩm truyền thông","media"],["ENG3029","Báo chí trực tuyến","media"]],QH2024:[["ENG3112","Truyền thông thị giác","media"],["ENG3122","Ngôn ngữ học truyền thông","media"]],QH2023:[["ENG3132","Xây dựng và quản lý dự án truyền thông, marketing","biz"],["ENG3113","Di cư và các cộng đồng hải ngoại","cult"]]},ktc:{QH2025:[["ENG3106","Kinh tế vi mô","econ"]],QH2024:[["BSA2002","Nguyên lý Marketing","biz"],["BSA2004","Nhập môn quản trị học","biz"]]},tlh:{QH2025:[["PSF1050","Tâm lý học đại cương","psych"],["FLF1053","Thiết kế cuộc đời","idea"]],QH2024:[["PSF3008","Giáo dục học","teach"]]},spt:{QH2025:[["CHI","Tiếng Trung 1A (ví dụ)","ling"],["CHI","Tiếng Trung 2A (ví dụ)","ling"]],QH2024:[["CHI","Tiếng Trung 3A (ví dụ)","ling"]]},nnt:{QH2025:[["CHI","Tiếng Trung 1A (ví dụ)","ling"],["CHI","Tiếng Trung 2A (ví dụ)","ling"]],QH2024:[["CHI","Tiếng Trung 3A (ví dụ)","ling"]]}},d={triet:"e0b99e714a258b1344bc1cb177ccb395.jpg",ktct:"d87702e5c63a8fb1a271c44d0383a7d5.jpg",cnxhkh:"6edb94307179284ab6aead608a50de17.jpg",tthcm:"4f12da09f822e5bd740c5797e12c99f7.jpg",lsd:"24227769711b97f26c3c6bac5933bedc.jpg",ai:"56f53b9a028a1722e007427c51e85197.jpg"},m="https://drive.google.com/file/d/",g=[{code:"PHI1006",name:"Triết học Mác-Lênin",type:"Slide bài giảng",flow:"sv",img:d.triet,link:m+"1T6oub0oZZTVE5CcZgbDo5zPlczIwlYT3/view?usp=sharing"},{code:"PEC1008",name:"Kinh tế chính trị Mác-Lênin",type:"Bài tập",flow:"sv",img:d.ktct,link:m+"11XM4pdfBgWYZ0l0nBZCDElJVR0CeIHsy/view?usp=sharing"},{code:"PHI1002",name:"Chủ nghĩa xã hội khoa học",type:"Sách tham khảo",flow:"ct",img:d.cnxhkh,link:m+"1pqsMyMMnMzYPe68lKQoUkLalCNRrGsSz/view?usp=sharing"},{code:"POL1001",name:"Tư tưởng Hồ Chí Minh",type:"Giáo trình",flow:"ct",img:d.tthcm,link:m+"1Ll3vQPp9wdweZIM8eUgKmNhEAxrA-6Vj/view?usp=sharing"},{code:"HIS1001",name:"Lịch sử Đảng Cộng sản Việt Nam",type:"Đề cương",flow:"sv",img:d.lsd,link:"https://docs.google.com/document/d/1zOxhj37irswB9t0P_ZLbBmKUrE5-Iz5rPKzB4t-X13M/edit?usp=sharing"},{code:"VNU1001",name:"Nhập môn công nghệ số và ứng dụng AI",type:"Bài tập mẫu",flow:"sv",img:d.ai,link:m+"1iUfgSNQNYCs5xGUHHixB7UBULTtVCmDr/view?usp=sharing"}],k=g.map(r=>r.code),v={},s=[];p.concat(...Object.values(h).flatMap(r=>Object.values(r))).forEach(r=>{r[0]!=="CHI"&&!k.includes(r[0])&&!v[r[0]]&&(v[r[0]]=1,s.push({code:r[0],name:r[1],ill:r[2]}))});let x=r=>r.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase(),C="align-self:flex-start;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#DCE5FF;color:#1E3CB0",y="align-self:flex-start;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#2F55E4;color:#fff",_=r=>r.link?{real:!0,soon:!1,code:r.code,name:r.name,type:r.type,cover:i+r.img,alt:"Ảnh bìa "+r.name,badge:r.flow==="sv"?"✓ Đã kiểm duyệt":"★ Chính thống",badgeStyle:r.flow==="sv"?C:y,meta:"Mở trên Google Drive",href:r.link,target:"_blank"}:{real:!1,soon:!0,code:r.code,name:r.name,type:"",cover:i+c[r.ill],alt:"",badge:"",badgeStyle:"",meta:"Đăng ký để được báo khi có",href:"#dang-ky",target:"_self"},b=t.dq.trim(),F=x(b),E=g.filter(r=>t.flow==="all"||r.flow===t.flow),R=F?g.filter(r=>x(r.code+" "+r.name+" "+r.type+" "+(r.flow==="sv"?"sinh vien chia se da kiem duyet":"chinh thong")).includes(F)):E,V=F?s.filter(r=>x(r.code+" "+r.name).includes(F)):[],D=R.concat(V),j=r=>({code:r[0],name:r[1],ill:r[2]}),q=t.group==="chung"?E.concat(t.flow==="all"?p.filter(r=>!k.includes(r[0])).map(j):[]):((h[t.major]||{})[t.cohort]||[]).map(r=>g.find(f=>f.code===r[0])||j(r)),A=r=>t.sort==="az"?r.slice().sort((f,S)=>f.name.localeCompare(S.name,"vi")):t.sort==="code"?r.slice().sort((f,S)=>f.code.localeCompare(S.code)):r.slice().sort((f,S)=>(S.link?1:0)-(f.link?1:0)),z=(F?A(D).slice(0,9):A(q)).map(_),N=q.filter(r=>r.link).length,T=(l.find(r=>r.k===t.major)||{}).n||"",X=t.group==="chung"?N+" môn chung có tài liệu sẵn sàng"+(q.length>N?", "+(q.length-N)+" môn sắp có":""):q.length?q.length+" học phần của ngành "+T+", khóa "+t.cohort:"",H=!!F,Ln=H&&R.length===0&&V.length>0,In=H&&D.length===0,Gn=H?D.length?"Tìm thấy "+D.length+" môn cho “"+b+"”"+(D.length>z.length?", đang hiện "+z.length+" môn đầu, bạn gõ cụ thể hơn để thu hẹp nhé":""):"":X,cn=r=>"translate("+(t.mx*r).toFixed(1)+"px,"+(t.my*r).toFixed(1)+"px)",pn="position:absolute;object-fit:cover;box-shadow:0 30px 60px rgba(30,50,140,0.22);transition:transform .25s ease-out;",Pn=pn+"left:2%;top:50px;width:24%;height:300px;border-radius:24px;border:6px solid rgba(255,255,255,0.75);transform:"+cn(-30)+" rotate(-6deg)",Rn=pn+"left:26%;top:0;width:48%;height:360px;border-radius:28px;border:6px solid rgba(255,255,255,0.85);transform:"+cn(14),Un=pn+"right:2%;top:60px;width:24%;height:290px;border-radius:24px;border:6px solid rgba(255,255,255,0.75);transform:"+cn(-30)+" rotate(6deg)",On="position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px circle at "+((t.mx+.5)*100).toFixed(1)+"% "+((t.my+.5)*100).toFixed(1)+"%,rgba(255,255,255,0.55),transparent 60%)",Qn=new Date("2027-01-28T23:59:59+07:00").getTime(),Y=Math.max(0,Math.floor((Qn-t.now)/1e3)),Z=r=>String(r).padStart(2,"0"),wn=[["Nguyễn Thị Mỹ Hạnh","QH2025",4,"Ngành mình vốn ít nguồn tài liệu nên mình chủ động đóng góp thêm lên kho chung. Đội ngũ quản trị viên phản hồi rất nhanh và góp ý chỉnh sửa vô cùng tận tâm.","ca01e44cac3f19e68260a039e738999e.jpg"],["Nguyễn Mai Trang","Ngôn ngữ Trung, QH2025",5,"Bộ lọc theo mã học phần cực kỳ tiện lợi. Mình vừa tải lên 5 bản ghi chú, đã được duyệt cả 5 và mình dùng ngay điểm thưởng để đổi đề thi các năm trước.","e590a1aa92a4e4394c75adbe30fbef92.jpg"],["Nguyễn Khánh Huyền","SP Tiếng Anh",5,"Nhãn ‘Đã kiểm duyệt’ giúp mình yên tâm hơn hẳn khi chọn tài liệu ôn tập. Mình rất trân trọng tinh thần chủ động sẻ chia của cộng đồng ở đây.","f26015fc2bbfdb22bea036a9805e025c.jpg"],["Nguyễn Thành Hưng","Ngôn ngữ Nhật, QH2023",4,"Góc review môn học giúp mình tự tin hơn hẳn khi đăng ký tín chỉ. Cảm ơn Sharebook rất nhiều!","b869e1a2cb742f90bd91be2dd974099d.jpg"],["Phạm Thảo Ngân","Kinh tế và Tài chính, QH2024",5,"Nền tảng có chức năng tra cứu nhanh, lại có đầy đủ giáo trình chính thống từ trường. Mùa thi vừa rồi mình tiết kiệm được rất nhiều thời gian tìm tài liệu.","15a124e11fab243d5cb2615bf343b3c0.jpg"],["Đào Thị Mỹ Vân","SP Tiếng Anh, QH2025",5,"Tham gia thử thách góp tài liệu xong mình nhận được ngay cuốn sổ tay ULIS siêu xinh luôn!","c35d08bb29d0d8093eef4b3449e91fbf.jpg"],["Nguyễn Quang Bách","Ngôn ngữ Anh, QH2024",4,"Trước đây tài liệu bị trôi trong nhóm chat là chuyện thường ngày. Giờ mọi thứ đã nằm gọn ở một nơi, phân loại rõ ràng theo đúng môn và đúng giảng viên, mình cảm thấy việc ôn thi thuận lợi hơn nhiều.","4ea7afe7dd02185f1675eb3f28e7cbfe.jpg"],["Trần Doãn Hiếu","Ngôn ngữ Đức, QH2024",5,"Cảm giác đạt được danh hiệu mới rất đáng tự hào vì đóng góp của mình được cộng đồng ghi nhận. Từ đó mình cũng có thêm động lực chia sẻ tài liệu đều đặn hơn.","8dad77ee3f6b13aca6bc1b34349cd24e.jpg"],["Nguyễn Hải An Khánh","Ngôn ngữ Anh, QH2025",5,"Các bản mindmap môn đại cương trên Sharebook được trình bày rất khoa học và dễ nhớ, giúp mình ôn thi Kinh tế chính trị nhẹ nhàng hơn hẳn.","c9d51a3642ad2288351bf928c3a3ff92.jpg"],["Cấn Thị Thu Hằng","SP Tiếng Anh, QH2024",5,"Làm lớp trưởng, mình không còn cảnh phải tổng hợp rồi gửi đi gửi lại tài liệu qua nhiều nhóm chat nữa. Giờ chỉ cần chia sẻ một đường link duy nhất là cả lớp cùng xem được.","15e6c51fea208274804db0fe695f4a3f.jpg"],["Nguyễn Thu Trang","Ngôn ngữ Hàn, QH2026",5,"Năm nhất chưa quen nhiều anh chị khóa trên, may có Sharebook nên mình tìm được đề cương Triết chỉ sau vài phút, em không còn phải chật vật đi hỏi xin khắp các hội nhóm nữa.","34e9462ee516a6f216587d32a015da7c.jpg"],["Nguyễn Vũ Bảo Thoa","Ngôn ngữ Anh",5,"Giá mà có Sharebook ngay từ hồi năm nhất thì việc học đã nhàn hơn nhiều!","f0940af064577c008eef7059b424d651.jpg"]],J=3,nn=Math.ceil(wn.length/J),Vn=wn.slice(t.page*J,t.page*J+J).map(([r,f,S,B,M,it],at)=>({name:r,info:f,q:B,pos:it||"50% 20%",img:M?i+M:"",hasImg:!!M,noImg:!M,stars:"★".repeat(S)+"☆".repeat(5-S),starLabel:S+" trên 5 sao",av:"linear-gradient(135deg,"+["#2F55E4","#5271FF","#1E3CB0"][at%3]+",#9DB2FF)",ini:r.split(" ").pop()[0]})),Kn=Array.from({length:nn},(r,f)=>({n:String(f+1),cur:f===t.page?"page":"false",pick:()=>this.setState({page:f}),style:"width:48px;height:48px;border-radius:50%;font:inherit;font-weight:700;cursor:pointer;transition:all .2s;"+(f===t.page?"background:#2F55E4;color:#fff;border:1px solid #2F55E4;transform:scale(1.08)":"background:#fff;color:#0F1A44;border:1px solid #D6E0FF")})),Wn=["Bấm để chấm sao nha","Chưa ổn lắm","Tạm được","Khá ổn","Thích lắm luôn","Tuyệt vời!"],gn=t.hover||t.rating,$n=[1,2,3,4,5].map(r=>({checked:t.rating===r?"true":"false",label:"Chấm "+r+" sao",pick:()=>this.setState({rating:r}),hover:()=>this.setState({hover:r}),style:"width:44px;height:44px;border:0;background:transparent;cursor:pointer;font-size:34px;line-height:1;padding:0;transition:transform .15s;color:"+(r<=gn?"#2F55E4":"#C9D6FF")+";transform:"+(r<=gn?"scale(1.15)":"none")})),U=[{tag:"Mẹo ôn thi",t:"Lên kế hoạch ôn thi cuối kỳ trong 7 ngày",min:"5 phút đọc",img:i+"ebbca05e7d839249954191907635a03b.jpg",paras:["Tuần ôn thi thường trôi rất nhanh nếu bạn bắt đầu mà chưa có kế hoạch cụ thể. Chia nhỏ 7 ngày thành những mốc rõ ràng sẽ giúp bạn luôn biết mình đang ở đâu và còn phải làm gì.","Ngày 1 và 2: rà soát toàn bộ học phần sắp thi, liệt kê các chủ đề cần ôn và gom tài liệu về một chỗ. Với những môn có đề cương chính thức, hãy đối chiếu đề cương trước khi đọc bất kỳ ghi chú nào khác để không bị lạc hướng.","Ngày 3 đến 5: học theo từng chủ đề, mỗi buổi tập trung vào một học phần. Hãy đặt mục tiêu theo kết quả, chẳng hạn hoàn thành 2 chương hoặc làm xong 1 bộ đề, thay vì chỉ tính số giờ ngồi học.","Ngày 6: làm đề các năm trước trong khoảng thời gian thật, sau đó đánh dấu những câu sai để xem lại. Ngày 7: đọc lại phần đã đánh dấu, ngủ đủ giấc và chuẩn bị đồ dùng cho buổi thi.","Nếu cần thêm tài liệu, bạn có thể tìm theo mã học phần trong Kho tài liệu của Sharebook và ưu tiên những bản có nhãn “Chính thống” hoặc “Đã kiểm duyệt”."],tips:["Mỗi buổi học khoảng 45 đến 50 phút, nghỉ 10 phút giữa các buổi","Xếp môn khó vào lúc đầu óc tỉnh táo nhất trong ngày","Để điện thoại xa tầm tay khi đang ôn bài"]},{tag:"Cách học",t:"Đọc đề cương sao cho nhớ lâu mà không bị quá tải",min:"4 phút đọc",img:i+"559073cdcc056370cf992bbe8a264ba0.jpg",paras:["Đề cương là kim chỉ nam của cả học phần, nhưng việc đọc lướt từ đầu đến cuối một lượt chỉ khiến bạn nhanh quên và dễ nản. Vì vậy, chúng mình muốn chia sẻ một vài bí quyết giúp bạn tận dụng loại tài liệu này một cách hiệu quả nhất!","Bước đầu tiên là chia đề cương thành các nhóm câu hỏi theo chủ đề. Mỗi nhóm nên có không quá 5 đến 7 ý chính, như vậy bạn sẽ dễ hình dung cấu trúc tổng thể trước khi đi vào chi tiết.","Tiếp theo, hãy tự trả lời từng câu bằng lời của mình trước khi mở tài liệu ra đối chiếu. Cách này giúp não bộ chủ động truy xuất kiến thức, và ghi nhớ sẽ bền hơn nhiều so với việc chỉ đọc lại.","Cuối cùng, tóm tắt mỗi nhóm câu hỏi thành một sơ đồ tư duy nhỏ trên một trang giấy. Đến sát ngày thi, bạn chỉ cần lướt qua các sơ đồ này thay vì đọc lại toàn bộ đề cương."],tips:["Ôn theo chủ đề, không ôn theo thứ tự trang","Tự kiểm tra trước, đối chiếu sau","Mỗi tối dành 10 phút nhìn lại những gì đã học trong ngày"]},{tag:"Review môn học",t:"Chọn học phần tự chọn thế nào cho đỡ chật vật?",min:"6 phút đọc",img:i+"63e1de298e5eda964a805c9b84ded258.jpg",paras:["Mỗi đợt đăng ký tín chỉ, danh sách học phần tự chọn dài dằng dặc chắc hẳn sẽ khiến nhiều ULIS-er bối rối. Sau đây là một vài gợi ý giúp bạn chốt môn nhanh và hiệu quả:","Trước hết, hãy xác định mục tiêu của mình. Nếu bạn cần tăng điểm tích lũy, hãy cân nhắc những môn có cách đánh giá rõ ràng. Nếu bạn muốn mở rộng kiến thức, hãy chọn môn gần với định hướng nghề nghiệp sau này.","Tiếp theo, đọc kỹ đề cương và hình thức kiểm tra của từng môn: có bài tập nhóm không, thi viết hay làm tiểu luận, tỷ lệ điểm quá trình là bao nhiêu. Những thông tin này ảnh hưởng nhiều đến khối lượng công việc của bạn trong cả kỳ.","Cuối cùng, hãy xem đánh giá của các anh chị khóa trước. Góc review môn học trên Sharebook được tạo ra để bạn biết trước nhịp học, mức độ khó và những lưu ý riêng của từng học phần trước khi đăng ký. Chúc bạn thành công với những lựa chọn của mình!"],tips:["Cân đối số môn nặng và nhẹ trong cùng một kỳ","Kiểm tra lịch học và lịch thi để tránh bị trùng","Hỏi thêm anh chị đã học môn đó trước khi quyết định"]},{tag:"Chia sẻ tri thức",t:"Góp tài liệu lên Sharebook: 3 bước và vài lưu ý nhỏ",min:"4 phút đọc",img:i+"f74571e3280e6034d61116bc7c453056.jpg",paras:["Bạn có mấy bản ghi chú ôn thi làm rất kỹ mà vẫn nằm im trong máy? Chia sẻ lên Sharebook chỉ trong vài phút và biến tài liệu của bạn lại thành “phao cứu sinh” cho rất nhiều sinh viên khác trong mùa thi này.","Để chia sẻ tài liệu, đầu tiên bạn hãy đăng ký tài khoản trước. Bước hai là bấm “Góp tài liệu”, chọn đúng môn rồi tải file lên. Bước ba là chờ các bạn quản trị viên xem qua. Tài liệu được duyệt thì bạn nhận điểm thưởng, và dùng số điểm đó để tải học liệu của các bạn khác.","Trước khi tải lên, bạn nhớ xác nhận mình có quyền chia sẻ nội dung đó nhé. Nếu tài liệu đó do chính bạn biên soạn thì quá ổn rồi, còn nếu tài liệu đó là của người khác thì bạn hãy ghi rõ nguồn và chỉ đăng khi được phép chia sẻ nha!","Thêm một chút chăm chút nhỏ sẽ giúp file của bạn dễ được tìm thấy hơn: đặt tên file có tên môn và nội dung chính, chọn đúng môn khi tải lên, và đọc lại một lượt xem có thiếu trang hay sai chính tả không.","Mùa thi này, chúng mình đang có thử thách Góp tài liệu – Rinh quà mùa thi, tài liệu nào bạn chia sẻ mà được duyệt cũng được nhân đôi điểm thưởng đó nha! Còn chần chừ gì nữa mà không tham gia với chúng mình nhỉ?"],tips:["Đặt tên file có tên môn và nội dung chính","Kiểm tra lại số trang và chính tả trước khi tải lên","Ghi rõ nguồn nếu tài liệu không phải do bạn biên soạn"]},{tag:"Cách học",t:"Mẹo ôn thi theo nhóm hiệu quả",min:"5 phút đọc",img:i+"ac06cfda1e36f2a5c680386b05acb8fa.jpg",paras:["Học nhóm là một cách ôn thi mang lại niềm vui và hiệu quả cùng lúc, nhưng cũng rất dễ làm sinh viên mất tập trung, sa đà vào “tám chuyện” với bạn bè nếu như không xác định rõ mục tiêu của buổi học.","Từ những trải nghiệm đó, chúng mình nhận ra rằng: cách dễ nhất để học nhóm hiệu quả là mỗi bạn tự đọc trước một phần theo chủ đề đã chia trước buổi gặp. Tới lúc ngồi với nhau, từng người giảng lại phần mình phụ trách tầm 10 phút, những bạn còn lại nghe rồi hỏi ngược lại chỗ chưa rõ. Cách học như vậy sẽ giúp người giảng và người nghe đều hiểu bài mà không tốn quá nhiều thời gian.","Bên cạnh đó, cả nhóm cũng nên chốt giờ bắt đầu, giờ nghỉ giải lao và giờ kết thúc ngay từ đầu để đỡ bị lan man. Chúng mình gợi ý tầm 3 đến 5 bạn một nhóm là đẹp nhất, bởi đông hơn thì kiểu gì cũng có vài người chỉ ngồi nghe thôi.","Trước khi tan nhóm, các bạn hãy nhớ chốt nhanh ba thứ: phần nào nhóm đã chắc, phần nào còn hổng, và ai sẽ lo tìm thêm tài liệu cho phần đó. Nếu thiếu tài liệu môn nào thì bạn hãy tìm kiếm trên Sharebook trước, điều đó sẽ tiết kiệm thời gian hơn rất nhiều so với việc đi tìm kiếm khắp các group đó!"],tips:["Nhóm 3 đến 5 bạn, mỗi buổi chỉ đặt một mục tiêu","Mỗi người giảng một phần, người khác đặt câu hỏi","Cuối buổi chốt rõ phần còn hổng và người phụ trách"]},{tag:"Mẹo ôn thi",t:"Bỏ túi ngay “bí kíp” ăn, ngủ, nghỉ cho những ngày nước rút",min:"4 phút đọc",img:i+"889c2058fbb033e6d948a694d69c4950.jpg",paras:["Vào mùa thi, chắc hẳn ai trong chúng ta cũng từng có ít nhất một đêm thức trắng để học bài đúng không? Nhưng thật ra, ngủ đủ mới thực sự giúp mình nhớ bài lâu hơn là thức đêm đó! Vậy nên, giữ sức khỏe là điều rất quan trọng, bởi điều ấy ảnh hưởng trực tiếp tới lúc bạn ngồi trong phòng thi.","Bí quyết cho một kì thi hiệu quả chính là: hãy cố gắng ngủ đủ 7 đến 8 tiếng mỗi đêm, nhất là hai đêm ngay trước ngày thi. Nhiều bạn sinh viên từng chia sẻ rằng lúc nửa đêm mà cố cày thêm thường cũng chẳng vào đầu được bao nhiêu. Bạn chỉ cần lướt lại mấy chỗ đã đánh dấu chừng 10 phút rồi đi ngủ, sáng hôm sau dậy đầu óc nhẹ hơn hẳn mà lại tỉnh táo.","Hôm nào có lịch thi thì đừng quên ăn sáng và mang theo chai nước nhé! Ngoài ra, chúng mình khuyến nghị bạn uống các loại nước như cà phê, nước tăng lực... ở một mức vừa phải, tránh lạm dụng, bởi uống nhiều quá dễ bị hồi hộp, sẽ khiến bạn khó tập trung khi làm bài. Khi ngồi ôn bài ở nhà, hãy dành khoảng một tiếng để đứng dậy đi lại vài phút cho đỡ mỏi.","Nếu thấy áp lực quá, bạn hãy nói chuyện với bạn bè hoặc người thân. Mùa thi nào cũng vậy, bạn không phải ôn một mình đâu."],tips:["Ngủ khoảng 7 đến 8 tiếng, nhất là hai đêm trước ngày thi","Mang theo nước và đừng bỏ bữa sáng vào ngày thi","Học khoảng một tiếng thì đứng dậy vận động vài phút"]}],O=t.art>=0?U[t.art]:{},Xn=[["gioi-thieu","Giới thiệu"],["tai-lieu","Tài liệu"],["thu-thach","Thử thách"],["dien-dan","Diễn đàn"],["dang-ky","Đăng ký"],["lien-he","Liên hệ"]],Yn=[["Nguyễn Nguyên Hà","Trưởng nhóm, Kỹ thuật","429b4fb86ff355d233dcd22d3b33719a.jpg","top"],["Mai Ngọc Hà","Truyền thông","c3b0b5b48111706d51376497fc728545.jpg","top"],["Nguyễn Ngọc Hà","Kỹ thuật","2956eb9b6dc8ef90726b89ad260ff767.jpg","center"],["Nguyễn Phạm Mai Hà","Nội dung","63ed306d703f84cc0c4ace52a3212ea6.jpg","top"],["Nguyễn Thu Hà","Nội dung","91fe249434821290edb70c81ccaa7941.jpg","center"],["Nguyễn Thu Hà","Nội dung","f1ee96f9a8cb354f5d84e50bac6bbab4.jpg","center"],["Phạm Lâm Hà","Truyền thông","3cf04aa15cdb5f6945630902c87b01dd.jpg","center 20%"]],Zn=[{q:"Dùng Sharebook có mất phí không?",a:"Hoàn toàn miễn phí. Tài khoản mới được tặng sẵn điểm khởi đầu để bạn tải tài liệu ngay; khi đóng góp tài liệu được duyệt, bạn sẽ nhận thêm điểm để tiếp tục đổi các học liệu khác."},{q:"Tài liệu ở đây lấy từ đâu, có tin được không?",a:"Chúng mình phân tách rõ hai nguồn tài liệu qua nhãn nhận diện: học liệu do Trung tâm Học liệu ULIS cung cấp (nhãn “Chính thống”) và tài liệu do sinh viên biên soạn, đã qua đội ngũ quản trị viên kiểm duyệt (nhãn “Đã kiểm duyệt”)."},{q:"Mình đăng tài liệu lên thì có lo bản quyền không?",a:"Khi tải tài liệu lên, bạn cần xác nhận mình có quyền chia sẻ nội dung đó. Đội ngũ quản trị viên luôn kiểm duyệt trước khi hiển thị, đồng thời tích hợp nút báo cáo để kịp thời gỡ bỏ các tài liệu vi phạm."},{q:"Điểm và danh hiệu hoạt động ra sao?",a:"Bạn nhận được điểm thưởng mỗi khi tài liệu đóng góp được duyệt và dùng điểm này để tải học liệu khác. Hệ thống danh hiệu được trao dựa trên mức độ đóng góp và độ uy tín do chính cộng đồng sinh viên bình chọn."},{q:"Thử thách góp tài liệu có luật chơi thế nào?",a:"Trong thời gian diễn ra thử thách, mỗi tài liệu được duyệt sẽ được x2 điểm thưởng. Những thành viên có nhiều tài liệu được duyệt nhất sẽ nhận được những phần quà vô cùng hấp dẫn!"}],Fn={eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z",target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"},tn=[69,54,88,97].map(r=>Math.round(r*t.statP)+"%"),Jn=["#2F55E4","#5271FF","#9DB2FF","#DCE5FF","#1E3CB0","#FFFFFF"],nt=t.submitted?Array.from({length:40},(r,f)=>({s:"left:"+f*37%100+"%;background:"+Jn[f%6]+";animation-delay:"+(f%10*.07).toFixed(2)+"s;width:"+(8+f%3*3)+"px;border:1px solid rgba(47,85,228,0.25)"})):[],en={"Góp tài liệu thế nào?":'Bạn đăng nhập, bấm "Góp tài liệu", chọn môn và tải file lên là xong. Quản trị viên duyệt xong thì bạn nhận điểm liền!',"Điểm dùng để làm gì?":"Điểm dùng để tải các tài liệu khác trên Sharebook. Tài khoản mới đã có sẵn điểm khởi đầu rồi đó.","Nhắn qua Messenger":"Bạn nhắn fanpage ULIS Campus Sharebook nhé, chúng mình trực mỗi ngày!"},tt="Cảm ơn bạn đã nhắn cho Sharebook! Hiện các bạn trong nhóm chưa online nên đây là tin nhắn trả lời tự động. Chúng mình đã nhận được lời nhắn của bạn và sẽ phản hồi sớm nhất có thể. Cần gấp thì bạn gọi 0338 042 700 hoặc nhắn fanpage ULIS Campus Sharebook nhé.",et=r=>{let f=x(r),S=(...B)=>B.some(M=>f.includes(M));return S("diem")?en["Điểm dùng để làm gì?"]:S("mien phi")?"Sharebook hoàn toàn miễn phí bạn nhé! Tài khoản mới còn được tặng sẵn điểm khởi đầu để tải tài liệu.":S("gop tai lieu","dang tai lieu","tai len")?en["Góp tài liệu thế nào?"]:S("lien he","so dien thoai","sdt","email","fanpage","dia chi")?"Bạn gọi 0338 042 700 (Nguyên Hà) hoặc nhắn fanpage ULIS Campus Sharebook nhé. Thông tin đầy đủ ở cuối trang đó!":tt},dn=()=>setTimeout(()=>{this.chatEl&&(this.chatEl.scrollTop=this.chatEl.scrollHeight)},60),En=()=>{let r=(this.state.chatText||"").trim();!r||this.state.typing||(this.setState({msgs:this.state.msgs.concat([{me:!0,t:r}]),chatText:"",typing:!0}),dn(),this.replyT=setTimeout(()=>{this.setState({msgs:this.state.msgs.concat([{me:!1,t:et(r)}]),typing:!1}),dn()},900))};return{heroMove:r=>{let f=r.currentTarget.getBoundingClientRect();this.setState({mx:(r.clientX-f.left)/f.width-.5,my:(r.clientY-f.top)/f.height-.5})},spot:On,ph1:Pn,ph2:Rn,ph3:Un,dq:t.dq,hasDq:H,noDq:!H,resultMsg:Gn,onlyCatalog:Ln,noMatch:In,noBrowse:!H&&q.length===0,showMajor:!H&&t.group==="nganh",showFlows:!H&&t.group==="chung",groups:[["chung","Môn chung toàn trường"],["nganh","Môn chuyên ngành"]].map(([r,f])=>({label:f,on:t.group===r?"true":"false",pick:()=>this.setState({group:r}),style:"padding:11px 20px;border-radius:999px;border:0;font:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:all .25s;"+(t.group===r?"background:#2F55E4;color:#fff;box-shadow:0 8px 18px rgba(47,85,228,0.3)":"background:transparent;color:#3A4673")})),major:t.major,sort:t.sort,pickMajor:r=>this.setState({major:r.target.value}),pickSort:r=>this.setState({sort:r.target.value}),cohorts:["QH2025","QH2024","QH2023"].map(r=>({label:r,on:t.cohort===r?"true":"false",pick:()=>this.setState({cohort:r}),style:"padding:10px 16px;border-radius:999px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;"+(t.cohort===r?"background:#0F1A44;color:#fff;border:1px solid #0F1A44":"background:#fff;color:#3A4673;border:1px solid #D6E0FF")})),onDq:r=>this.setState({dq:r.target.value,reqSent:!1,reqErr:""}),clearDq:()=>this.setState({dq:"",reqSent:!1,reqErr:""}),flows:[["all","Tất cả"],["sv","Sinh viên chia sẻ"],["ct","Chính thống"]].map(([r,f])=>({label:f,on:t.flow===r,pick:()=>this.setState({flow:r}),style:"padding:10px 18px;border-radius:999px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:all .25s;"+(t.flow===r?"background:#0F1A44;color:#fff;border:1px solid #0F1A44":"background:#fff;color:#3A4673;border:1px solid #D6E0FF")})),reqRef:this.reqRef,reqOpen:!t.reqSent,reqSent:t.reqSent,reqErr:t.reqErr,hasReqErr:!!t.reqErr,sendReq:()=>{let r=this.reqEl?this.reqEl.value.trim():"";if(!/^\S+@\S+\.\S+$/.test(r)){this.setState({reqErr:"Bạn kiểm tra lại email giúp mình nhé."});return}this.postSheet("yeu-cau-mon",{tuKhoa:t.dq.trim(),email:r}),this.setState({reqSent:!0,reqErr:""})},faculties:a.concat(a),pillars:[{t:"Tầm nhìn",d:"Trở thành thư viện số mở của cộng đồng sinh viên ULIS - nơi tri thức được lưu giữ và truyền lại qua từng thế hệ.",icon:Fn.eye},{t:"Sứ mệnh",d:"Giúp các bạn sinh viên tìm đúng tài liệu, cảm thấy an tâm về độ chuẩn xác và chủ động sẻ chia để cùng nhau tiến bộ.",icon:Fn.heart}],features:[{title:"Tìm kiếm thông minh",desc:"Lọc nhanh theo mã học phần, tên giảng viên, học kỳ hoặc loại tài liệu giúp bạn tìm đúng thứ mình cần chỉ trong vài giây.",img:i+"591cca1aa72946010e6b73f02482ae40.svg"},{title:"Thư viện số mở",desc:"Mọi sinh viên đều có thể đóng góp tài liệu; nội dung luôn được đội ngũ quản trị viên kiểm duyệt kỹ trước khi được đăng tải.",img:i+"ed36443eeff323367d8b51813eb10731.svg"},{title:"Góc review môn học",desc:"Không gian trao đổi bí quyết học tập, hỏi đáp thắc mắc và xem đánh giá thực tế về từng học phần.",img:i+"fbc93a9a50921f47bbbd4bbb52c92bef.svg"},{title:"Tích điểm – Đổi tài liệu",desc:"Đóng góp tài liệu được duyệt để nhận điểm thưởng và dùng điểm tải thêm học liệu mới (tài khoản mới được tặng sẵn điểm khởi đầu).",img:i+"f7d9c34e7f7f648446562bbb6bb8f98c.svg"},{title:"Danh hiệu xịn xò",desc:"Ghi nhận mức độ đóng góp và sự tin cậy của bạn qua các danh hiệu do chính cộng đồng bình chọn.",img:i+"96a39646bf6c859aaed637733d47c502.svg"},{title:"Dành riêng cho ULIS-er",desc:"Hệ thống phân loại tài liệu bám sát chương trình đào tạo, mã học phần và đội ngũ giảng viên của chính trường mình.",img:i+"51e572417486635dbac123f1434d8590.svg"}],statsRef:this.statsRef,stats:[{n:tn[0],t:"Sinh viên vẫn tìm xin tài liệu qua các hội nhóm Facebook."},{n:tn[1],t:"Sinh viên gặp khó khi kiểm chứng độ chính xác của tài liệu."},{n:tn[2],t:"Sinh viên đánh giá cao việc tìm kiếm tài liệu theo thẻ tag."},{n:tn[3],t:"Sinh viên sẵn sàng chia sẻ tài liệu khi có cơ chế tích điểm."}],majors:l,docs:z,hasDocs:z.length>0,countdown:[{v:Z(Math.floor(Y/86400)),l:"Ngày",cls:""},{v:Z(Math.floor(Y%86400/3600)),l:"Giờ",cls:""},{v:Z(Math.floor(Y%3600/60)),l:"Phút",cls:""},{v:Z(Y%60),l:"Giây",cls:"flip"}],articles:U.map((r,f)=>({tag:r.tag,t:r.t,min:r.min,img:r.img,ex:r.paras[0],open:()=>this.setState({art:f})})).slice(0,t.moreArt?U.length:3),artCount:"Đang xem "+(t.moreArt?U.length:3)+" trên "+U.length+" bài",artMoreLabel:t.moreArt?"Thu gọn bớt":"Xem thêm "+(U.length-3)+" bài viết",artExpanded:t.moreArt?"true":"false",toggleArt:()=>this.setState({moreArt:!t.moreArt}),artOpen:t.art>=0,artTitle:O.t||"",artTag:O.tag||"",artMin:O.min||"",artImg:O.img||"",artParas:(O.paras||[]).map(r=>({t:r})),artTips:(O.tips||[]).map(r=>({t:r})),closeArt:()=>this.setState({art:-1}),stopClick:r=>r.stopPropagation(),navLinks:Xn.map(([r,f])=>({href:"#"+r,label:f,cur:t.active===r?"page":"false",style:"padding:9px 14px;border-radius:999px;font-weight:"+(t.active===r?"600":"500")+";color:"+(t.active===r?"#fff":"#2B3768")+(t.active===r?";background:linear-gradient(135deg,#2F55E4,#5271FF);box-shadow:0 8px 20px rgba(47,85,228,0.35)":"")})),reviewPage:Vn,pages:Kn,prevPage:()=>this.setState({page:(t.page-1+nn)%nn}),nextPage:()=>this.setState({page:(t.page+1)%nn}),starPick:$n,starText:Wn[gn],starLeave:()=>this.setState({hover:0}),reviewOpen:!t.reviewSent,reviewSent:t.reviewSent,sentStars:"★".repeat(t.rating||5),fbRef:this.fbRef,fbErr:t.fbErr,fbErrStyle:t.fbErr?"grid-column:1/-1;font-size:14px;line-height:1.5;color:#B42318;background:#FEF3F2;border:1px solid #FECDCA;border-radius:12px;padding:10px 14px":"display:none",sendReview:()=>{let r=this.fbEl,f=S=>(r&&r.elements[S]?r.elements[S].value:"").trim();if(!t.rating){this.setState({fbErr:"Bạn chấm giúp mình vài sao trước nhé."});return}this.postSheet("feedback",{ten:f("ten"),khoaKhoa:f("khoaKhoa"),soSao:t.rating,camNhan:f("camNhan"),gopY:f("gopY"),website:f("website")}),this.setState({reviewSent:!0,fbErr:""})},resetReview:()=>this.setState({reviewSent:!1,rating:0,hover:0,fbErr:""}),team:Yn.map(([r,f,S,B])=>({n:r,r:f,img:S?i+S:"",pos:B||"center",hasImg:!!S,noImg:!S})),formOpen:!t.submitted,submitted:t.submitted,confetti:nt,regRef:this.regRef,regErr:t.regErr,regErrStyle:t.regErr?"grid-column:1/-1;font-size:14px;line-height:1.5;color:#B42318;background:#FEF3F2;border:1px solid #FECDCA;border-radius:12px;padding:10px 14px":"display:none",submitForm:()=>{let r=this.regEl,f=M=>(r&&r.elements[M]?r.elements[M].value:"").trim(),S=f("hoTen"),B=f("email");if(!S||!/^\S+@\S+\.\S+$/.test(B)){this.setState({regErr:"Bạn điền giúp mình họ tên và một email hợp lệ nhé, để chúng mình còn liên lạc."});return}this.postSheet("dang-ky",{hoTen:S,mssv:f("mssv"),email:B,khoa:f("khoa"),nganh:f("nganh"),thamGia:f("thamGia"),nhanEmail:r.elements.nhanEmail&&r.elements.nhanEmail.checked?"Có":"Không",website:f("website")}),this.setState({submitted:!0,regErr:""})},resetForm:()=>this.setState({submitted:!1,regErr:""}),faqs:Zn.map((r,f)=>({...r,open:f===t.faq,iconStyle:"width:32px;height:32px;flex:none;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;transition:transform .3s,background .3s;"+(f===t.faq?"background:#2F55E4;color:#fff;transform:rotate(45deg)":"background:#E6EDFF;color:#2F55E4"),toggle:()=>this.setState({faq:t.faq===f?-1:f})})),chatOpen:t.chatOpen,toggleChat:()=>this.setState({chatOpen:!t.chatOpen}),msgs:t.msgs.map(r=>({t:r.t,style:"padding:10px 12px;line-height:1.5;max-width:85%;"+(r.me?"align-self:flex-end;background:#2F55E4;color:#fff;border-radius:14px 14px 4px 14px":"align-self:flex-start;background:#E6EDFF;color:#0F1A44;border-radius:14px 14px 14px 4px")})),quick:Object.keys(en).map(r=>({l:r,ask:()=>{this.setState({msgs:this.state.msgs.concat([{me:!0,t:r},{me:!1,t:en[r]}])}),dn()}})),embedOk:!t.embedBlocked,embedBlocked:t.embedBlocked,typing:t.typing,chatText:t.chatText,chatBodyRef:this.chatBodyRef,rootRef:this.rootRef,onChatText:r=>this.setState({chatText:r.target.value}),onChatKey:r=>{r.key==="Enter"&&(r.preventDefault(),En())},sendChat:En}}};Bn(n(_n,null),document.getElementById("app"));})();
