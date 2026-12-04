/* 한솔 명리 — 무료 맛보기용 계산 엔진 (브라우저 전역: SAJU_CAL_DATA · SAJU_CITIES · SajuEngine)
   출처: work/lovable_saju_engine/engine/ (러버블 「한솔 포춘 스튜디오」 추출본 v0.6.2, 2026-11-17)
   구성: calendar-data.js(1899–2101 절입·음력 표) + cities.js(출생지 경도) + engine.js(사주 계산)
   용도: 신청 페이지의 무료 맛보기(사기둥·오행·십성)를 브라우저 안에서 계산한다. 서버 호출·외부 API 없음.
   ※ 관리자 스튜디오의 엔진(사주엔진.gs)과는 별도 사본이며, 이 파일은 읽기 전용 계산 라이브러리입니다. */


/* ── calendar-data.js ── */

// @ts-nocheck
/* hansol-myeongri v0.6.2에서 그대로 옮김 */
// 자동 생성: tools/gen-data.mjs (astronomy-engine, 음력 날짜 기준 1912년 이전 UTC+8, 이후 UTC+9)
// 절기: 1899–2101년(한국천문연구원 월력요항 적용 연도: 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028), 연도마다 소한부터 동지까지 24개, 1900-01-01T00:00Z 기준 분(base36)
// 음력: [시작일(1900-01-01 기준 일), 음력연도, 월, 윤달여부], 시작일은 기준 시간대 날짜
(function (g) {
  var D = {
    Y0: 1899, Y1: 2101, kasiYears: [2021,2022,2023,2024,2025,2026,2027,2028],
    terms: '-b4jj,-ao6m,-a7rt,-9rag,-9aoy,-8tz2,-8d3r,-7w3f,-7exq,-6xnp,-6g9v,-5ytq,-5hce,-4zvh,-4igc,-4148,-3jwc,-32t6,-2lvg,-252u,-1ofd,-17w0,-rg7,-b2g,5a4,ln9,121s,1ijd,1z4m,2fur,2wpt,3dqf,3uvv,4c65,4tjr,5b04,5sha,69yd,6rdf,78pk,7pxh,870l,8nyd,94qw,9leg,a1xo,aidk,ayr6,bf3t,bvgs,cbvg,cscx,d8yb,dpoc,e6jk,enk1,f4pq,flzs,g3do,gkts,h2b7,hjs0,i17a,iij7,izra,jgu8,jxs6,kekm,kv8a,lbrh,ls7h,m8l1,moxs,n5ao,nlpe,o26s,ois7,ozi4,pgdd,pxds,qejf,qvth,rd78,runf,sc4m,stlm,tb0m,tsct,u9kn,uqnv,v7ll,voec,w51u,wllb,x215,xiez,xyrk,yf4q,yvj7,zc0t,zslz,109c3,10q72,1177n,11od2,125n9,12n0v,134h5,13lyc,143fb,14kug,1526i,15jei,160hk,16hfi,16y7z,17evp,17vex,18buz,18s8k,198ld,19oya,1a5d0,1alud,1b2fr,1bj5m,1c00u,1ch16,1cy6u,1dfgs,1dwup,1eear,1evs8,1fd91,1fuoc,1gc0c,1gt8e,1habg,1hr9c,1i81v,1ioph,1j58s,1jloq,1k22e,1kif3,1kys4,1lf6s,1lvo9,1mc9l,1mszm,1n9uq,1nqv8,1o80q,1opav,1p6oh,1po4r,1q5lw,1qn2y,1r4hx,1rlu5,1s31y,1sk56,1t12w,1thvk,1tyj2,1uf2h,1uvib,1vbw4,1vs8q,1w8lv,1wp0g,1x5i2,1xm3c,1y2th,1yjoj,1z0p3,1zhul,1zz4p,20gid,20xyi,21ffr,21wwk,22ebr,22vnq,23cvs,23tyr,24awr,24rp7,258cz,25ow6,265c9,26lpt,2722n,27ifj,27yub,28fbm,28vx3,29cmx,29ti7,2aaih,2aro6,2b8y3,2bqbx,2c7rz,2cp9b,2d6q6,2do5c,2e5hf,2empe,2f3sl,2fkqf,2g1j3,2gi6o,2gyq4,2hf5z,2hvjr,2ibwd,2is9g,2j8nz,2jp5i,2k5qp,2kmgr,2l3bs,2lkcb,2m1hq,2miry,2n05j,2nhlv,2nz30,2ogk2,2oxz3,2pfb9,2pwj5,2qdmb,2quk3,2rbcp,2rs0a,2s8jn,2sozk,2t5da,2tlpy,2u22z,2uihl,2uyz3,2vfkd,2vwae,2wd5i,2wu5y,2xbbk,2xsll,2y9ze,2yrfi,2z8ww,2zqdp,307sz,30p4w,316cz,31nfx,324dv,32l6b,331u1,33id9,33ytb,34f6w,34vjq,35bwn,35sbf,368ss,36pe8,37642,37mza,383zm,38l57,392f6,39jsw,3a191,3aiq9,3b077,3bhm9,3byyf,3cg6a,3cx9j,3de79,3duzz,3ebni,3es6z,3f8mt,3fp0o,3g5d9,3glqg,3h24y,3himk,3hz7r,3ifxu,3iwst,3jdtc,3juyp,3kc8v,3ktme,3lb2n,3lsjt,3ma0t,3mrfw,3n8s1,3nq01,3o736,3oo13,3p4tm,3plhb,3q20k,3qigk,3qyu5,3rf6w,3rvjt,3sbyi,3ssfw,3t919,3tpr5,3u6mc,3unmo,3v4sb,3vm29,3w3g3,3wkw5,3x2dl,3xjud,3y19p,3yilp,3yztu,3zgww,3zxuv,40ene,40vb3,41buc,41sab,428nx,42p0m,435dj,43ls7,4429l,44iux,44zku,45gg0,45xgf,46ely,46vw2,47d9p,47upy,48c73,48to4,49b34,49sfc,4a9n6,4aqqh,4b7o7,4bogz,4c54i,4clnz,4d23t,4dihn,4dyu7,4ef7c,4evlt,4fc3e,4fsok,4g9en,4gq9m,4h7a5,4hofk,4i5pq,4in3c,4j4jj,4jm0r,4k3hn,4kkwt,4l28u,4ljgx,4m0jy,4mhhz,4myai,4neyb,4nvhl,4obxp,4osba,4p8o4,4pp10,4q5fq,4qlwz,4r2id,4rj83,4s03a,4sh3h,4sy93,4tfiz,4twwt,4uecu,4uvu8,4vdb3,4vuqc,4wc2f,4wtai,4xado,4xrbl,4y84a,4yory,4z5bd,4zlrc,50254,50ihs,50yuu,51f9e,51vqu,52cc1,52t1z,539wy,53qxc,5482p,54pcu,556qd,55o6o,565nt,56n4x,574jz,57lw9,58345,58k7f,59158,59hxx,59yli,5af4y,5avku,5bbym,5bsba,5c8od,5cp2y,5d5kh,5dm5p,5e2vp,5ejqq,5f0r5,5fhwm,5fz6n,5ggkb,5gy0e,5hfhq,5hwyk,5iedu,5ivpu,5jcy0,5ju10,5kaz2,5krrk,5l8fd,5loyl,5m5ep,5mlsa,5n255,5nii1,5nywt,5ofe5,5ovzl,5pcpe,5ptkl,5qaku,5qrqe,5r90a,5rqdz,5s7tz,5spb8,5t6s3,5to77,5u5jd,5umrb,5v3um,5vksg,5w1l9,5wi8v,5wyse,5xf8a,5xvm5,5ybyr,5ysbw,5z8qf,5zp7z,605t5,60mj7,613e5,61ken,621jy,62iu3,6307l,63hnu,63z4x,64glx,64y0y,65fd5,65wl4,66doc,66um9,67bey,67s2o,688m1,68p22,695fr,69lsh,6a25g,6aik2,6az1h,6bfmr,6bwcn,6cd7r,6cu83,6dbdn,6dsnm,6ea1f,6erhg,6f8yv,6fqfn,6g7uy,6gp6x,6h6f3,6hni4,6i4g5,6il8p,6j1wh,6jifs,6jyvv,6kf9h,6kvma,6lbz7,6lsdw,6m8v8,6mpgl,6n66f,6nn1l,6o41w,6ol7g,6p2hh,6pjv5,6q1bc,6qisj,6r09i,6rhok,6rz0r,6sg8m,6sxbw,6te9n,6tv2e,6ubpy,6us9h,6v8pc,6vp38,6w5ft,6wlt0,6x27i,6xip4,6xza9,6yg0c,6ywva,6zdvs,6zv15,70cba,70tou,71b53,71sm9,72a38,72rid,738ug,73q2i,7475m,74o3l,754w5,75ljx,76237,76ija,76ywx,77f9q,77vmn,78c1c,78sio,79941,79ptt,7a6oy,7anp5,7b4uq,7bm4l,7c3if,7ckyf,7d2fv,7djwp,7e1c1,7eio4,7ezw9,7fgzg,7fxxg,7geq3,7gvdt,7hbx6,7hsd5,7i8qu,7ip3i,7j5gh,7jlv2,7k2cg,7kixp,7kznk,7lgil,7lxiz,7meoe,7mvyh,7ndc1,7nusb,7oc9h,7otqm,7pb5o,7psi0,7q9py,7qqtb,7r7r4,7rojx,7s57h,7slqy,7t26t,7tikl,7tyx5,7ufa8,7uvop,7vc67,7vsrc,7w9hc,7wqca,7x7cr,7xoi6,7y5s9,7yn5w,7z4m2,7zm3d,803k9,80kzj,812bl,81jjs,820mv,82hkz,82ydj,83f1e,83vkn,84c0s,84sed,858r7,85p41,865iq,86lzz,872lc,87jb1,88066,88h6c,88ybw,89flr,89wzi,8aefi,8avwu,8bddp,8busw,8cc52,8ctd4,8dagf,8dred,8e876,8eouw,8f5eg,8fluf,8g289,8gikx,8gyy0,8hfci,8hvty,8icf2,8it4z,8j9zu,8jr08,8k85h,8kpfk,8l6t0,8lo9a,8m5qe,8mn7h,8n4mj,8nlyu,8o36t,8oka5,8p183,8pi0v,8pyol,8qf82,8qvo2,8rc1u,8rsej,8s8rk,8sp64,8t5nj,8tm8p,8u2yk,8ujti,8v0ts,8vhz7,8vz94,8wgmt,8wy2u,8xfk8,8xx12,8yegf,8yvsh,8zd0q,8zu3t,90b1y,90rui,918ie,91p1o,925ht,92lvg,9328a,93il6,93yzx,94fh7,94w2k,95csb,95tnf,96anm,96rt4,9792z,97qgm,987wo,98pdw,996ut,99o9x,9a5m5,9amu4,9b3xg,9bkvb,9c1o5,9cibr,9cyvc,9dfb9,9dvp5,9ec1r,9esex,9f8tf,9fpb0,9g5w4,9gmm6,9h3h1,9hkhi,9i1mr,9iiwu,9j0aa,9jhqh,9jz7k,9kgoi,9ky3l,9lffr,9lwnt,9mdr0,9mup2,9nbhr,9ns5k,9o8oz,9op52,9p5ir,9plvj,9q28h,9qin5,9qz4g,9rfpq,9rwfi,9sdak,9suas,9tbga,9tsq3,9ua3u,9urjs,9v916,9vqhx,9w7x9,9wp9a,9x6hh,9xnkn,9y4ir,9ylbf,9z1za,9ziip,9zyys,a0fci,a0vp9,a1c27,a1sgt,a28y5,a2pjd,a3696,a3n46,a444g,a4l9v,a52jv,a5jxg,a61dn,a6ius,a70bu,a7hqw,a7z37,a8gb3,a8xeg,a9eca,a9v54,aabsq,aasca,ab8s7,abp62,ac5in,aclvt,ad2a9,adirs,adzcw,aeg2v,aewxr,afdy6,afv3i,agcdl,agtr5,ahb7c,ahsok,aia5h,airkp,aj8ws,ajq4x,ak781,ako63,al4yo,allmi,am25t,amilz,amyzm,anfch,anvpd,aoc43,aosld,ap96q,appwf,aq6rj,aqnro,ar4x7,arm6z,as3kp,asl0o,at2i0,atjyu,au1e4,auiq8,auzyc,avh1l,avxzl,awesc,awvg3,axbzk,axsfk,ay8td,ayp62,az5j4,azlxp,b02f4,b0j0a,b0zq6,b1gl2,b1xle,b2eqo,b2w0p,b3de6,b3uue,b4cbh,b4tsl,b5b7o,b5sk0,b69s0,b6qve,b77tb,b7om5,b859t,b8ltb,b9299,b9in1,b9yzn,bafco,bavr5,bbc8l,bbstp,bc9jl,bcqei,bd7eu,bdok8,be5u7,ben7u,bf4nx,bfm5a,bg3m6,bgl1j,bh2dm,bhjlx,bi0p2,bihn9,biyfu,bjf3r,bjvn1,bkc36,bksgr,bl8tk,blp6d,bm5l2,bmm29,bn2nk,bnjd9,bo08d,boh8j,boye2,bpfnx,bpx1n,bqeho,bqvyy,brdfv,bruv2,bsc7a,bstfc,btaip,btrgn,bu89i,buox7,bv5gs,bvlwq,bw2am,bwin7,bwz0b,bxfer,bxvw7,bycha,byt77,bza20,bzr2f,c087n,c0phq,c16v7,c1obf,c25sj,c2n9l,c34op,c3m0y,c4390,c4kcc,c51ae,c5i36,c5yr1,c6fai,c6vqm,c7c4d,c7sh4,c88u3,c8p8n,c95px,c9mb2,ca30s,cajvp,cb0vv,cbi19,cbzb2,ccgor,ccy4r,cdfm6,cdx30,ceeif,cevuj,cfd2u,cfu61,cgb49,cgrwy,ch8kv,chp4a,ci5kh,cily6,cj2az,cjinw,cjz2j,ckfjr,ckw4z,clcun,cltpm,cmapr,cmrv4,cn94z,cnqik,co7yo,copfw,cp6wy,cpoc4,cq5oh,cqmwh,cr3zy,crkxu,cs1qr,csief,csyy1,ctfdy,ctvrv,cuc4g,cushm,cv8w2,cvpdl,cw5ym,cwmol,cx3jd,cxkjr,cy1oy,cyiyz,cz0cf,czhsl,czz9r,d0gqq,d0y5y,d1fi5,d1wqc,d2dtl,d2urq,d3bkf,d3s8c,d48rq,d4p7w,d55ll,d5lyf,d62bc,d6iq1,d6z7a,d7fsl,d7wia,d8ddb,d8udf,d9biv,d9ssk,daa68,darm4,db93g,dbqk7,dc7zi,dcpbm,dd6ju,ddnn4,de4la,dele3,df21z,dfili,dfz1n,dgfff,dgvs7,dhc57,dhsjs,di914,dipma,dj6c3,djn6z,dk478,dklch,dl2mf,dljzv,dm1g0,dmix3,dn0e4,dnht6,dnz5j,dogdj,doxgz,dpeey,dpv7w,dqbvn,dqsfa,dr8v9,drp95,ds5lr,dslyv,dt2db,dtiur,dtzfs,dug5o,dux0i,dve0t,dvv63,dwcg2,dwttn,dxb9q,dxsr0,dya7w,dyrn7,dz8za,dzq7j,e07aq,e0o8x,e151k,e1lpj,e228w,e2ip4,e2z2r,e3ffn,e3vsi,e4c78,e4sof,e599q,e5pze,e66ug,e6nuj,e7501,e7m9s,e83ni,e8l3g,e92kr,e9k1m,ea1gt,eaisz,eb012,ebh4d,eby2d,ecev7,ecviy,edc2j,edsik,ee8wg,eep94,ef5m9,efm0s,eg2i8,egj3c,egzt8,ehgo2,ehxoe,eietm,eiw3m,ejdh1,ejux8,ekceb,ektvd,elbaf,elsmq,em9ur,emqy5,en7w5,enooz,eo5cr,eolwa,ep2cc,epiq5,epz2u,eqffw,eqvuf,ercbs,ersww,es9mp,esqhk,et7hr,eton3,eu5wx,eunak,ev4qj,evm7w,ew3or,ewl45,ex2g9,exjol,ey0rt,eyhq2,eyyiq,ezf6p,ezvq2,f0c68,f0sjv,f18wo,f1p9j,f25o6,f2m5d,f32qm,f3jg9,f40b9,f4hbd,f4ygs,f5fql,f5x48,f6eka,f6w1j,f7dij,f7uxq,f8ca2,f8ti5,f9alm,f9rjk,fa8ci,fap07,fb5jt,fblzq,fc2dl,fciq5,fcz39,fdfhn,fdvz3,feck3,feta0,ffa4s,ffr55,fg8ad,fgpkf,fh6xv,fhoe3,fi5v8,finc9,fj4rf,fjm3o,fk3bu,fkkf6,fl1db,fli63,flyu0,fmfdg,fmvtm,fnc7b,fnsk3,fo8x0,fopbl,fp5st,fpmdz,fq33n,fqjyk,fr0yn,fri41,frzdr,fsgrf,fsy7c,ftfop,ftx5i,fuekv,fuvwz,fvd5a,fvu8k,fwb6s,fwrzl,fx8nk,fxp72,fy5n9,fym11,fz2du,fziqs,fzz5d,g0fmm,g0w7r,g1cxe,g1ts9,g2asc,g2rxl,g397f,g3qkw,g4811,g4pi6,g56z9,g5oee,g65qs,g6myu,g742d,g7l0d,g81tc,g8ih3,g8z0r,g9fgr,g9vuo,gac7a,gaske,gb8yt,gbpg8,gc617,gcmr1,gd3lr,gdkm0,ge1r6,gej14,gf0ek,gfhup,gfzbx,gggsw,ggy87,ghfkf,ghwsq,gidw0,giuu9,gjbmy,gjsay,gk8uc,gkpak,gl5o7,glm12,gm2dx,gmism,gmz9t,gnfv3,gnwkp,godfp,goufq,gpbl4,gpsut,gqa8g,gqroc,gr95n,grqmg,gs81r,gspdx,gt6m5,gtnpi,gu4nn,gulgi,gv24d,gviny,gvz41,gwfhw,gwvum,gxc7n,gxsm7,gy93k,gypoo,gz6eh,gzn9b,h049k,h0leq,h12oo,h1k21,h21i6,h2iz7,h30g9,h3hvb,h3z7o,h4gfq,h4xj8,h5eha,h5va9,h6by3,h6shq,h78xs,h7pbo,h85oc,h8m1e,h92fu,h9ix7,h9zi7,hag7z,hax2r,hbe2y,hbv86,hcci1,hctvk,hdbbk,hdssu,hea9p,herp2,hf917,hfq9k,hg7ct,hgob4,hh53v,hhlry,hi2bd,hiirn,hiz5b,hjfi7,hjvv1,hkc9p,hksqt,hl9c1,hlq1l,hm6wk,hmnwk,hn51y,hnmbp,ho3pc,hol5c,hp2mm,hpk3k,hq1it,hqiv3,hr037,hrh6n,hry4o,hsexn,hsvle,htc52,htsl2,hu8z0,hupbn,hv5or,hvm37,hw2km,hwj5m,hwzvg,hxgq7,hxxqh,hyevm,hyw5m,hzdj1,hzuz9,i0cgc,i0txf,i1bck,i1sow,i29x0,i2r0e,i37yi,i3orc,i45f8,i4lyr,i52ew,i5isp,i5z5h,i6fih,i6vx1,i7cec,i7szh,i89p5,i8qk0,i97k3,i9opd,ia5z3,ianco,ib4sl,ibm9x,ic3qq,icl65,id2ia,idjqn,ie0tx,iehs7,ieykz,iff90,ifvsh,igc8q,igsmg,ih8zb,ihpc7,ii5qu,iim82,ij2t9,ijjiv,ik0dr,ikhds,ikyj2,ilfsu,ilx6c,imeme,imw3k,indkl,inuzs,iocc8,iotkc,ipanw,iprly,iq8ez,iqp2q,ir5mf,irm2e,is2ga,isisv,isz5y,itfkb,itw1q,iucmo,iutci,iva77,ivr7i,iw8cm,iwpml,ix700,ixog6,iy5xd,iyned,iz4to,izm5y,j03e9,j0khn,j11fx,j1i8q,j1ywq,j2fg6,j2vwe,j3ca2,j3smv,j48zp,j4peb,j55vh,j5mgn,j6368,j6k16,j7117,j7i6l,j7zga,j8gty,j8y9u,j9fr7,j9x80,jaend,javzj,jbd7t,jbub6,jcb9f,jcs2b,jd8qa,jdp9w,je5q2,jem3w,jf2gn,jfitm,jfz85,jgfpf,jgwah,jhd06,jhtuy,jiav3,jis0a,jj9a5,jjqnk,jk83p,jkpkr,jl71u,jlogy,jm5td,jmn1g,jn450,jnl33,jo1w5,joijz,joz3q,jpfjs,jpvxr,jqcae,jqsni,jr91w,jrpj9,js645,jsmtw,jt3oj,jtkoo,ju1ts,juj3m,jv0h2,jvhx4,jvzee,jwgvb,jwyap,jxfmy,jxwvc,jydyn,jyux0,jzbpt,jzsdw,k08xe,k0pdp,k15re,k1m4a,k22h5,k2ivt,k2zcx,k3fy4,k3wnm,k4dii,k4uif,k5bnr,k5sxe,k6ab0,k6rqx,k7988,k7qp5,k884g,k8pgr,k96p0,k9nsh,ka4qm,kaljl,kb27f,kbir3,kbz75,kcfl2,kcvxq,kdcat,kdspa,ke96o,keprp,kf6hh,kfnc7,kg4ce,kglhi,kh2re,khk4q,ki1kv,kij1x,kj0j0,kjhy4,kjzai,kkgin,kkxm6,klekb,klvda,kmc16,kmskt,kn90x,knpes,ko5ri,kom4k,kp2j2,kpj0d,kpzlf,kqgb4,kqx5w,kre5z,krvb7,ksckw,kstye,ktbe9,ktsvj,kuacb,kurrp,kv93u,kvqc8,kw7fj,kwodx,kx56r,kxluw,ky2ee,kyiuq,kyz8g,kzflc,kzvy7,l0ccv,l0su0,l19f6,l1q4p,l26zl,l2nzj,l354u,l3mei,l43s0,l4l7z,l52p5,l5k64,l61lb,l6ixo,l705u,l7h9e,l7y7h,l8f0k,l8voe,l9c85,l9so6,la924,lapeq,lb5ru,lbm67,lc2nl,lcj8h,lczya,ldgsw,ldxt5,leey7,lew86,lfdlj,lfv1p,lgciu,lgtzv,lhbf3,lhsrf,li9zn,lir32,lj81b,ljou6,lk5i6,lkm1p,ll2hx,llivo,llz8h,lmfle,lmvzz,lnch7,lnt2b,lo9rw,loqmr,lp7mr,lpos2,lq61q,lqnfc,lr4v7,lrmck,ls3tc,lsl8q,lt2kv,ltjt7,lu0wj,luhus,luynn,lvfbn,lvvv7,lwcbf,lwsp8,lx922,lxpf0,ly5tm,lymau,lz2vy,lzjlk,m00gd,m0hgf,m0ylm,m1fve,m1x8s,m2eov,m2w5z,m3dn1,m3v26,m4cem,m4tmq,m5aqb,m5roe,m68hh,m6p5a,m75p1,m7m51,m82j0,m8ivm,m8z8p,m9fn2,m9w4f,macpb,matf2,mba9o,mbr9u,mc8ew,mcpor,md725,mdoi7,me5zf,mengf,mf4vs,mfm83,mg3gi,mgkjx,mh1ia,mhib5,mhyz8,mifiq,mivyz,mjcco,mjspi,mk92b,mkpgw,ml5xz,mlmj4,mm38l,mmk3g,mn13d,mni8p,mnzib,mogvy,moybu,mpft7,mpxa2,mqeph,mqw1r,mrda3,mrudl,msbbu,mss4t,mt8sr,mtpcf,mu5sj,mum6d,mv2j2,mviw1,mvzag,mwfrq,mwwcp,mxd2d,mxtx2,myax7,mys2a,mz9c6,mzqpj,n085p,n0pmr,n173w,n1oj1,n25vh,n2n3n,n3479,n3l5f,n41yi,n4imf,n4z66,n5fmb,n5w08,n6ccw,n6spy,n794c,n7plm,n866j,n8mw6,n93qt,n9kqu,na1vy,naj5o,nb0j3,nbhz1,nbzgb,ncgx6,ncycl,ndfot,ndwx9,nee0n,neuz3,nfbrz,nfsg6,ng8zq,ngpg4,nh5tw,nhm6t,ni2jo,niiyb,nizfe,njg0i,njwpx,nkdkq,nkukj,nlbpr,nlszb,nmacu,nmrsq,nn99z,nnqqy,no869,nopin,np6qx,npnuj,nq4sq,nqllu,nr29r,nritj,nrz9m,nsfnl,nsw09,ntcdd,ntsrr,nu994,nupu0,nv6jp,nvnea,nw4ef,nwlje,nx2t9,nxk6j,ny1mo,nyj3r,nz0ku,nzi02,nzzci,o0gks,o0xoc,o1emm,o1vfm,o2c3m,o2sna,o393h,o3phb,o45u3,o4m72,o52lm,o5j2v,o5znw,o6gdj,o6x8a,o7e89,o7vdg,o8cn2,o8u0k,o9bge,o9sxo,oaaeg,oartu,ob960,obqeg,oc7ht,ocog8,od595,odlxa,oe2gv,oeix7,oezaz,offnv,ofw0s,ogcff,ogswl,oh9hq,ohq79,oi723,oio22,oj579,ojmgx,ok3ub,oklaa,ol2rd,olk8c,om1nh,omizx,on083,onhbq,ony9v,oof32,oovqy,opcat,opsqw,oq94x,oqphj,or5uo,orm90,os2qd,osjb8,ot00y,otgvi,otxvn,ouf0n,ouwai,ovdnt,ovv3x,owcl1,owu21,oxbhb,oxstn,oya20,oyr5h,oz83u,ozows,p05kx,p0m4i,p12ku,p1iym,p1zbh,p2fod,p2w2x,p3ck2,p3t55,p49um,p4qpf,p57pb,p5ouk,p6646,p6nhs,p74xn,p7mf0,p83vu,p8lb8,p92ng,p9jvt,pa0z8,pahxj,payqh,pbfei,pbvy5,pcced,pcss8,pd951,pdpi0,pe5wj,pemds,pf2yt,pfjof,pg0j5,pghj7,pgyob,phfy4,phxbh,pierl,piw8o,pjdps,pjv4x,pkche,pktpj,plat5,plrr9,pm8kd,pmp88,pn5s0,pnm84,po2m3,poiyr,pozbv,ppfq9,ppw7m,pqcsi,pqti7,pract,prrcv,ps8hw,psprn,pt750,ptokz,pu627,punj3,pv4yi,pvmar,pw3j8,pwkmm,px1l2,pxidy,pxz24,pyfln,pyw20,pzcfq,pzssn,q095h,q0pk4,q1617,q1mmb,q23br,q2k6k,q316e,q3ibn,q3zl6,q4gyp,q4yel,q5fvv,q5xcs,q6es6,q6w4j,q7dcw,q7ugi,q8ber,q8s7u,q98vt,q9pfj,qa5vm,qam9i,qb2m5,qbiz5,qbzdj,qcfus,qcwfo,qdd5c,qdtzy,qeb02,qes53,qf9ex,qfqs8,qg88e,qgpph,qh76m,qholu,qi5yc,qin6m,qj4a9,qjl8j,qk21m,qkipm,qkz9b,qlfpg,qlw3b,qmcfz,qmssy,qn97c,qnpok,qo69h,qomz2,qp3tq,qpktq,qq1yv,qqj8j,qr0m0,qri1w,qrzj7,qsh01,qsyfg,qtfro,qtx05,que3k,quv21,qvbuy,qvsj6,qw92r,qwpj5,qx5ww,qxm9s,qy2mn,qyj18,qyzia,qzg3c,qzwsr,r0dni,r0unc,r1bsj,r1t24,r2afk,r2rvi,r39cp,r3qto,r488y,r4ple,r56tn,r5nxb,r64vj,r6loq,r72cp,r7iwk,r7zcp,r8fqq,r8w3d,r9cgg,r9sus,ra9c2,rapwu,rb6mg,rbngw,rc4gx,rcllt,rd2vm,rdk8v,re1oz,rej63,rf0n6,rfi2h,rfzey,rggnc,rgxqx,rhepc,rhvid,ric6i,risq6,rj96g,rjpka,rk5x4,rkma1,rl2oj,rlj5o,rlzqn,rmgg3,rmxas,rneal,rnvfq,rocp9,rou2r,rpbik,rpszx,rqagr,rqrw9,rr98i,rrqh0,rs7kh,rsoix,rt5bw,rtm01,ru2jo,ruizz,ruzds,rvfqm,rvw3j,rwci3,rwsz9,rx9ka,rxq9s,ry74i,ryo4f,rz59i,rzmj6,s03wh,s0lch,s12tj,s1kal,s21ps,s2j2a,s30ai,s3he8,s3ycf,s4f5n,s4vtm,s5cdh,s5stl,s697m,s6pk9,s75xe,s7mbq,s82t2,s8jdv,s903j,s9gy1,s9xy3,saf30,sawcp,sbdpy,sbv5x,sccn0,scu3y,sdbj9,sdsvl,sea41,ser7k,sf862,sfoz2,sg5nc,sgm6z,sh2ne,shj17,shze4,sifqz,siw5l,sjcmm,sjt7p,sk9x2,skqrt,sl7rk,slowr,sm668,smnjq,sn4zj,snmgt,so3xn,sold1,sp2pd,spjxr,sq11c,sqhzp,sqyst,srfgw,srw0o,sscgw,sssuu,st97l,stpkl,su5z0,sumg8,sv314,svjqo,sw0l9,swhl9,swyq9,sxg00,sxxda,syete,sywag,szdrl,szv6s,t0cja,t0tri,t1av7,t1rtf,t28ml,t2pal,t35ue,t3mak,t42oj,t4j19,t4zeb,t5fsp,t5w9z,t6cuv,t6tkh,t7af1,t7rf1,t88k2,t8ptq,t9773,t9on0,ta648,tanl3,tb50i,tbmcq,tc3l8,tckom,td1n4,tdig1,tdz4a,tefnv,tew4a,tfci2,tfsv0,tg97w,tgpmj,th63m,thmoq,ti3e4,tik8w,tj18o,tjidv,tjznd,tkh0t,tkygo,tlfxw,tlxet,tmeu5,tmw6k,tndew,tnuik,tobgu,tosa0,tp8y0,tpphu,tq5xz,tqmbz,tr2om,trj1p,trzg1,tsfxb,tswi4,ttd7r,ttu28,tub29,tus76,tv9gy,tvqu6,tw8aa,twprd,tx78i,txons,ty60b,tyn8o,tz4cd,tzlar,u023w,u0is0,u0zbq,u1fry,u1w5t,u2cik,u2svh,u399w,u3pr1,u46by,u4n1f,u53w2,u5kvy,u6212,u6jan,u70o5,u7i40,u7zlc,u8h27,u8yhp,u9ftz,u9x2j,uae60,uav4j,ubbxj,ubslr,uc95e,ucplq,ud5zi,udmcd,ue2p7,uej3q,uezks,ufg5s,ufwv7,ugdpw,ugupr,uhbuv,uht4i,uiahx,uirxw,uj9f1,ujqw3,uk8bc,ukpnv,ul6w5,ulnzw,um4y5,umlrf,un2ff,unizc,unzfh,uoftj,uow66,upcja,upsxl,uq9ev,uqpzl,ur6p6,urnjl,us4jl,uslof,ut2y5,utkbd,uu1rf,uuj8i,uv0pk,uvi4w,uvzhb,uwgps,uwxte,uxerw,uxvkz,uyc99,uyssz,uz99e,uzpn9,v0605,v0md1,v12rl,v1j8n,v1ztm,v2giy,v2xdl,v3eda,v3vid,v4crs,v4u59,v5bl1,v5t2d,v6aj8,v6ryq,v79b3,v7qjm,v87n8,v8olp,v95et,v9m2y,va2mp,vaj30,vazgw,vbftp,vbw6n,vccl4,vct29,vd9n6,vdqcn,ve778,veo74,vf5c2,vfmlp,vg3yy,vglf0,vh2w2,vhkd7,vi1sf,vij51,vj0db,vjhh4,vjyfe,vkf8o,vkvwo,vlcgk,vlswp,vm9aq,vmpne,vn60h,vnmet,vo2w4,vojgx,vp06j,vph11,vpy10,vqf5x,vqwfk,vrdsu,vrv8q,vscpv,vsu6q,vtbm4,vtsyf,vua6y,vurah,vv891,vvp22,vw5qd,vwma0,vx2qh,vxj4a,vxzh7,vyfu2,vyw8o,vzcpp,vztar,w0a04,w0quu,w17ul,w1ozq,w2696,w2nml,w352d,w3mjk,w440f,w4lfr,w52s5,w5k0j,w6148,w6i2m,w6yvu,w7fjy,w7w3u,w8ck3,w8sy3,w99as,w9pnt,wa626,wamjd,wb346,wbjto,wc0o5,wcho3,wcysy,wdg2p,wdxfw,weevz,wewd0,wfdu4,wfv9c,wgclw,wgtu8,whaxz,whrwd,wi8pl,wipdp,wj5xj,wjmdt,wk2rs,wkj4j,wkzhi,wlfvw,wlwd2,wmcxw,wmtnc,wnahv,wnrhq,wo8mq,wopwb,wp79q,wpopl,wq66v,wqnnq,wr538,wrmfh,ws3o1,wskri,wt1q1,wtij1,wtz7b,wufqy,wuw7d,wvcl6,wvsy3,ww9ay,wwppj,wx66k,wxmrl,wy3gy,wykbm,wz1bd,wzigh,wzzq0,x0h3e,x0yja,x1g0h,x1xhh,x2ewr,x2w99,x3dhk,x3ulb,x4bjl,x4scu,x590u,x5pkr,x660x,x6mez,x72rn,x7j4r,x7zj3,x8g0d,x8wl4,x9dap,x9u53,xab52,xas9u,xb9jj,xbqwp,xc8cq,xcptr,xd7au,xdoq5,xe62n,xenb3,xf4es,xflda,xg26f,xgiun,xgzee,xhfur,xhw8m,xiclg,xisyd,xj9cu,xjptx,xk6eu,xkn47,xl3yt,xlkyj,xm23k,xmjd0,xn0qf,xni66,xnzni,xoh4c,xoyjv,xpfw8,xpx4u,xqe8f,xqv70,xrc03,xrsoc,xs982,xspoe,xt628,xtmf1,xu2rw,xuj6c,xuzne,xvg8b,xvwxo,xwdsa,xwus3,xxbx3,xxt6p,xyak0,xyrzz,xz9h3,xzqy7,y08dg,y0pq2,y16ye,y1o29,y250l,y2ltx,y32hz,y3j1w,y3zi2,y4fw4,y4w8q,y5clt,y5t02,y69hb,y6q20,y76rk,y7nly,y84lx,y8lqr,y930f,y9kdn,ya1tm,yajaq,yb0ro,ybi71,ybzjf,ycgry,ycxvj,ydeu4,ydvn8,yecbk,yesvb,yf9bs,yfppn,yg62l,ygmfg,yh2u0,yhjaz,yhzvy,yigl8,yixfu,yjefi,yjvkk,ykcty,yku7e,ylbn4,ylt4e,ymal9,yms0p,yn9d3,ynqll,yo7p9,yoonr,yp5gz,ypm57,yq2p3,yqj5f,yqzje,yrfw7,yrw97,yscnl,yst4p,yt9pi,ytqex,yu79c,yuo95,yv5dz,yvmnl,yw40r,ywlgs,yx2xu,yxkf0,yy1ua,yyj6x,yz0fa,yzhj5,yzyhj,z0fav,z0vyz,z1ciw,z1sz5,z29d6,z2ppw,z362y,z3mha,z42yh,z4jj9,z508q,z5h36,z5y30,z6f7w,z6whf,z7duq,z7vak,z8crs,z8u8o,z9bo6,z9t0j,zaa95,zarcp,zb8bc,zbp4d,zc5sq,zcmce,zd2sv,zdj6o,zdzjm,zefwg,zewb1,zfcs2,zftd3,zga2e,zgqx2,zh7wr,zhp1u,zi6ba,zinon,zj54g,zjmlm,zk42k,zklhw,zl2ud,zlk2s,zm16k,zmi4z,zmyya,znfme,znw6c,zocml,zot0n,zp9dc,zppqf,zq64r,zqmlz,zr36q,zrjw9,zs0qm,zshqj,zsyvb,ztg4z,ztxi3,zuey3,zuwf3,zvdw6,zvvbf,zwcny,zwtwd,zxb05,zxryo,zy8rx,zypg7,zz602,zzmgg,1002uf,100j78,100zk7,101fym,101wfq,102d0k,102tpx,103akf,103rk6,1048p4,104pyl,1057by,105orq,106690,106npv,10755e,107mhp,1083qc,108ktx,1091sj,109iln,109z9z,10aftq,10awa6,10bco0,10bt0x,10c9dr,10cpsa,10d69a,10dmu7,10e3ji,10eke3,10f1dt,10fiiu,10fzsc,10gh5o,10gylm,10hg2s,10hxju,10iez5,10iwbr,10jdk3,10junx,10kbm9,10ksfl,10l93o,10lpnm,10m63t,10mmhw,10n2uk,10nj7o,10nzly,10og38,10ownx,10pddh,10pu7t,10qb7r,10qscj,10r9m7,10rqzd,10s8fc,10spwf,10t7df,10toss,10u658,10undq,10v4he,10vlfy,10w293,10wixe,10wzh5,10xfxl,10xwbg,10ycod,10yt19,10z9ft,10zpwu,1106hs,110n73,11141p,111l1c,11226d,112jfr,1130t5,113i8v,113zq6,114h70,114ymj,115fyw,115x7i,116eb6,116v9r,117c2y,117sr7,1189b1,118prd,11965a,119mi3,11a2uz,11aj9e,11azqg,11bgba,11bx0m,11cdv3,11cuuv,11dbzq,11dt9b,11eami,11es2i,11f9jk,11fr0q,11g8g1,11gpsq,11h715,11ho52,11i53h,11ilww,11j2l0,11jj4z,11jzl7,11kfz8,11kwbu,11lcov,11lt34,11m9k9,11mq4x,11n6ue,11nnor,11o4om,11oltg,11p331,11pkgb,11q1w8,11qjde,11r0ud,11ri9u,11rzm9,11sguw,11sxyj,11tex7,11tvqc,11uceq,11usyg,11v9ey,11vpsr,11w65n,11wmig,11x2wz,11xjdw,11xzyu,11ygo1,11yxin,11zei9,11zvnb,120cwp,120ua4,121bpw,121t75,122ao2,122s3i,1239fz,123qoh,1247s9,124oqr,1255k3,125m8b,1262sa,126j8l,126zmn,127fze,127wcf,128cqr,128t7v,1299sk,129qhx,12a7c8,12aoc0,12b5gq,12bmqb,12c43e,12clje,12d30e,12dkhj,12e1wt,12ej9g,12f0hw,12fhls,12fyka,12gfdo,12gw1x,12hclw,12ht2a,12i9gc,12ipt5,12j666,12jmkj,12k31m,12kjmc,12l0bo,12lh61,12ly5q,12mfaj,12mwjx,12ndx6,12nvcy,12ocu7,12oub2,12pbqn,12pt31,12qabr,12qrfe,12r8e4,12rp79,12s5vo,12smff,12t2vx,12tj9r,12tzmp,12ufzj,12uwe3,12vcv1,12vtfz,12wa56,12wqzq,12x7zc,12xp4a,12y6do,12ynqy,12z56r,12zmnw,13044w,130lk9,1312wv,131k5b,132198,132i7o,132z13,133fp8,133w98,134cph,134t3l,1359g9,135ptc,13667m,136mov,13739j,137jz1,1380td,138ht8,138yxx,139g7j,139xkl,13af0i,13awhh,13bdyh,13bvds,13ccqa,13ctys,13db2j,13ds15,13e8uf,13epis,13f62o,13fmj5,13g2x3,13gj9z,13gzmx,13hg1e,13hwig,13id3b,13itsm,13jan4,13jrmr,13k8rp,13kq11,13l7ec,13lou1,13m6b9,13mns1,13n57j,13nmjv,13o3sh,13okw5,13p1ut,13pio2,13pzcg,13qfwb,13qwct,13rcqq,13rt3m,13s9gi,13spuy,13t6bx,13tmws,13u3m1,13ukgh,13v1g6,13vil1,13vzui,13wh7q,13wynn,13xg4p,13xxlt,13yf13,13ywdq,13zdm4,13zuq2,140boh,140shx,141963,141pq4,14266e,142mki,1432x7,143jaa,143zoj,144g5q,144wqd,145dft,145ua3,146b9x,146seo,1479oa,147r1g,1488he,148pyi,1497fi,149oux,14a67d,14anfy,14b4jl,14bli9,14c2bd,14cizr,14czji,14dg01,14dwdw,14ecqu,14et3p,14f9i9,14fpz8,14g6k5,14gn9e,14h43y,14hl3j,14i28k,14ijhw,14j0va,14jib0,14jzsa,14kh96,14kyon,14lg13,14lx9n,14mede,14mvby,14nc58,14nsth,14o9dd,14optq,14p67q,14pmkj,14q2xi,14qjbw,14qzt0,14rgdr,14rx34,14sdxg,14sux7,14tc1y,14ttbh,14uaok,14us4j,14v9lj,14vr2p,14w8hz,14wpup,14x735,14xo73,14y55l,14ylz1,14z2n9,14zj79,14zznk,150g1m,150web,151crc,151t5n,1529mr,152q7f,1536wt,153nr4,1544qv,154lvn,155354,155kic,1561y5,156jfd,1570wb,157ibv,157zob,158gx2,158y0r,159ezj,159vsq,15ach6,15at0x,15b9hf,15bpv8,15c684,15cmkw,15d2zd,15djg8,15e014,15egqa,15exkt,15feke,15fvpe,15gcyr,15guc4,15hbrx,15ht95,15iaq5,15is5l,15j9i6,15jqqq,15k7un,15kot6,15l5mm,15lmau,15m2uv,15mjb5,15mzp8,15ng1x,15nwex,15oct6,15otaa,15p9ux,15pqkb,15q7ek,15qoed,15r5j2,15rmsn,15s45p,15sllp,15t32p,15tkjt,15u1z4,15ujbq,15v0k8,15vho4,15vymq,15wfg4,15ww4h,15xcog,15xt4w,15y9ix,15ypvs,15z68r,15zmn5,160346,160jow,1610e5,161h8i,161y84,162fcx,162wm9,163dzj,163vf8,164cwi,164udc,165bsx,165t5c,166ae2,166rhs,1678gk,167p9t,1685ya,168mi5,1692yp,169jcm,169zpk,16ag2f,16awgw,16bcxt,16btim,16ca7r,16cr26,16d81p,16dp6j,16e6fv,16ent3,16f58x,16fmq1,16g475,16glmi,16h2z8,16hk7r,16i1br,16iiaa,16iz3s,16jfs0,16jwc3,16kcse,16kt6j,16l9j7,16lpwb,16m6ak,16mmrq,16n3cb,16nk1r,16o0vy,16ohvq,16oz0d,16pg9x,16pxmz,16qf2w,16qwjx,16re0y,16rvgd,16scsx,16su1j,16tb5c,16ts41,16u8xb,16uplq,16v65l,16vmm4,16w301,16wjcy,16wzpu,16xg4c,16xwlb,16yd66,16ytve,16zapw,16zrpg,1708ue,170q3o,1717gz,171owm,1726dv,172nuo,1735a7,173mmm,1743v9,174kz1,1751xq,175ir2,175zfg,176fzf,176wfw,177ctw,177t6r,1789jp,178py3,1796f4,179mzv,17a3p4,17akjh,17b1j4,17binv,17bzxb,17chad,17cyq9,17dg78,17dxoc,17ef3l,17ewga,17fdoq,17fusq,17gbra,17gskt,17h993,17hpt8,17i69k,17imnq,17j30h,17jjdj,17jzrt,17kg8y,17kwtj,17ldiw,17lud4,17mbcu,17mshi,17n9qz,17nr43,17o8jx,17oq12,17p7i0,17poxi,17q69y,17qnio,17r4me,17rll5,17s2ed,17sj2v,17szmo,17tg39,17twh5,17ucu3,17ut6x,17v9lg,17vq2b,17w6n7,17wncb,17x46t,17xl6b,17y2b9,17yjkk,17z0xw,17zidm,17zzuv,180hbt,180yra,181g3t,181xce,182eg9,182vet,183c88,183swh,1849gh,184pwu,1856ax,185mno,18630q,186jf1,186zw5,187ggu,187x67,188e0g,188v07,189c4v,189ted,18aare,18as7c,18b9ob,18br5f,18c8kp,18cpxc,18d75u,18do9r,18e58b,18em1q,18f2q1,18fja1,18fzqg,18gg4i,18gwhb,18hcuc,18ht8p,18i9ps,18iqah,18j6zt,18jnu4,18k4tr,18klyj,18l37v,18lkl2,18m20s,18mjhz,18n0yu,18nief,18nzqu,18ogzm,18oy3c,18pf25,18pvve,18qcjw,18qt3p,18r9k9,18rpy4,18s6b1,18smnu,18t32b,18tjj6,18u040,18ugt4,18uxnk,18ven2,18vvrx,18wd19,18wuei,18xbua,18xtbg,18yash,18ys7x,18z9km,18zqt6,1907x7,190ovs,1915pb,191mdk,1922xn,192jdy,192zs1,193g4p,193whq,194cvw,194td0,1959xj,195qmw,1967h3,196ogv,1975lh,197mv2,198484,198lo3,199353,199km7,19a21k,19aje7,19b0ms,19bhqo,19bypd,19cfiq,19cw75,19dcr3,19dt7l,19e9lk,19epyf,19f6ba,19fmpo,19g36m,19gjrd,19h0gj,19hhax,19hyag,19iffb,19iwom,19je1x,19jvhm,19kcyw,19kufr,19lbvb,19lt7r,19magh,19mrk9,19n8j1,19npcc,19o60u,19omks,19p31c,19pjfb,19pzs8,19qg54,19qwjj,19rd0g,19rtl6,19saaa,19sr4l,19t843,19tp8s,19u6i4,19unv8,19v5b3,19vms4,19w499,19wlom,19x31d,19xk9w,19y1dy,19yicj,19yz64,19zfue,19zwek,1a0cux,1a0t94,1a19lu,1a1pyy,1a26d6,1a2mua,1a33et,1a3k45,1a40y9,1a4hxw,1a4z2g,1a5gbv,1a5xow,1a6f4r,1a6wlu,1a7e2v,1a7vie,1a8cuz,1a8u3q,1a9b7k,1a9s6e,1aa8zp,1aapo7,1ab683,1abmon,1ac32k,1acjfh,1aczsb,1adg6t,1adwno,1aed8i,1aetxm,1afas1,1afrrh,1ag8wc,1agq5k,1ah7iu,1ahoyi,1ai6fr,1ainwn,1aj5c7,1ajmoq,1ak3xg,1akl1d,1al203,1aliti,1alzhw,1amg1x,1amwic,1ancwe,1ant97,1ao9m5,1aoq0h,1ap6hi,1apn27,1aq3rh,1aqklq,1ar1ld,1ariq1,1arzzg,1ashcg,1asysb,1atg99,1atxqc,1auf5m,1auwib,1avdqt,1avuuv,1awbth,1awsn1,1ax9bf,1axpvj,1ay6bz,1aymq4,1az32w,1azjfy,1azzu8,1b0gbb,1b0wvx,1b1dl7,1b1uff,1b2bf2,1b2sjq,1b39t3,1b3r67,1b48lx,1b4q32,1b57jx,1b5ozg,1b66bw,1b6nkp,1b74og,1b7lnc,1b82go,1b8j59,1b8zp6,1b9g5t,1b9wjq,1bacwq,1bat9i,1bb9o0,1bbq4t,1bc6pm,1bcnen,1bd491,1bdl8g,1be2da,1bejmj,1bf0zs,1bfifi,1bfzwp,1bghdp,1bgyt6,1bhg5t,1bhxef,1bieif,1bivh2,1bjcam,1bjsyy,1bk9j3,1bkpzg,1bl6dm,1blmqc,1bm33e,1bmjhn,1bmzyp,1bngj9,1bnx8k,1boe2p,1bov2e,1bpc6z,1bptgh,1bqath,1bqs9g,1br9qg,1brr7l,1bs8mx,1bspzl,1bt786,1btoc4,1bu5as,1bum47,1bv2sm,1bvjcm,1bvzt3,1bwg75,1bwwk0,1bxcwz,1bxtbd,1by9sd,1byqd3,1bz72b,1bznwm,1c04w5,1c0m0x,1c13a7,1c1knf,1c2234,1c2jkd,1c3118,1c3igu,1c3zta,1c4h22,1c4y5u,1c5f4o,1c5vxz,1c6cmi,1c6t6f,1c79n0,1c7q0y,1c86dw,1c8mqr,1c9357,1c9jm3,1ca06v,1cagvy,1caxqb,1cbepr,1cbvuh,1ccd3r,1ccugv,1cdbwn,1cdtdp,1ceaus,1cesa7,1cf9my,1cfqvk,1cg7zn,1cgoya,1ch5rx,1chmg8,1ci30f,1cijgr,1cizuy,1cjg7m,1cjwkp,1ckcyw,1cktfz,1cla0h,1clqps,1cm7jw,1cmojk,1cn5o3,1cnmxk,1co4aj,1colqf,1cp37h,1cpkok,1cq241,1cqjgo,1cr0pf,1crhtd,1crys7,1csflm,1cswa5,1ctcu3,1cttan,1cu9ok,1cuq1g,1cv6e9,1cvmsn,1cw39i,1cwju8,1cx0jb,1cxhdo,1cxyd4,1cyfhy,1cywr6,1cze4g,1czvk4,1d0d1f,1d0uia,1d1bxw,1d1taf,1d2aj7,1d2rn3,1d38lx,1d3pfd,1d463v,1d4mnw,1d534f,1d5jif,1d5zva,1d6g86,1d6wmj,1d7d3g,1d7to3,1d8ad8,1d8r7g,1d986z,1d9pbm,1da6kz,1dany0,1db5dv,1dbmuu,1dc4by,1dclra,1dd341,1ddkck,1de1gn,1deifa,1dez8x,1dffxb,1dfwhj,1dgcxz,1dgtc7,1dh9oy,1dhq22,1di6ga,1dimxd,1dj3hw,1djk75,1dk118,1dki0t,1dkz5c,1dlgeo,1dlxrp,1dmf7g,1dmwoj,1dne5i,1dnvl1,1docxl,1dou6e,1dpba9,1dps95,1dq92j,1dqpr5,1dr6b3,1drmrr,1ds35p,1dsjip,1dszvj,1dtga0,1dtwqt,1dudbl,1duu0k,1dvauw,1dvru8,1dw8yz,1dwq84,1dx7lb,1dxp0y,1dy6i6,1dynz4,1dz5eo,1dzmrc,1e0402,1e0l43,1e122u,1e1iwe,1e1zkt,1e2g4y,1e2wld,1e3czi,1e3tca,1e49pa,1e4q3k,1e56kl,1e5n56,1e63ue,1e6koj,1e71o5,1e7isp,1e8023,1e8hf1,1e8yux,1e9gbv,1e9xsz,1eaf8b,1eawl2,1ebdtm,1ebuxo,1ecbwd,1ecspx,1ed9ed,1edpyh,1ee6ex,1eemt1,1ef35v,1efjiv,1efzx6,1egge7,1egwyt,1ehdo2,1ehuia,1eibhu,1eismi,1ej9vs,1ejr8x,1ek8ok,1ekq5q,1el7mk,1elp24,1em6el,1emnne,1en4r7,1enlq4,1eo2jh,1eoj84,1eozs2,1epg8q,1epwmp,1eqczo,1eqtci,1er9qz,1erq7s,1es6sj,1esnhj,1et4bv,1etlb8,1eu2fz,1eujp5,1ev12a,1evihz,1evzz2,1ewhg2,1ewyvh,1exg86,1exxgt,1eyekw,1eyvjl,1ezcd8,1ezt1n,1f09lv,1f0q2a,1f16gj,1f1mt9,1f236c,1f2jkj,1f301l,1f3gm2,1f3xbb,1f4e5d,1f4v4z,1f5c9g,1f5tiv,1f6avt,1f6sbq,1f79sp,1f7r9t,1f88p8,1f8q1x,1f97al,1f9oek,1fa5dd,1fam6t,1fb2vc,1fbjfc,1fbzvx,1fcg9x,1fcwmt,1fdczp,1fdte3,1fe9uz,1feqfn,1ff74q,1ffnz0,1fg4yg,1fgm37,1fh3ce,1fhkpm,1fi259,1fijmk,1fj13f,1fjij2,1fjzvl,1fkh4e,1fky89,1flf74,1flw0i,1fmcp1,1fmt90,1fn9pl,1fnq3l,1fo6gi,1fomtd,1fp37s,1fpjoo,1fq09d,1fqgyg,1fqxsp,1fres6,1frvwt,1fsd62,1fsuj4,1ftbyw,1fttfw,1fuax0,1fuscd,1fv9p5,1fvqxq,1fw81u,1fwp0i,1fx5u5,1fxmii,1fy32q,1fyjj4,1fyzxc,1fzga2,1fzwn5,1g0d1d,1g0tig,1g1a2y,1g1qs7,1g27m9,1g2olv,1g35qd,1g3mzp,1g44co,1g4lsg,1g539i,1g5kqi,1g6261,1g6jin,1g70rh,1g7hvf,1g7yud,1g8fns,1g8wcf,1g9cwe,1g9td0,1ga9qy,1gaq3v,1gb6gn,1gbmv2,1gc3bu,1gcjwj,1gd0li,1gdhft,1gdyf5,1gefjw,1gewt1,1gfe69,1gfvlw,1ggd35,1gguk2,1ghbzp,1ghtcc,1gial6,1girp8,1gj8o3,1gjpho,1gk667,1gkmqb,1gl36t,1gljkv,1glzxn,1gmgak,1gmwot,1gnd5p,1gntq9,1goafd,1gor9h,1gp890,1gppdk,1gq6my,1gqnzx,1gr5ft,1grmws,1gs4dy,1gsltb,1gt364,1gtkeq,1gu1iv,1guihl,1guzb9,1gvfzp,1gvwjx,1gwd0e,1gwtel,1gx9rc,1gxq4d,1gy6il,1gymzl,1gz3k2,1gzk99,1h013c,1h0i2u,1h0z7e,1h1ggp,1h1xtr,1h2f9h,1h2wqn,1h3e7k,1h3vn6,1h4czp,1h4u8k,1h5bcg,1h5sbf,1h694u,1h6ptk,1h76dk,1h7mua,1h838a,1h8jlb,1h8zy5,1h9gcl,1h9wtd,1hade2,1hau2z,1hbax7,1hbrwg,1hc914,1hcqa7,1hd7nb,1hdp2y,1he6k4,1heo13,1hf5gn,1hfmtd,1hg424,1hgl69,1hh252,1hhiyr,1hhzn8,1hig7h,1hiwnz,1hjd27,1hjtf0,1hk9s2,1hkq6b,1hl6nb,1hln7s,1hm3wz,1hmkqy,1hn1qh,1hniuv,1ho047,1hohh2,1hoywx,1hpgdv,1hpxv0,1hqfaf,1hqwn8,1hrdvy,1hrv02,1hsbyw,1hsssh,1ht9h1,1htq15,1hu6hp,1humvs,1hv38n,1hvjll,1hvzzx,1hwggv,1hwx1h,1hxdql,1hxuks,1hybk7,1hysou,1hz9xz,1hzrb4,1i08qq,1i0q7x,1i17os,1i1p4f,1i26gy,1i2npv,1i34ts,1i3lsr,1i42m8,1i4jaw,1i4zuw,1i5gbk,1i5wpk,1i6d2j,1i6tfd,1i79tt,1i7qan,1i86vd,1i8nkd,1i94en,1i9le0,1ia2io,1iajru,1ib14v,1ibikj,1ic01j,1ichij,1icyxw,1idgan,1idxj9,1ieenf,1ievm6,1ifcfw,1ift4c,1ig9oo,1igq55,1ih6jf,1ihmw6,1ii39a,1iijnh,1ij04k,1ijgp0,1ijxe9,1ike89,1ikv7t,1ilcc9,1iltlm,1imayi,1imsea,1in9v9,1inrc9,1io8rp,1ioq4c,1ip7d4,1ipoh4,1iq5g1,1iqm9k,1ir2y7,1irjia,1irzyy,1isgcz,1iswpy,1itd2t,1itth7,1iu9y0,1iuqin,1iv77m,1ivo1v,1iw516,1iwm5v,1ix3ez,1ixks6,1iy27s,1iyjp1,1iz15x,1izilk,1izzy5,1j0h70,1j0yay,1j1f9v,1j1w3e,1j2cs0,1j2tc3,1j39sp,1j3q6r,1j46jn,1j4mwk,1j53aw,1j5jrr,1j60cd,1j6h1f,1j6xvk,1j7ev0,1j7vzk,1j8d8v,1j8ulu,1j9c1o,1j9tio,1jaazt,1jasf6,1jb9rz,1jbr0l,1jc84q,1jcp3e,1jd5x2,1jdmlh,1je35p,1jejm5,1jf00d,1jfgd5,1jfwq7,1jgd4f,1jgtlh,1jha5y,1jhqv6,1ji7p8,1jioos,1jj5ta,1jjn2l,1jk4fk,1jklvb,1jl3cf,1jlkte,1jm28y,1jmjlk,1jn0uf,1jnhyc,1jnyxb,1jofqq,1jowfe,1jpczd,1jptg2,1jq9u1,1jqq71,1jr6jt,1jrmy9,1js3f1,1jsjzq,1jt0on,1jthiw,1jtyi5,1jufmt,1juwvv,1jve90,1jvvom,1jwd5t,1jwumr,1jxc2c,1jxtf2,1jyanw,1jyrs1,1jz8qw,1jzpkk,1k0693,1k0mtb,1k139t,1k1jny,1k200p,1k2gdo,1k2wrv,1k3d8s,1k3tt9,1k4aid,1k4rcd,1k58bu,1k5pga,1k66pl,1k6o2h,1k75id,1k7mzb,1k84gi,1k8lvx,1k938s,1k9khi,1ka1lp,1kaikj,1kaze8,1kbg2r,1kbwmy,1kcd3g,1kcthk,1kd9uc,1kdq79,1ke6lg,1ken2c,1kf3mt,1kfkbw,1kg15z,1kgi5e,1kgz9y,1khgj6,1khxwa,1kifby,1kiwt5,1kjea3,1kjvpr,1kkd2c,1kkuba,1klbf8,1klsea,1km97r,1kmpwi,1kn6gj,1knmx9,1ko3b8,1kojo8,1kp010,1kpgfe,1kpww4,1kqdgr,1kqu5m,1krazt,1krrz2,1ks93o,1ksqcr,1kt7pt,1ktp5g,1ku6mj,1kuo3k,1kv5j1,1kvmvt,1kw44j,1kwl8q,1kx27j,1kxj1b,1kxzpt,1kyga5,1kywqo,1kzd4y,1kzthq,1l09uu,1l0q90,1l16q0,1l1nae,1l23zj,1l2ktf,1l31sw,1l3ix7,1l406h,1l4hja,1l4yz3,1l5gg1,1l5xx5,1l6fcl,1l6wpd,1l7dy7,1l7v2b,1l8c19,1l8suw,1l99jk,1l9q3q,1la6kd,1lamyh,1lb3be,1lbjoa,1lc02m,1lcgjg,1lcx40,1lddsy,1ldun2,1lebmb,1lesqv,1lf9zw,1lfrcz,1lg8sj,1lgq9r,1lh7qn,1lhp6d,1li6iz,1linry,1lj4vz,1ljlv1,1lk2om,1lkjdb,1lkzxf,1llge4,1llws5,1lmd53,1lmthx,1ln9wa,1lnqd3,1lo6xp,1lonmn,1lp4gs,1lplg4,1lq2kn,1lqjts,1lr16r,1lrimg,1ls03f,1lshki,1lsyzw,1ltgcq,1ltxle,1luepn,1luvof,1lvci8,1lvt6q,1lw9r2,1lwq7j,1lx6lt,1lxmyk,1ly3bn,1lyjpu,1lz06v,1lzgra,1lzxgh,1m0eag,1m0v9y,1m1ced,1m1tnn,1m2b0i,1m2sg9,1m39x8,1m3re7,1m48tp,1m4q6c,1m57f7,1m5oj7,1m65i8,1m6mbs,1m730k,1m7jko,1m801f,1m8gfh,1m8wsh,1m9d5b,1m9tjq,1maa0h,1maql4,1mb79z,1mbo45,1mc53c,1mcm7z,1md3gy,1mdku2,1me29l,1mejqs,1mf17o,1mfina,1mfzzx,1mgh8s,1mgycw,1mhfbv,1mhw5k,1micu8,1miteh,1mj9v4,1mjq9b,1mk6m6,1mkmz5,1ml3df,1mljua,1mm0es,1mmh3s,1mmxxs,1mnex6,1mnw1k,1modat,1mouno,1mpc3i,1mptkg,1mqb1m,1mqsh0,1mr9tv,1mrr2k,1ms86s,1msp5l,1mt5zc,1mtmnv,1mu385,1mujop,1mv02x,1mvgfp,1mvwsr,1mwd6y,1mwtnx,1mxa8d,1mxqxh,1my7rh,1myoqw,1mz5vd,1mzn4k,1n04hk,1n0lx9,1n13ee,1n1kvc,1n22b0,1n2jnm,1n30wk,1n3i0i,1n3yzk,1n4ft1,1n4whs,1n5d1t,1n5tik,1n69wk,1n6q9l,1n76me,1n7n0v,1n83hm,1n8k2a,1n90r6,1n9hle,1n9ykl,1nafp7,1nawy8,1nbeba,1nbvqv,1ncd7z,1ncuox,1ndc4g,1ndth7,1neaq0,1neru7,1nf8t2,1nfpmt,1ng6bd,1ngmvo,1nh3c7,1nhjqg,1ni039,1nigga,1niwui,1njdbi,1njtvx,1nkal2,1nkrf0,1nl8eg,1nlpis,1nm6s2,1nmo4v,1nn5ko,1nnn1k,1no4ip,1noly5,1np3az,1npkjs,1nq1nz,1nqimy,1nqzgn,1nrg5b,1nrwpi,1nsd64,1nstk8,1nt9x2,1ntq9y,1nu6o7,1nun51,1nv3pi,1nvkei,1nw18k,1nwi7v,1nwzce,1nxgli,1nxxyl,1nyfe6,1nywve,1nzecb,1nzvs1,1o0d4o,1o0udp,1o1bhq,1o1sgv,1o29ag,1o2pz8,1o36jc,1o3n02,1o43e2,1o4jr1,1o503s,1o5gi5,1o5wyu,1o6dje,1o6u89,1o7b2e,1o7s1n,1o8968,1o8qfc,1o97sd,1o9p83,1oa6p4,1oao68,1ob5lo,1obmyi,1oc478,1oclbi,1od2ac,1odj45,1odzsp,1oegd2,1oewtl,1ofd7w,1oftkn,1og9xq,1ogqbv,1oh6su,1ohnd6,1oi42a,1oikw6,1oj1vm,1ojizy,1ok098,1okhm2,1okz1v,1olgiv,1olxzx,1omfff,1omws6,1one11,1onv55,1ooc46,1oosxs,1op9mk,1opq6q,1oq6nh,1oqn1k,1or3ek,1orjrf,1os05t,1osgmk,1osx73,1otdvx,1otuq0,1oubp5,1oustn,1ova2l,1ovrfn,1ow8v6,1owqce,1ox7ta,1oxp90,1oy6lo,1oynuo,1oz4yt,1ozlxw,1p02rk,1p0jgb,1p100j,1p1gh8,1p1wvd,1p2d8b,1p2tl8,1p39zj,1p3qgc,1p470u,1p4npr,1p54jq,1p5lj0,1p62nd,1p6jwi,1p719c,1p7ip2,1p8061,1p8hn7,1p8z2m,1p9gfk,1p9xob,1paesn,1pavri,1pbcld,1pbt9w,1pc9u9,1pcqar,1pd6p1,1pdn1s,1pe3et,1pejsz,1pf09y,1pfgub,1pfxjf,1pgedc,1pgvcr,1phch4,1phtqa,1pib36,1pisiv,1pj9zw,1pjrgv,1pk8wh,1pkq95,1pl7i5,1plom7,1pm5lb,1pmmew,1pn33q,1pnjnt,1po04l,1pogim,1powvn,1ppd8f,1pptmu,1pqa3k,1pqqo6,1pr7d0,1pro76,1ps56b,1psmaw,1pt3ju,1ptkwv,1pu2cd,1pujth,1pv1ac,1pvipw,1pw02m,1pwhbh,1pwyfn,1pxfen,1pxw8g,1pycx4,1pythg,1pz9y3,1pzqcd,1q06p8,1q0n28,1q13gg,1q1jxc,1q20hr,1q2h6s,1q2y0p,1q3f01,1q3w4c,1q4ddj,1q4uqb,1q5c63,1q5tmy,1q6b43,1q6sjg,1q79wb,1q7r52,1q889c,1q8p8a,1q9623,1q9mqq,1qa3b2,1qajrp,1qb05x,1qbgir,1qbwvq,1qcd9x,1qctqs,1qdab7,1qdr05,1qe7u3,1qeote,1qf5xt,1qfn6w,1qg4jv,1qglzh,1qh3gn,1qhkxl,1qi2da,1qijpx,1qj0yy,1qji2z,1qjz24,1qkfvp,1qkwkj,1qld4n,1qltlf,1qm9zg,1qmqch,1qn6pa,1qnn3o,1qo3kd,1qok4y,1qp0tr,1qphnv,1qpyn1,1qqfrl,1qqx0l,1qredm,1qrvt8,1qsdab,1qsurc,1qtc6u,1qttjn,1quasf,1qurwo,1qv8vj,1qvppc,1qw6dw,1qwmy9,1qx3es,1qxjt3,1qy05v,1qygiy,1qywx4,1qzde3,1qztyg,1r0ank,1r0rhf,1r18gu,1r1pl4,1r26ud,1r2o75,1r35mx,1r3n3u,1r44kz,1r4m0f,1r53d9,1r5km3,1r61qa,1r6ipb,1r6zj0,1r7g7q,1r7wry,1r8d8n,1r8tmr',
    lunar: '-t,0,u,1n,2h,3a,43,4x,5q,6k,7e,87,91,9v,ao,bi,cb,d5,dy,er,fl,ge,h8,i1,iv,jp,kj,lc,m6,mz,nt,om,pf,q9,r2,rw,sp,tj,ud,v7,w0,wu,xn,yh,za,103,10x,11q,12j,13d,147,150,15u,16o,17i,18b,195,19y,1ar,1bl,1ce,1d7,1e1,1ev,1fo,1gi,1hc,1i5,1iz,1jt,1km,1lf,1m9,1n2,1nw,1op,1pj,1qc,1r6,1s0,1st,1tn,1ug,1va,1w3,1wx,1xq,1yk,1zd,207,210,21u,22n,23h,24a,254,25y,26r,27l,28e,298,2a1,2av,2bo,2ch,2db,2e5,2ey,2fs,2gl,2hf,2i9,2j2,2jw,2kp,2lj,2mc,2n5,2nz,2os,2pm,2qf,2r9,2s3,2sx,2tq,2uk,2vd,2w7,2x0,2xt,2yn,2zg,30a,313,31x,32r,33l,34e,358,361,36v,37o,38h,39b,3a4,3ax,3br,3cl,3de,3e8,3f2,3fw,3gp,3hj,3ic,3j5,3jz,3ks,3ll,3mf,3n9,3o2,3ow,3pq,3qk,3rd,3s7,3t0,3tt,3un,3vg,3w9,3x3,3xw,3yq,3zk,40e,417,421,42v,43o,44h,45b,464,46y,47r,48k,49e,4a8,4b1,4bv,4cp,4di,4ec,4f5,4fz,4gs,4hm,4if,4j9,4k2,4kw,4lp,4mj,4nc,4o6,4p0,4pt,4qn,4rg,4sa,4t3,4tx,4uq,4vj,4wd,4x6,4y0,4yu,4zn,50h,51b,524,52y,53r,54l,55e,567,571,57u,58o,59h,5ab,5b5,5bz,5cs,5dm,5ef,5f9,5g2,5gv,5hp,5ii,5jc,5k5,5kz,5lt,5mm,5ng,5oa,5p3,5px,5qq,5rj,5sd,5t6,5tz,5ut,5vn,5wg,5xa,5y4,5yy,5zr,60l,61e,627,631,63u,64n,65h,66a,674,67y,68s,69l,6af,6b9,6c2,6cv,6dp,6ei,6fb,6g5,6gy,6hs,6im,6jf,6k9,6l3,6lw,6mq,6nj,6od,6p6,6q0,6qt,6rm,6sg,6ta,6u3,6ux,6vq,6wk,6xe,6y7,6z1,6zu,70o,71h,72a,734,73x,74r,75l,76e,778,781,78v,79p,7ai,7bc,7c5,7cz,7ds,7el,7ff,7g8,7h2,7hv,7ip,7jj,7kc,7l6,7m0,7mt,7nn,7og,7p9,7q3,7qw,7rq,7sj,7td,7u7,7v0,7vu,7wo,7xh,7yb,7z4,7zx,80r,81k,82d,837,841,84u,85o,86i,87c,885,88z,89s,8al,8bf,8c8,8d1,8dv,8eo,8fi,8gc,8h6,8hz,8it,8jn,8kg,8l9,8m3,8mw,8np,8oj,8pc,8q6,8r0,8rt,8sn,8th,8ub,8v4,8vx,8wr,8xk,8yd,8z7,900,90u,91n,92h,93b,945,94y,95s,96l,97f,988,991,99v,9ao,9bi,9cb,9d5,9dz,9es,9fm,9gg,9h9,9i3,9iw,9jq,9kj,9lc,9m6,9mz,9nt,9om,9pg,9qa,9r3,9rx,9sr,9tk,9ue,9v7,9w1,9wu,9xn,9yh,9za,a04,a0x,a1r,a2l,a3e,a48,a52,a5v,a6p,a7i,a8b,a95,a9y,aas,abl,acf,ad8,ae2,aew,afq,agj,ahd,ai6,aiz,ajt,akm,alf,am9,an2,anw,aoq,apk,aqd,ar7,as1,asu,atn,auh,ava,aw3,awx,axq,ayk,aze,b07,b11,b1v,b2p,b3i,b4b,b55,b5y,b6r,b7l,b8e,b98,ba1,bav,bbp,bcj,bdc,be6,bez,bft,bgm,bhf,bi9,bj2,bjw,bkp,blj,bmd,bn6,bo0,bou,bpn,bqh,bra,bs3,bsx,btq,buk,bvd,bw7,bx0,bxu,byo,bzh,c0b,c15,c1y,c2s,c3l,c4e,c58,c61,c6v,c7o,c8i,c9b,ca5,caz,cbs,ccm,cdg,ce9,cf3,cfw,cgp,chj,cic,cj6,cjz,ckt,clm,cmg,cna,co3,cox,cpr,cqk,crd,cs7,ct0,ctt,cun,cvg,cwa,cx4,cxy,cyr,czl,d0f,d18,d21,d2v,d3o,d4h,d5b,d64,d6y,d7s,d8l,d9f,da9,db3,dbw,dcp,ddj,dec,df5,dfz,dgs,dhm,dif,dj9,dk3,dkx,dlq,dmk,dnd,do7,dp0,dpt,dqn,drg,dsa,dt3,dtx,dur,dvl,dwe,dx8,dy1,dyv,dzo,e0h,e1b,e24,e2y,e3r,e4l,e5f,e68,e72,e7w,e8p,e9j,eac,eb5,ebz,ecs,edm,eef,ef9,eg2,egw,ehq,eij,ejd,ek6,el0,elt,emn,eng,eoa,ep3,epx,eqq,erk,esd,et7,eu1,euu,evo,ewh,exb,ey4,eyy,ezr,f0l,f1e,f27,f31,f3v,f4o,f5i,f6c,f75,f7z,f8t,f9m,faf,fb9,fc2,fcv,fdp,fei,ffc,fg6,fgz,fht,fin,fjh,fka,fl3,flx,fmq,fnj,fod,fp6,fq0,fqt,frn,fsh,ftb,fu4,fuy,fvr,fwl,fxe,fy7,fz1,fzu,g0o,g1h,g2b,g35,g3z,g4s,g5m,g6f,g79,g82,g8v,g9p,gai,gbc,gc5,gcz,gdt,gem,gfg,gga,gh3,ghx,giq,gjj,gkd,gl6,gm0,gmt,gnn,gog,gpa,gq4,gqx,grr,gsk,gte,gu7,gv1,gvu,gwo,gxh,gyb,gz4,gzy,h0r,h1l,h2f,h38,h42,h4v,h5p,h6i,h7c,h85,h8z,h9s,ham,hbf,hc9,hd2,hdw,heq,hfj,hgd,hh6,hi0,hit,hjn,hkg,hl9,hm3,hmw,hnq,hok,hpd,hq7,hr1,hru,hso,hth,hub,hv4,hvx,hwr,hxk,hye,hz7,i01,i0v,i1p,i2i,i3c,i45,i4z,i5s,i6l,i7f,i88,i92,i9v,iap,ibj,icd,id6,ie0,iet,ifn,igg,ih9,ii3,iiw,ijp,ikj,ild,im7,in0,inu,ioo,iph,iqb,ir4,irx,isr,itk,iud,iv7,iw1,iwu,ixo,iyi,izb,j05,j0z,j1s,j2l,j3f,j48,j52,j5v,j6p,j7i,j8c,j96,j9z,jat,jbm,jcg,jd9,je3,jew,jfq,jgj,jhd,ji6,jj0,jjt,jkn,jlg,jma,jn4,jnx,jor,jpk,jqe,jr7,js1,jsu,jtn,juh,jvb,jw4,jwy,jxr,jyl,jzf,k08,k12,k1v,k2p,k3i,k4b,k55,k5y,k6s,k7l,k8f,k99,ka3,kaw,kbq,kcj,kdd,ke6,kez,kft,kgm,khg,ki9,kj3,kjx,kkr,klk,kme,kn7,ko1,kou,kpn,kqh,kra,ks3,ksx,ktr,kul,kve,kw8,kx2,kxv,kyp,kzi,l0b,l15,l1y,l2r,l3l,l4f,l58,l62,l6w,l7q,l8j,l9d,la6,laz,lbt,lcm,ldf,le9,lf2,lfw,lgq,lhk,lid,lj7,lk0,lku,lln,lmh,lna,lo4,lox,lpq,lqk,lre,ls7,lt1,ltv,luo,lvi,lwb,lx5,lxy,lys,lzl,m0e,m18,m22,m2v,m3p,m4i,m5c,m66,m6z,m7t,m8m,m9g,ma9,mb3,mbw,mcp,mdj,mec,mf6,mg0,mgt,mhn,mih,mja,mk4,mkx,mlr,mmk,mnd,mo7,mp0,mpu,mqn,mrh,msb,mt4,mty,mus,mvl,mwf,mx8,my1,myv,mzo,n0h,n1b,n25,n2y,n3s,n4m,n5g,n69,n73,n7w,n8p,n9j,nac,nb5,nbz,nct,ndm,neg,nfa,ng4,ngx,nhr,nik,njd,nk7,nl0,nlt,nmn,nng,noa,np4,npy,nqr,nrl,nsf,nt8,nu1,nuv,nvo,nwh,nxb,ny4,nyy,nzs,o0l,o1f,o29,o32,o3w,o4p,o5j,o6c,o75,o7z,o8s,o9m,oaf,ob9,oc3,ocw,odq,oek,ofd,og7,oh0,ohu,oin,ojg,oka,ol3,olx,omr,onk,ooe,op7,oq1,oqv,oro,osi,otb,ou5,ouy,ovr,owl,oxe,oy8,oz1,ozv,p0p,p1i,p2c,p36,p3z,p4t,p5m,p6f,p79,p82,p8w,p9p,paj,pbd,pc6,pd0,pdu,pen,pfh,pga,ph3,phx,piq,pjj,pkd,pl7,pm0,pmu,pno,poi,ppb,pq5,pqy,prr,psl,pte,pu7,pv1,pvu,pwo,pxi,pyc,pz5,pzz,q0t,q1m,q2f,q39,q42,q4v,q5p,q6i,q7c,q86,q8z,q9t,qan,qbg,qca,qd3,qdx,qeq,qfj,qgd,qh6,qi0,qit,qjn,qkh,qlb,qm4,qmy,qnr,qol,qpe,qq7,qr1,qru,qso,qth,qub,qv5,qvy,qws,qxm,qyf,qz9,r02,r0w,r1p,r2i,r3c,r45,r4z,r5s,r6m,r7g,r89,r93,r9w,raq,rbk,rcd,rd7,re0,ret,rfn,rgg,rha,ri3,rix,rjr,rkk,rle,rm8,rn1,rnv,roo,rph,rqb,rr4,rrx,rsr,rtl,rue,rv8,rw2,rww,rxp,ryj,rzc,s05,s0z,s1s,s2l,s3f,s48,s52,s5w,s6q,s7j,s8d,s97,sa0,sat,sbn,scg,sd9,se3,sew,sfq,sgk,shd,si7,sj1,sjv,sko,slh,smb,sn4,snx,sor,spk,sqe,sr7,ss1,ssv,stp,sui,svc,sw5,swz,sxs,syl,szf,t08,t12,t1v,t2p,t3j,t4c,t56,t60,t6t,t7n,t8g,t99,ta3,taw,tbq,tcj,tdd,te6,tf0,tfu,tgn,thh,tia,tj4,tjx,tkr,tlk,tme,tn7,to1,tou,tpo,tqh,trb,ts5,tsy,tts,tum,tvf,tw8,tx2,txv,typ,tzi,u0c,u15,u1z,u2s,u3m,u4g,u59,u63,u6x,u7q,u8j,u9d,ua6,uaz,ubt,ucm,udg,uea,uf4,ufx,ugr,uhl,uie,uj7,uk1,uku,uln,umh,una,uo4,uoy,upr,uql,urf,us9,ut2,utv,uup,uvi,uwb,ux5,uxy,uys,uzl,v0f,v19,v23,v2w,v3q,v4j,v5d,v66,v6z,v7t,v8m,v9g,va9,vb3,vbx,vcq,vdk,vee,vf7,vg1,vgu,vhn,vih,vja,vk4,vkx,vlr,vmk,vne,vo8,vp2,vpv,vqp,vri,vsb,vt5,vty,vus,vvl,vwf,vx8,vy2,vyw,vzp,w0j,w1c,w26,w2z,w3t,w4m,w5g,w69,w73,w7w,w8q,w9j,wad,wb6,wc0,wcu,wdn,weh,wfa,wg4,wgx,whr,wik,wjd,wk7,wl0,wlu,wmo,wni,wob,wp5,wpy,wqs,wrl,wsf,wt8,wu1,wuv,wvo,wwi,wxc,wy5,wyz,wzt,x0m,x1g,x29,x33,x3w,x4p,x5j,x6c,x76,x7z,x8t,x9n,xah,xba,xc4,xcx,xdr,xek,xfd,xg7,xh0,xhu,xin,xjh,xkb,xl5,xly,xms,xnl,xof,xp8,xq1,xqv,xro,xsi,xtb,xu5,xuz,xvs,xwm,xxg,xy9,xz3,xzw,y0p,y1j,y2c,y36,y3z,y4t,y5m,y6g,y7a,y83,y8x,y9q,yak,ybd,yc7,yd0,ydu,yen,yfh,yga,yh4,yhx,yir,yjl,yke,yl8,ym1,ymv,yno,yoi,ypb,yq5,yqy,yrs,ysl,ytf,yu8,yv2,yvw,ywp,yxj,yyc,yz6,yzz,z0t,z1m,z2f,z39,z42,z4w,z5q,z6j,z7d,z87,z90,z9u,zan,zbh,zca,zd3,zdx,zeq,zfk,zgd,zh7,zi1,ziv,zjo,zki,zlb,zm5,zmy,znr,zol,zpe,zq8,zr1,zrv,zsp,ztj,zuc,zv6,zvz,zwt,zxm,zyf,zz9,1002,100v,101p,102j,103d,1046,1050,105u,106n,107h,108a,1093,109x,10aq,10bj,10cd,10d7,10e0,10eu,10fo,10gh,10hb,10i5,10iy,10jr,10kl,10le,10m7,10n1,10nv,10oo,10pi,10qb,10r5,10rz,10ss,10tm,10uf,10v9,10w2,10ww,10xp,10yj,10zc,1106,110z,111t,112m,113g,114a,1153,115x,116q,117k,118d,1197,11a0,11at,11bn,11cg,11da,11e4,11ex,11fr,11gl,11he,11i8,11j1,11jv,11ko,11lh,11mb,11n4,11ny,11or,11pl,11qf,11r9,11s2,11sw,11tp,11uj,11vc,11w5,11wz,11xs,11ym,11zf,1209,1213,121x,122q,123k,124d,1257,1260,126t,127n,128g,1299,12a3,12ax,12bq,12ck,12de,12e8,12f1,12fv,12go,12hh,12ib,12j4,12jx,12kr,12ll,12me,12n8,12o2,12ow,12pp,12qj,12rc,12s5,12sz,12ts,12ul,12vf,12w8,12x2,12xw,12yq,12zj,130d,1316,1320,132t,133n,134g,1359,1363,136w,137q,138k,139d,13a7,13b1,13bu,13co,13dh,13eb,13f4,13fy,13gr,13hk,13ie,13j7,13k1,13kv,13lo,13mi,13nc,13o5,13oz,13ps,13qm,13rf,13s9,13t2,13tv,13up,13vi,13wc,13x6,13xz,13yt,13zn,140g,141a,1423,142x,143q,144j,145d,1466,1470,147t,148n,149h,14aa,14b4,14by,14cr,14dl,14ee,14f7,14g1,14gu,14hn,14ih,14jb,14k4,14ky,14ls,14mm,14nf,14o9,14p2,14pv,14qp,14ri,14sb,14t5,14ty,14us,14vm,14wg,14xa,14y3,14yx,14zq,150j,151d,1526,152z,153t,154m,155g,156a,1574,157x,158r,159l,15ae,15b7,15c1,15cu,15dn,15eh,15fa,15g4,15gy,15hr,15il,15jf,15k8,15l2,15lv,15mp,15ni,15ob,15p5,15py,15qs,15rl,15sf,15t9,15u2,15uw,15vq,15wj,15xd,15y6,15z0,15zt,160m,161g,1629,1633,163w,164q,165k,166d,1677,1681,168u,169o,16ah,16bb,16c4,16cx,16dr,16ek,16fe,16g7,16h1,16hv,16io,16ji,16kc,16l5,16lz,16ms,16nl,16of,16p8,16q2,16qv,16rp,16si,16tc,16u6,16v0,16vt,16wn,16xg,16y9,16z3,16zw,170p,171j,172d,1736,1740,174u,175o,176h,177b,1784,178x,179r,17ak,17bd,17c7,17d0,17du,17eo,17fi,17gb,17h5,17hz,17is,17jl,17kf,17l8,17m1,17mv,17no,17oi,17pc,17q5,17qz,17rt,17sm,17tg,17u9,17v3,17vw,17wp,17xj,17yc,17z6,17zz,180t,181n,182h,183a,1844,184x,185r,186k,187d,1887,1890,189u,18an,18bh,18cb,18d4,18dy,18er,18fl,18gf,18h8,18i1,18iv,18jo,18ki,18lb,18m5,18my,18ns,18om,18pf,18q9,18r2,18rw,18sq,18tj,18uc,18v6,18vz,18wt,18xm,18yg,18z9,1903,190x,191q,192k,193e,1947,1951,195u,196n,197h,198a,1993,199x,19ar,19bk,19ce,19d8,19e2,19ev,19fp,19gi,19hb,19i5,19iy,19jr,19kl,19le,19m8,19n2,19nw,19op,19pj,19qd,19r6,19rz,19st,19tm,19uf,19v9,19w2,19ww,19xq,19yj,19zd,1a07,1a10,1a1u,1a2n,1a3h,1a4a,1a53,1a5x,1a6q,1a7k,1a8d,1a97,1aa1,1aav,1abo,1aci,1adb,1ae5,1aey,1afr,1agl,1ahe,1ai8,1aj1,1ajv,1akp,1ali,1amc,1an6,1anz,1aot,1apm,1aqf,1ar9,1as2,1asw,1atp,1auj,1avc,1aw6,1ax0,1axt,1ayn,1azg,1b0a,1b13,1b1x,1b2q,1b3k,1b4d,1b57,1b60,1b6u,1b7n,1b8h,1b9b,1ba4,1bay,1bbr,1bcl,1bde,1be8,1bf1,1bfv,1bgo,1bhi,1bib,1bj5,1bjy,1bks,1blm,1bmf,1bn9,1bo3,1bow,1bpp,1bqj,1brc,1bs5,1bsz,1bts,1bum,1bvg,1bwa,1bx3,1bxx,1byr,1bzk,1c0d,1c17,1c20,1c2t,1c3n,1c4g,1c5a,1c64,1c6x,1c7r,1c8l,1c9f,1ca8,1cb1,1cbv,1cco,1cdh,1ceb,1cf4,1cfy,1cgr,1chl,1cif,1cj9,1ck2,1ckw,1clp,1cmj,1cnc,1co5,1coz,1cps,1cqm,1crf,1cs9,1ct3,1ctw,1cuq,1cvk,1cwd,1cx7,1cy0,1cyt,1czn,1d0g,1d1a,1d23,1d2x,1d3q,1d4k,1d5e,1d67,1d71,1d7u,1d8o,1d9h,1dab,1db4,1dby,1dcr,1ddl,1dee,1df8,1dg1,1dgv,1dhp,1dii,1djc,1dk5,1dkz,1dls,1dmm,1dnf,1do9,1dp2,1dpw,1dqp,1drj,1dsc,1dt6,1du0,1dut,1dvn,1dwg,1dxa,1dy3,1dyx,1dzq,1e0j,1e1d,1e26,1e30,1e3u,1e4o,1e5h,1e6b,1e74,1e7y,1e8r,1e9l,1eae,1eb7,1ec1,1ecu,1edo,1eei,1efb,1eg5,1egz,1ehs,1eim,1ejf,1ek9,1el2,1elv,1emp,1eni,1eoc,1ep5,1epz,1eqt,1ern,1esg,1eta,1eu3,1eux,1evq,1ewj,1exd,1ey6,1ez0,1ezt,1f0n,1f1h,1f2b,1f34,1f3y,1f4r,1f5l,1f6e,1f77,1f81,1f8u,1f9n,1fah,1fbb,1fc4,1fcy,1fds,1fem,1fff,1fg9,1fh2,1fhv,1fip,1fji,1fkc,1fl5,1flz,1fms,1fnm,1fog,1fp9,1fq3,1fqw,1frq,1fsj,1ftd,1fu6,1fv0,1fvt,1fwn,1fxg,1fya,1fz3,1fzx,1g0r,1g1k,1g2e,1g37,1g41,1g4u,1g5o,1g6h,1g7b,1g84,1g8x,1g9r,1gal,1gbe,1gc8,1gd2,1gdv,1gep,1gfi,1ggc,1gh5,1ghz,1gis,1gjl,1gkf,1gl8,1gm2,1gmw,1gnp,1goj,1gpd,1gq6,1gr0,1grt,1gsn,1gtg,1gu9,1gv3,1gvw,1gwq,1gxj,1gyd,1gz7,1h01,1h0u,1h1o,1h2h,1h3b,1h44,1h4x,1h5r,1h6k,1h7d,1h87,1h91,1h9v,1hap,1hbi,1hcc,1hd5,1hdz,1hes,1hfl,1hgf,1hh8,1hi1,1hiv,1hjp,1hki,1hlc,1hm6,1hn0,1hnt,1hon,1hpg,1hq9,1hr3,1hrw,1hsp,1htj,1hud,1hv6,1hw0,1hwu,1hxn,1hyh,1hza,1i04,1i0x,1i1r,1i2k,1i3d,1i47,1i51,1i5u,1i6o,1i7h,1i8b,1i95,1i9y,1ias,1ibl,1icf,1id8,1ie2,1iev,1ifp,1igi,1ihc,1ii5,1iiz,1ijs,1ikm,1ilg,1im9,1in3,1inw,1ioq,1ipj,1iqd,1ir6,1irz,1ist,1itm,1iug,1iva,1iw3,1iwx,1ixr,1iyk,1ize,1j07,1j11,1j1u,1j2n,1j3h,1j4a,1j54,1j5x,1j6r,1j7l,1j8f,1j98,1ja2,1jav,1jbp,1jci,1jdb,1je5,1jey,1jfs,1jgl,1jhf,1ji9,1jj3,1jjw,1jkq,1jlj,1jmd,1jn6,1jnz,1jot,1jpm,1jqf,1jr9,1js3,1jsw,1jtq,1juk,1jve,1jw7,1jx1,1jxu,1jyn,1jzh,1k0a,1k13,1k1x,1k2r,1k3k,1k4e,1k58,1k62,1k6v,1k7p,1k8i,1k9b,1ka5,1kay,1kbr,1kcl,1kde,1ke8,1kf2,1kfw,1kgp,1khj,1kic,1kj6,1kjz,1kkt,1klm,1kmf,1kn9,1ko2,1kow,1kpq,1kqj,1krd,1ks7,1kt0,1ktu,1kun,1kvh,1kwa,1kx4',
    lunarYM: '42jm,42jo,42lu,42lw,42ly,42m0,42m2,42m4,42m6,42m8,42m9,42ma,42mc,42me,42mg,42om,42oo,42oq,42os,42ou,42ow,42oy,42p0,42p2,42p4,42p6,42p8,42re,42rg,42ri,42rk,42rm,42ro,42rq,42rs,42ru,42rw,42ry,42s0,42u6,42u8,42ua,42uc,42ue,42uf,42ug,42ui,42uk,42um,42uo,42uq,42us,42wy,42x0,42x2,42x4,42x6,42x8,42xa,42xc,42xe,42xg,42xi,42xk,42zq,42zs,42zu,42zw,42zy,4300,4302,4304,4306,4308,430a,430c,432i,432k,432m,432o,432p,432q,432s,432u,432w,432y,4330,4332,4334,435a,435c,435e,435g,435i,435k,435m,435o,435q,435s,435u,435w,4382,4384,4386,4388,438a,438c,438e,438g,438i,438k,438m,438o,43au,43aw,43ax,43ay,43b0,43b2,43b4,43b6,43b8,43ba,43bc,43be,43bg,43dm,43do,43dq,43ds,43du,43dw,43dy,43e0,43e2,43e4,43e6,43e8,43ge,43gg,43gi,43gk,43gm,43go,43gp,43gq,43gs,43gu,43gw,43gy,43h0,43j6,43j8,43ja,43jc,43je,43jg,43ji,43jk,43jm,43jo,43jq,43js,43ly,43m0,43m2,43m4,43m6,43m8,43ma,43mc,43me,43mg,43mi,43mk,43oq,43os,43ou,43ow,43oy,43oz,43p0,43p2,43p4,43p6,43p8,43pa,43pc,43ri,43rk,43rm,43ro,43rq,43rs,43ru,43rw,43ry,43s0,43s2,43s4,43ua,43uc,43ue,43ug,43ui,43uk,43um,43uo,43uq,43us,43uu,43uw,43x2,43x4,43x5,43x6,43x8,43xa,43xc,43xe,43xg,43xi,43xk,43xm,43xo,43zu,43zw,43zy,4400,4402,4404,4406,4408,440a,440c,440e,440g,442m,442o,442q,442s,442u,442w,442y,442z,4430,4432,4434,4436,4438,445e,445g,445i,445k,445m,445o,445q,445s,445u,445w,445y,4460,4486,4488,448a,448c,448e,448g,448i,448k,448m,448o,448q,448s,44ay,44b0,44b2,44b4,44b6,44b7,44b8,44ba,44bc,44be,44bg,44bi,44bk,44dq,44ds,44du,44dw,44dy,44e0,44e2,44e4,44e6,44e8,44ea,44ec,44gi,44gk,44gm,44go,44gq,44gs,44gu,44gw,44gy,44h0,44h2,44h4,44ja,44jc,44je,44jg,44jh,44ji,44jk,44jm,44jo,44jq,44js,44ju,44jw,44m2,44m4,44m6,44m8,44ma,44mc,44me,44mg,44mi,44mk,44mm,44mo,44ou,44ow,44oy,44p0,44p2,44p4,44p6,44p8,44pa,44pc,44pe,44pg,44rm,44ro,44rp,44rq,44rs,44ru,44rw,44ry,44s0,44s2,44s4,44s6,44s8,44ue,44ug,44ui,44uk,44um,44uo,44uq,44us,44uu,44uw,44uy,44v0,44x6,44x8,44xa,44xc,44xe,44xg,44xh,44xi,44xk,44xm,44xo,44xq,44xs,44zy,4500,4502,4504,4506,4508,450a,450c,450e,450g,450i,450k,452q,452s,452u,452w,452y,4530,4532,4534,4536,4538,453a,453c,455i,455k,455m,455o,455q,455r,455s,455u,455w,455y,4560,4562,4564,458a,458c,458e,458g,458i,458k,458m,458o,458q,458s,458u,458w,45b2,45b4,45b6,45b8,45ba,45bc,45be,45bg,45bi,45bk,45bm,45bo,45du,45dw,45dy,45dz,45e0,45e2,45e4,45e6,45e8,45ea,45ec,45ee,45eg,45gm,45go,45gq,45gs,45gu,45gw,45gy,45h0,45h2,45h4,45h6,45h8,45je,45jg,45ji,45jk,45jm,45jo,45jq,45jr,45js,45ju,45jw,45jy,45k0,45m6,45m8,45ma,45mc,45me,45mg,45mi,45mk,45mm,45mo,45mq,45ms,45oy,45p0,45p2,45p4,45p6,45p8,45pa,45pc,45pe,45pg,45pi,45pk,45rq,45rs,45ru,45rw,45ry,45s0,45s1,45s2,45s4,45s6,45s8,45sa,45sc,45ui,45uk,45um,45uo,45uq,45us,45uu,45uw,45uy,45v0,45v2,45v4,45xa,45xc,45xe,45xg,45xi,45xk,45xm,45xo,45xq,45xs,45xu,45xw,4602,4604,4606,4608,4609,460a,460c,460e,460g,460i,460k,460m,460o,462u,462w,462y,4630,4632,4634,4636,4638,463a,463c,463e,463g,465m,465o,465q,465s,465u,465w,465y,4660,4662,4664,4666,4668,468e,468g,468h,468i,468k,468m,468o,468q,468s,468u,468w,468y,4690,46b6,46b8,46ba,46bc,46be,46bg,46bi,46bk,46bm,46bo,46bq,46bs,46dy,46e0,46e2,46e4,46e6,46e8,46ea,46eb,46ec,46ee,46eg,46ei,46ek,46gq,46gs,46gu,46gw,46gy,46h0,46h2,46h4,46h6,46h8,46ha,46hc,46ji,46jk,46jm,46jo,46jq,46js,46ju,46jw,46jy,46k0,46k2,46k4,46ma,46mc,46me,46mg,46mi,46mj,46mk,46mm,46mo,46mq,46ms,46mu,46mw,46p2,46p4,46p6,46p8,46pa,46pc,46pe,46pg,46pi,46pk,46pm,46po,46ru,46rw,46ry,46s0,46s2,46s4,46s6,46s8,46sa,46sc,46se,46sg,46um,46uo,46uq,46ur,46us,46uu,46uw,46uy,46v0,46v2,46v4,46v6,46v8,46xe,46xg,46xi,46xk,46xm,46xo,46xq,46xs,46xu,46xw,46xy,46y0,4706,4708,470a,470c,470e,470g,470i,470k,470l,470m,470o,470q,470s,472y,4730,4732,4734,4736,4738,473a,473c,473e,473g,473i,473k,475q,475s,475u,475w,475y,4760,4762,4764,4766,4768,476a,476c,478i,478k,478m,478o,478q,478s,478t,478u,478w,478y,4790,4792,4794,47ba,47bc,47be,47bg,47bi,47bk,47bm,47bo,47bq,47bs,47bu,47bw,47e2,47e4,47e6,47e8,47ea,47ec,47ee,47eg,47ei,47ek,47em,47eo,47gu,47gw,47gy,47h0,47h1,47h2,47h4,47h6,47h8,47ha,47hc,47he,47hg,47jm,47jo,47jq,47js,47ju,47jw,47jy,47k0,47k2,47k4,47k6,47k8,47me,47mg,47mi,47mk,47mm,47mo,47mq,47ms,47mu,47mw,47my,47n0,47p6,47p8,47pa,47pb,47pc,47pe,47pg,47pi,47pk,47pm,47po,47pq,47ps,47ry,47s0,47s2,47s4,47s6,47s8,47sa,47sc,47se,47sg,47si,47sk,47uq,47us,47uu,47uw,47uy,47v0,47v2,47v3,47v4,47v6,47v8,47va,47vc,47xi,47xk,47xm,47xo,47xq,47xs,47xu,47xw,47xy,47y0,47y2,47y4,480a,480c,480e,480g,480i,480k,480m,480o,480q,480s,480u,480w,4832,4834,4836,4838,483a,483b,483c,483e,483g,483i,483k,483m,483o,485u,485w,485y,4860,4862,4864,4866,4868,486a,486c,486e,486g,488m,488o,488q,488s,488u,488w,488y,4890,4892,4894,4896,4898,48be,48bg,48bi,48bk,48bl,48bm,48bo,48bq,48bs,48bu,48bw,48by,48c0,48e6,48e8,48ea,48ec,48ee,48eg,48ei,48ek,48em,48eo,48eq,48es,48gy,48h0,48h2,48h4,48h6,48h8,48ha,48hc,48hd,48he,48hg,48hi,48hk,48jq,48js,48ju,48jw,48jy,48k0,48k2,48k4,48k6,48k8,48ka,48kc,48mi,48mk,48mm,48mo,48mq,48ms,48mu,48mw,48my,48n0,48n2,48n4,48pa,48pc,48pe,48pg,48pi,48pk,48pl,48pm,48po,48pq,48ps,48pu,48pw,48s2,48s4,48s6,48s8,48sa,48sc,48se,48sg,48si,48sk,48sm,48so,48uu,48uw,48uy,48v0,48v2,48v4,48v6,48v8,48va,48vc,48ve,48vg,48xm,48xo,48xq,48xs,48xt,48xu,48xw,48xy,48y0,48y2,48y4,48y6,48y8,490e,490g,490i,490k,490m,490o,490q,490s,490u,490w,490y,4910,4936,4938,493a,493c,493e,493g,493i,493k,493m,493o,493p,493q,493s,495y,4960,4962,4964,4966,4968,496a,496c,496e,496g,496i,496k,498q,498s,498u,498w,498y,4990,4992,4994,4996,4998,499a,499c,49bi,49bk,49bm,49bo,49bq,49bs,49bt,49bu,49bw,49by,49c0,49c2,49c4,49ea,49ec,49ee,49eg,49ei,49ek,49em,49eo,49eq,49es,49eu,49ew,49h2,49h4,49h6,49h8,49ha,49hc,49he,49hg,49hi,49hk,49hm,49ho,49ju,49jw,49jy,49k0,49k2,49k3,49k4,49k6,49k8,49ka,49kc,49ke,49kg,49mm,49mo,49mq,49ms,49mu,49mw,49my,49n0,49n2,49n4,49n6,49n8,49pe,49pg,49pi,49pk,49pm,49po,49pq,49ps,49pu,49pw,49py,49q0,49s6,49s8,49sa,49sb,49sc,49se,49sg,49si,49sk,49sm,49so,49sq,49ss,49uy,49v0,49v2,49v4,49v6,49v8,49va,49vc,49ve,49vg,49vi,49vk,49xq,49xs,49xu,49xw,49xy,49y0,49y2,49y4,49y5,49y6,49y8,49ya,49yc,4a0i,4a0k,4a0m,4a0o,4a0q,4a0s,4a0u,4a0w,4a0y,4a10,4a12,4a14,4a3a,4a3c,4a3e,4a3g,4a3i,4a3k,4a3m,4a3o,4a3q,4a3s,4a3u,4a3w,4a62,4a64,4a66,4a68,4a6a,4a6b,4a6c,4a6e,4a6g,4a6i,4a6k,4a6m,4a6o,4a8u,4a8w,4a8y,4a90,4a92,4a94,4a96,4a98,4a9a,4a9c,4a9e,4a9g,4abm,4abo,4abq,4abs,4abu,4abw,4aby,4ac0,4ac2,4ac4,4ac6,4ac8,4aee,4aeg,4aei,4aek,4ael,4aem,4aeo,4aeq,4aes,4aeu,4aew,4aey,4af0,4ah6,4ah8,4aha,4ahc,4ahe,4ahg,4ahi,4ahk,4ahm,4aho,4ahq,4ahs,4ajy,4ak0,4ak2,4ak4,4ak6,4ak8,4aka,4akc,4ake,4akg,4aki,4akk,4amq,4ams,4amt,4amu,4amw,4amy,4an0,4an2,4an4,4an6,4an8,4ana,4anc,4api,4apk,4apm,4apo,4apq,4aps,4apu,4apw,4apy,4aq0,4aq2,4aq4,4asa,4asc,4ase,4asg,4asi,4ask,4asm,4asn,4aso,4asq,4ass,4asu,4asw,4av2,4av4,4av6,4av8,4ava,4avc,4ave,4avg,4avi,4avk,4avm,4avo,4axu,4axw,4axy,4ay0,4ay2,4ay4,4ay6,4ay8,4aya,4ayc,4aye,4ayg,4b0m,4b0o,4b0q,4b0s,4b0u,4b0v,4b0w,4b0y,4b10,4b12,4b14,4b16,4b18,4b3e,4b3g,4b3i,4b3k,4b3m,4b3o,4b3q,4b3s,4b3u,4b3w,4b3y,4b40,4b66,4b68,4b6a,4b6c,4b6e,4b6g,4b6i,4b6k,4b6m,4b6o,4b6q,4b6s,4b8y,4b90,4b92,4b93,4b94,4b96,4b98,4b9a,4b9c,4b9e,4b9g,4b9i,4b9k,4bbq,4bbs,4bbu,4bbw,4bby,4bc0,4bc2,4bc4,4bc6,4bc8,4bca,4bcc,4bei,4bek,4bem,4beo,4beq,4bes,4beu,4bew,4bey,4bez,4bf0,4bf2,4bf4,4bha,4bhc,4bhe,4bhg,4bhi,4bhk,4bhm,4bho,4bhq,4bhs,4bhu,4bhw,4bk2,4bk4,4bk6,4bk8,4bka,4bkc,4bke,4bkg,4bki,4bkk,4bkm,4bko,4bmu,4bmw,4bmy,4bn0,4bn2,4bn3,4bn4,4bn6,4bn8,4bna,4bnc,4bne,4bng,4bpm,4bpo,4bpq,4bps,4bpu,4bpw,4bpy,4bq0,4bq2,4bq4,4bq6,4bq8,4bse,4bsg,4bsi,4bsk,4bsm,4bso,4bsq,4bss,4bsu,4bsw,4bsy,4bt0,4bv6,4bv8,4bva,4bvc,4bvd,4bve,4bvg,4bvi,4bvk,4bvm,4bvo,4bvq,4bvs,4bxy,4by0,4by2,4by4,4by6,4by8,4bya,4byc,4bye,4byg,4byi,4byk,4c0q,4c0s,4c0u,4c0w,4c0y,4c10,4c12,4c14,4c16,4c18,4c1a,4c1c,4c3i,4c3k,4c3l,4c3m,4c3o,4c3q,4c3s,4c3u,4c3w,4c3y,4c40,4c42,4c44,4c6a,4c6c,4c6e,4c6g,4c6i,4c6k,4c6m,4c6o,4c6q,4c6s,4c6u,4c6w,4c92,4c94,4c96,4c98,4c9a,4c9c,4c9d,4c9e,4c9g,4c9i,4c9k,4c9m,4c9o,4cbu,4cbw,4cby,4cc0,4cc2,4cc4,4cc6,4cc8,4cca,4ccc,4cce,4ccg,4cem,4ceo,4ceq,4ces,4ceu,4cew,4cey,4cf0,4cf2,4cf4,4cf6,4cf8,4che,4chg,4chi,4chk,4chm,4chn,4cho,4chq,4chs,4chu,4chw,4chy,4ci0,4ck6,4ck8,4cka,4ckc,4cke,4ckg,4cki,4ckk,4ckm,4cko,4ckq,4cks,4cmy,4cn0,4cn2,4cn4,4cn6,4cn8,4cna,4cnc,4cne,4cng,4cni,4cnk,4cpq,4cps,4cpu,4cpv,4cpw,4cpy,4cq0,4cq2,4cq4,4cq6,4cq8,4cqa,4cqc,4csi,4csk,4csm,4cso,4csq,4css,4csu,4csw,4csy,4ct0,4ct2,4ct4,4cva,4cvc,4cve,4cvg,4cvi,4cvk,4cvm,4cvo,4cvq,4cvs,4cvu,4cvv,4cvw,4cy2,4cy4,4cy6,4cy8,4cya,4cyc,4cye,4cyg,4cyi,4cyk,4cym,4cyo,4d0u,4d0w,4d0y,4d10,4d12,4d14,4d16,4d18,4d1a,4d1c,4d1e,4d1g,4d3m,4d3o,4d3q,4d3s,4d3u,4d3w,4d3x,4d3y,4d40,4d42,4d44,4d46,4d48,4d6e,4d6g,4d6i,4d6k,4d6m,4d6o,4d6q,4d6s,4d6u,4d6w,4d6y,4d70,4d96,4d98,4d9a,4d9c,4d9e,4d9g,4d9i,4d9k,4d9m,4d9o,4d9q,4d9s,4dby,4dc0,4dc2,4dc4,4dc6,4dc7,4dc8,4dca,4dcc,4dce,4dcg,4dci,4dck,4deq,4des,4deu,4dew,4dey,4df0,4df2,4df4,4df6,4df8,4dfa,4dfc,4dhi,4dhk,4dhm,4dho,4dhq,4dhs,4dhu,4dhw,4dhy,4di0,4di2,4di4,4dka,4dkc,4dkd,4dke,4dkg,4dki,4dkk,4dkm,4dko,4dkq,4dks,4dku,4dkw,4dn2,4dn4,4dn6,4dn8,4dna,4dnc,4dne,4dng,4dni,4dnk,4dnm,4dno,4dpu,4dpw,4dpy,4dq0,4dq2,4dq4,4dq6,4dq7,4dq8,4dqa,4dqc,4dqe,4dqg,4dsm,4dso,4dsq,4dss,4dsu,4dsw,4dsy,4dt0,4dt2,4dt4,4dt6,4dt8,4dve,4dvg,4dvi,4dvk,4dvm,4dvo,4dvq,4dvs,4dvu,4dvw,4dvy,4dw0,4dy6,4dy8,4dya,4dyc,4dye,4dyf,4dyg,4dyi,4dyk,4dym,4dyo,4dyq,4dys,4e0y,4e10,4e12,4e14,4e16,4e18,4e1a,4e1c,4e1e,4e1g,4e1i,4e1k,4e3q,4e3s,4e3u,4e3w,4e3y,4e40,4e42,4e44,4e46,4e48,4e4a,4e4c,4e6i,4e6k,4e6m,4e6n,4e6o,4e6q,4e6s,4e6u,4e6w,4e6y,4e70,4e72,4e74,4e9a,4e9c,4e9e,4e9g,4e9i,4e9k,4e9m,4e9o,4e9q,4e9s,4e9u,4e9w,4ec2,4ec4,4ec6,4ec8,4eca,4ecc,4ece,4ecg,4ech,4eci,4eck,4ecm,4eco,4eeu,4eew,4eey,4ef0,4ef2,4ef4,4ef6,4ef8,4efa,4efc,4efe,4efg,4ehm,4eho,4ehq,4ehs,4ehu,4ehw,4ehy,4ei0,4ei2,4ei4,4ei6,4ei8,4eke,4ekg,4eki,4ekk,4ekm,4eko,4ekp,4ekq,4eks,4eku,4ekw,4eky,4el0,4en6,4en8,4ena,4enc,4ene,4eng,4eni,4enk,4enm,4eno,4enq,4ens,4epy,4eq0,4eq2,4eq4,4eq6,4eq8,4eqa,4eqc,4eqe,4eqg,4eqi,4eqk,4esq,4ess,4esu,4esw,4esx,4esy,4et0,4et2,4et4,4et6,4et8,4eta,4etc,4evi,4evk,4evm,4evo,4evq,4evs,4evu,4evw,4evy,4ew0,4ew2,4ew4,4eya,4eyc,4eye,4eyg,4eyi,4eyk,4eym,4eyo,4eyq,4eys,4eyu,4eyw,4f12,4f14,4f16,4f17,4f18,4f1a,4f1c,4f1e,4f1g,4f1i,4f1k,4f1m,4f1o,4f3u,4f3w,4f3y,4f40,4f42,4f44,4f46,4f48,4f4a,4f4c,4f4e,4f4g,4f6m,4f6o,4f6q,4f6s,4f6u,4f6w,4f6y,4f6z,4f70,4f72,4f74,4f76,4f78,4f9e,4f9g,4f9i,4f9k,4f9m,4f9o,4f9q,4f9s,4f9u,4f9w,4f9y,4fa0,4fc6,4fc8,4fca,4fcc,4fce,4fcg,4fci,4fck,4fcm,4fco,4fcq,4fcs,4fey,4ff0,4ff2,4ff4,4ff6,4ff7,4ff8,4ffa,4ffc,4ffe,4ffg,4ffi,4ffk,4fhq,4fhs,4fhu,4fhw,4fhy,4fi0,4fi2,4fi4,4fi6,4fi8,4fia,4fic,4fki,4fkk,4fkm,4fko,4fkq,4fks,4fku,4fkw,4fky,4fl0,4fl2,4fl4,4fna,4fnc,4fne,4fng,4fnh,4fni,4fnk,4fnm,4fno,4fnq,4fns,4fnu,4fnw,4fq2,4fq4,4fq6,4fq8,4fqa,4fqc,4fqe,4fqg,4fqi,4fqk,4fqm,4fqo,4fsu,4fsw,4fsy,4ft0,4ft2,4ft4,4ft6,4ft8,4ft9,4fta,4ftc,4fte,4ftg,4fvm,4fvo,4fvq,4fvs,4fvu,4fvw,4fvy,4fw0,4fw2,4fw4,4fw6,4fw8,4fye,4fyg,4fyi,4fyk,4fym,4fyo,4fyq,4fys,4fyu,4fyw,4fyy,4fz0,4g16,4g18,4g1a,4g1c,4g1e,4g1g,4g1h,4g1i,4g1k,4g1m,4g1o,4g1q,4g1s,4g3y,4g40,4g42,4g44,4g46,4g48,4g4a,4g4c,4g4e,4g4g,4g4i,4g4k,4g6q,4g6s,4g6u,4g6w,4g6y,4g70,4g72,4g74,4g76,4g78,4g7a,4g7c,4g9i,4g9k,4g9m,4g9o,4g9p,4g9q,4g9s,4g9u,4g9w,4g9y,4ga0,4ga2,4ga4,4gca,4gcc,4gce,4gcg,4gci,4gck,4gcm,4gco,4gcq,4gcs,4gcu,4gcw,4gf2,4gf4,4gf6,4gf8,4gfa,4gfc,4gfe,4gfg,4gfi,4gfk,4gfm,4gfo,4ghu,4ghw,4ghy,4ghz,4gi0,4gi2,4gi4,4gi6,4gi8,4gia,4gic,4gie,4gig,4gkm,4gko,4gkq,4gks,4gku,4gkw,4gky,4gl0,4gl2,4gl4,4gl6,4gl8,4gne,4gng,4gni,4gnk,4gnm,4gno,4gnq,4gnr,4gns,4gnu,4gnw,4gny,4go0,4gq6,4gq8,4gqa,4gqc,4gqe,4gqg,4gqi,4gqk,4gqm,4gqo,4gqq,4gqs,4gsy,4gt0,4gt2,4gt4,4gt6,4gt8,4gta,4gtc,4gte,4gtg,4gti,4gtk,4gvq,4gvs,4gvu,4gvw,4gvy,4gvz,4gw0,4gw2,4gw4,4gw6,4gw8,4gwa,4gwc,4gyi,4gyk,4gym,4gyo,4gyq,4gys,4gyu,4gyw,4gyy,4gz0,4gz2,4gz4,4h1a,4h1c,4h1e,4h1g,4h1i,4h1k,4h1m,4h1o,4h1q,4h1s,4h1u,4h1w,4h42,4h44,4h46,4h48,4h49,4h4a,4h4c,4h4e,4h4g,4h4i,4h4k,4h4m,4h4o,4h6u,4h6w,4h6y,4h70,4h72,4h74,4h76,4h78,4h7a,4h7c,4h7e,4h7g,4h9m,4h9o,4h9q,4h9s,4h9u,4h9w,4h9y,4ha0,4ha1,4ha2,4ha4,4ha6,4ha8,4hce,4hcg,4hci,4hck,4hcm,4hco,4hcq,4hcs,4hcu,4hcw,4hcy,4hd0,4hf6,4hf8,4hfa,4hfc,4hfe,4hfg,4hfi,4hfk,4hfm,4hfo,4hfq,4hfs,4hhy,4hi0,4hi2,4hi4,4hi6,4hi8,4hi9,4hia,4hic,4hie,4hig,4hii,4hik,4hkq,4hks,4hku,4hkw,4hky,4hl0,4hl2,4hl4,4hl6,4hl8,4hla,4hlc,4hni,4hnk,4hnm,4hno,4hnq,4hns,4hnu,4hnw,4hny,4ho0,4ho2,4ho4,4hqa,4hqc,4hqe,4hqg,4hqh,4hqi,4hqk,4hqm,4hqo,4hqq,4hqs,4hqu,4hqw,4ht2,4ht4,4ht6,4ht8,4hta,4htc,4hte,4htg,4hti,4htk,4htm,4hto,4hvu,4hvw,4hvy,4hw0,4hw2,4hw4,4hw6,4hw8,4hwa,4hwc,4hwe,4hwg,4hym,4hyo,4hyq,4hyr,4hys,4hyu,4hyw,4hyy,4hz0,4hz2,4hz4,4hz6,4hz8,4i1e,4i1g,4i1i,4i1k,4i1m,4i1o,4i1q,4i1s,4i1u,4i1w,4i1y,4i20,4i46,4i48,4i4a,4i4c,4i4e,4i4g,4i4i,4i4j,4i4k,4i4m,4i4o,0'
  };
  if (false) module.exports = D; else g.SAJU_CAL_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);



/* ── cities.js ── */

// @ts-nocheck
/* hansol-myeongri v0.6.2에서 그대로 옮김 */
// 자동 생성: tools/gen-cities.cjs — [이름, 시·도, 경도(°E), 수동좌표 여부]
(function (g) { var C = [["서울","서울",126.978,0],["부산","부산",129.03,0],["대구","대구",128.591,0],["인천","인천",126.705,0],["광주","광주",126.916,0],["대전","대전",127.385,0],["울산","울산",129.317,0],["세종","세종",127.292,0],["수원","경기",127.009,0],["고양","경기",126.835,0],["성남","경기",127.138,0],["용인","경기",127.178,1],["부천","경기",126.783,0],["안산","경기",126.822,0],["안양","경기",126.927,0],["남양주","경기",127.214,0],["화성","경기",126.817,0],["평택","경기",127.112,1],["의정부","경기",127.047,0],["시흥","경기",126.803,1],["파주","경기",126.817,0],["김포","경기",126.716,1],["광명","경기",126.866,0],["광주(경기)","경기",127.257,0],["군포","경기",126.935,1],["하남","경기",127.206,0],["오산","경기",127.071,0],["이천","경기",127.442,0],["안성","경기",127.27,0],["의왕","경기",126.968,1],["양주","경기",127.062,0],["구리","경기",127.139,0],["포천","경기",127.2,1],["동두천","경기",127.061,1],["과천","경기",126.988,1],["여주","경기",127.634,0],["양평","경기",127.491,0],["가평","경기",127.511,0],["연천","경기",127.077,0],["춘천","강원",127.734,0],["원주","강원",127.945,0],["강릉","강원",128.872,0],["동해","강원",129.107,0],["태백","강원",128.989,0],["속초","강원",128.592,0],["삼척","강원",129.165,1],["홍천","강원",127.886,0],["평창","강원",128.393,0],["정선","강원",128.661,1],["철원","강원",127.218,0],["화천","강원",127.706,0],["양구","강원",127.989,0],["영월","강원",128.462,1],["횡성","강원",127.985,1],["인제","강원",128.17,1],["고성(강원)","강원",128.468,0],["양양","강원",128.619,1],["청주","충북",127.49,0],["충주","충북",127.926,1],["제천","충북",128.191,1],["옥천","충북",127.568,0],["영동","충북",127.776,0],["괴산","충북",127.795,0],["진천","충북",127.443,0],["음성","충북",127.69,1],["보은","충북",127.729,1],["단양","충북",128.366,1],["증평","충북",127.581,1],["천안","충남",127.152,0],["공주","충남",127.125,0],["보령","충남",126.598,0],["아산","충남",127.004,0],["서산","충남",126.452,0],["논산","충남",127.085,0],["계룡","충남",127.249,1],["당진","충남",126.63,0],["홍성","충남",126.665,0],["예산","충남",126.843,0],["부여","충남",126.909,0],["청양","충남",126.804,0],["서천","충남",126.692,1],["금산","충남",127.489,0],["태안","충남",126.298,1],["전주","전북",127.149,0],["군산","전북",126.711,0],["익산","전북",126.954,0],["정읍","전북",126.917,0],["남원","전북",127.39,1],["김제","전북",126.889,0],["완주","전북",127.148,0],["진안","전북",127.425,0],["무주","전북",127.661,1],["장수","전북",127.515,0],["임실","전북",127.279,0],["순창","전북",127.137,1],["고창","전북",126.7,0],["부안","전북",126.732,0],["목포","전남",126.392,0],["여수","전남",127.662,0],["순천","전남",127.488,0],["나주","전남",126.718,0],["광양","전남",127.589,0],["담양","전남",126.984,0],["곡성","전남",127.292,1],["구례","전남",127.464,0],["고흥","전남",127.285,1],["보성","전남",127.08,0],["화순","전남",126.987,0],["장흥","전남",126.907,0],["강진","전남",126.767,1],["해남","전남",126.599,0],["영암","전남",126.697,0],["무안","전남",126.479,0],["함평","전남",126.517,1],["영광","전남",126.512,0],["장성","전남",126.784,0],["완도","전남",126.755,1],["진도","전남",126.263,1],["신안","전남",126.109,0],["포항","경북",129.365,0],["경주","경북",129.212,0],["김천","경북",128.12,0],["안동","경북",128.723,0],["구미","경북",128.336,0],["영주","경북",128.624,1],["영천","경북",128.939,1],["상주","경북",128.161,0],["문경","경북",128.199,0],["경산","경북",128.738,0],["의성","경북",128.697,1],["청송","경북",129.057,0],["영양","경북",129.112,1],["영덕","경북",129.37,0],["청도","경북",128.734,1],["고령","경북",128.263,1],["성주","경북",128.283,1],["칠곡","경북",128.398,0],["예천","경북",128.455,0],["봉화","경북",128.733,1],["울진","경북",129.4,1],["울릉","경북",130.905,1],["군위","대구",128.573,0],["창원","경남",128.681,0],["진주","경남",128.085,0],["통영","경남",128.433,1],["사천","경남",128.064,1],["김해","경남",128.881,0],["밀양","경남",128.749,0],["거제","경남",128.621,1],["양산","경남",129.034,0],["의령","경남",128.262,1],["함안","경남",128.407,1],["창녕","경남",128.495,0],["고성(경남)","경남",128.324,0],["남해","경남",127.892,1],["하동","경남",127.751,0],["산청","경남",127.874,1],["함양","경남",127.725,1],["거창","경남",127.909,1],["합천","경남",128.166,1],["제주","제주",126.522,0],["서귀포","제주",126.562,0]];
  if (false) module.exports = C; else g.SAJU_CITIES = C; })(typeof window !== 'undefined' ? window : globalThis);



/* ── engine.js ── */

// @ts-nocheck
/* hansol-myeongri v0.6.2에서 그대로 옮김 */
/*!
 * 한솔 명리상담 AI — 계산 엔진 v0.2 (로드맵 1단계, 규칙 다수설 확정)
 * 브라우저(전역 SajuEngine)와 Node(require) 양쪽에서 동작. AI는 계산에 관여하지 않는다.
 * 의존: calendar-data.js (SAJU_CAL_DATA) — 절입 시각·음력 표 1899–2101
 */
(function (root, factory) {
  if (false) module.exports = factory(require('./calendar-data.js'));
  else root.SajuEngine = factory(root.SAJU_CAL_DATA);
})(typeof window !== 'undefined' ? window : globalThis, function (CAL) {
  'use strict';

  // ───────────────── 기본 상수 ─────────────────
  var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var BRANCHES_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var ELEMENTS = ['목', '화', '토', '금', '수'];
  var ELEMENTS_HANJA = ['木', '火', '土', '金', '水'];
  var BRANCH_ELEMENT = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var BRANCH_YANG = [true, false, true, false, true, false, true, false, true, false, true, false];
  // 지장간: [여기, 중기, 정기] — 없는 칸은 null
  var HIDDEN = [
    [8, null, 9], [9, 7, 5], [4, 2, 0], [0, null, 1], [1, 9, 4], [4, 6, 2],
    [2, 5, 3], [3, 1, 5], [4, 8, 6], [6, null, 7], [7, 3, 4], [4, 0, 8]
  ];
  var TERM_NAMES = ['소한', '대한', '입춘', '우수', '경칩', '춘분', '청명', '곡우', '입하', '소만', '망종', '하지',
    '소서', '대서', '입추', '처서', '백로', '추분', '한로', '상강', '입동', '소설', '대설', '동지'];
  var TEN_GODS = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  var STAGES = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  var STAGE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // 일간별 장생 지지
  var SHINSAL12 = ['겁살', '재살', '천살', '지살', '연살', '월살', '망신살', '장성살', '반안살', '역마살', '육해살', '화개살'];
  var PILLAR_NAMES = ['시주', '일주', '월주', '연주'];

  var EPOCH = Date.UTC(1900, 0, 1);
  var MIN = 60000, DAY = 864e5;
  var dec = function (s) { return s.split(',').map(function (x) { return parseInt(x, 36); }); };
  var TERMS = dec(CAL.terms), L_START = dec(CAL.lunar), L_YM = dec(CAL.lunarYM);
  var SUPPORT = { from: 1900, to: 2100 };

  function mod(a, n) { return ((a % n) + n) % n; }
  function termMs(y, i) {
    var k = (y - CAL.Y0) * 24 + i;
    if (k < 0 || k >= TERMS.length) throw rangeError();
    return EPOCH + TERMS[k] * MIN;
  }
  function rangeError() { var e = new Error('지원 범위(' + SUPPORT.from + '–' + SUPPORT.to + '년) 밖의 날짜입니다.'); e.code = 'RANGE'; return e; }
  function ganzhi(stem, branch) { return { stem: stem, branch: branch, idx: mod(6 * stem - 5 * branch, 60), hanja: STEMS[stem] + BRANCHES[branch], ko: STEMS_KO[stem] + BRANCHES_KO[branch] }; }
  function fromIdx(i) { i = mod(i, 60); return ganzhi(i % 10, i % 12); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // ───────────────── 음력 ↔ 양력 ─────────────────
  function lunarAtDay(dn) {
    var lo = 0, hi = L_START.length - 2;
    if (dn < L_START[0] || dn >= L_START[L_START.length - 1]) throw rangeError();
    while (lo < hi) { var m = (lo + hi + 1) >> 1; if (L_START[m] <= dn) lo = m; else hi = m - 1; }
    var v = L_YM[lo];
    return { year: Math.floor(v / 100), month: Math.floor((v % 100) / 2), leap: v % 2 === 1, day: dn - L_START[lo] + 1, monthDays: L_START[lo + 1] - L_START[lo] };
  }
  function solarToLunar(y, m, d) { return lunarAtDay(Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY)); }
  function lunarToSolar(y, m, d, leap) {
    for (var i = 0; i < L_YM.length - 1; i++) {
      var v = L_YM[i];
      if (Math.floor(v / 100) === y && Math.floor((v % 100) / 2) === m && (v % 2 === 1) === !!leap) {
        var len = L_START[i + 1] - L_START[i];
        if (d < 1 || d > len) { var e = new Error('음력 ' + y + '년 ' + (leap ? '윤' : '') + m + '월은 ' + len + '일까지입니다.'); e.code = 'LUNAR_DAY'; throw e; }
        var dt = new Date(EPOCH + (L_START[i] + d - 1) * DAY);
        return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() };
      }
    }
    var err = new Error('음력 ' + y + '년에는 ' + (leap ? '윤' : '') + m + '월이 없습니다.'); err.code = 'LUNAR_MONTH'; throw err;
  }

  // ───────────────── 시간대(IANA) ─────────────────
  var fmtCache = {};
  function tzParts(ms, tz) {
    var f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    var o = {}; f.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = Number(p.value); });
    return o;
  }
  function tzOffsetMs(ms, tz) {
    var p = tzParts(ms, tz);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }
  // 벽시계 시각 → UTC. 서머타임 공백(존재하지 않는 시각)·중복(두 번 있는 시각)을 알린다.
  function zonedToUtc(wallMs, tz) {
    var cands = [];
    [tzOffsetMs(wallMs - DAY / 2, tz), tzOffsetMs(wallMs, tz), tzOffsetMs(wallMs + DAY / 2, tz)].forEach(function (off) {
      var u = wallMs - off;
      if (tzOffsetMs(u, tz) === off && cands.indexOf(u) < 0) cands.push(u);
    });
    cands.sort(function (a, b) { return a - b; });
    if (cands.length === 0) return { utc: wallMs - tzOffsetMs(wallMs, tz), warn: 'GAP' };
    return { utc: cands[0], warn: cands.length > 1 ? 'AMBIGUOUS' : null };
  }
  // 표준시 오프셋(서머타임 제외). 그 순간이 속한 오프셋 구간을 앞뒤로 찾아,
  // 구간 길이가 1년 미만이고 앞·뒤 구간보다 오프셋이 크면 서머타임으로 본다.
  // (1월·7월 최솟값 방식은 1954·1961년처럼 표준시 자체가 바뀐 해를 서머타임으로 잘못 본다)
  function standardOffsetMs(utc, tz) {
    var off = tzOffsetMs(utc, tz), STEP = 7 * DAY, LIM = 53;
    var prev = null, next = null, k;
    for (k = 1; k <= LIM; k++) { var a = tzOffsetMs(utc - k * STEP, tz); if (a !== off) { prev = a; break; } }
    for (k = 1; k <= LIM; k++) { var b = tzOffsetMs(utc + k * STEP, tz); if (b !== off) { next = b; break; } }
    if (prev !== null && next !== null && off > prev && off > next) return Math.max(prev, next);
    return off;
  }

  // 균시차(분): NOAA 근사식, 오차 약 ±0.5분
  function equationOfTime(utc) {
    var d = new Date(utc), y = d.getUTCFullYear();
    var doy = Math.floor((utc - Date.UTC(y, 0, 1)) / DAY) + 1;
    var leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    var g = 2 * Math.PI / (leap ? 366 : 365) * (doy - 1 + (d.getUTCHours() - 12) / 24);
    return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  }

  // ───────────────── 기둥 계산 ─────────────────
  function sajuYear(utc) { var y = new Date(utc).getUTCFullYear(); return utc >= termMs(y, 2) ? y : y - 1; }
  function yearPillar(utc) { return fromIdx(sajuYear(utc) - 4); }
  // 직전 절(節: 짝수 인덱스) 찾기
  function prevJie(utc) {
    var y = new Date(utc).getUTCFullYear();
    for (var yy = y; yy >= y - 1; yy--) for (var i = 22; i >= 0; i -= 2) { var t = termMs(yy, i); if (t <= utc) return { year: yy, i: i, ms: t }; }
    throw rangeError();
  }
  function nextJie(utc) {
    var y = new Date(utc).getUTCFullYear();
    for (var yy = y; yy <= y + 1; yy++) for (var i = 0; i < 24; i += 2) { var t = termMs(yy, i); if (t > utc) return { year: yy, i: i, ms: t }; }
    throw rangeError();
  }
  function monthPillar(utc) {
    var j = prevJie(utc), br = mod(j.i / 2 + 1, 12);
    var ys = yearPillar(utc).stem, mOff = mod(br - 2, 12);
    return ganzhi(mod((ys % 5) * 2 + 2 + mOff, 10), br);
  }
  function dayPillarOfDate(y, m, d) { return fromIdx(Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY) + 10); } // 1900-01-01 = 甲戌
  function hourBranch(minOfDay) { return mod(Math.floor((minOfDay + 60) / 120), 12); }

  // 벽시계(ms, UTC 필드를 현지 필드로 사용)로 일주·시주 결정
  function dayHourFromClock(clockMs, jasi, timeUnknown) {
    var d = new Date(clockMs), y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, dd = d.getUTCDate();
    var mins = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
    var late = mins >= 23 * 60, next = new Date(Date.UTC(y, m - 1, dd + 1));
    var nd = { y: next.getUTCFullYear(), m: next.getUTCMonth() + 1, d: next.getUTCDate() };
    var day = (late && jasi === 'joja') ? dayPillarOfDate(nd.y, nd.m, nd.d) : dayPillarOfDate(y, m, dd);
    var hour = null;
    if (!timeUnknown) {
      var hb = hourBranch(mins);
      var stemDay = late ? dayPillarOfDate(nd.y, nd.m, nd.d) : day; // 23시 이후 자시는 다음 날 일간으로 시두
      hour = ganzhi(mod((stemDay.stem % 5) * 2 + hb, 10), hb);
    }
    return { day: day, hour: hour, lateZi: late };
  }

  // ───────────────── 해석 보조 표 ─────────────────
  function tenGod(dayStem, stem) {
    if (stem === null || stem === undefined) return null;
    var de = Math.floor(dayStem / 2), xe = Math.floor(stem / 2), rel = mod(xe - de, 5);
    return TEN_GODS[rel][(dayStem % 2) === (stem % 2) ? 0 : 1];
  }
  function stage12(dayStem, branch) {
    var s = STAGE_START[dayStem];
    return STAGES[dayStem % 2 === 0 ? mod(branch - s, 12) : mod(s - branch, 12)];
  }
  function shinsal12(base, branch) {
    var jisal = [8, 5, 2, 11][base % 4];
    return SHINSAL12[mod(branch - (jisal - 3), 12)];
  }
  // 특수 신살(검수 대상 규칙표)
  var RULES = {
    cheoneul: { 0: [1, 7], 4: [1, 7], 6: [1, 7], 1: [0, 8], 5: [0, 8], 2: [11, 9], 3: [11, 9], 7: [2, 6], 8: [5, 3], 9: [5, 3] },
    munchang: [5, 6, 8, 9, 8, 9, 11, 0, 2, 3],
    yangin: { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 },
    hongyeom: [6, 6, 2, 7, 4, 4, 10, 9, 0, 8],
    baekho: ['甲辰', '乙未', '丙戌', '丁丑', '戊辰', '壬戌', '癸丑'],
    goegang: ['庚辰', '庚戌', '壬辰', '壬戌', '戊戌'],
    // v0.6 확대분(2026-10-13 승인, 다수설). 일간 → 지지
    hakdang: [11, 6, 2, 9, 2, 9, 5, 0, 8, 3],        // 학당귀인: 일간의 장생지
    mungok: [11, 0, 2, 3, 2, 3, 5, 6, 8, 9],         // 문곡귀인: 문창귀인과 충하는 자리
    taegeuk: { 0: [0, 6], 1: [0, 6], 2: [3, 9], 3: [3, 9], 4: [4, 10, 1, 7], 5: [4, 10, 1, 7], 6: [2, 11], 7: [2, 11], 8: [5, 8], 9: [5, 8] },
    cheonbok: [9, 8, 0, 11, 3, 2, 6, 5, 6, 5],       // 천복귀인
    cheongwan: [7, 4, 5, 2, 3, 9, 11, 8, 10, 6],     // 천관귀인
    gwangwi: [5, 5, 8, 8, 11, 11, 2, 2, 8, 8],       // 관귀학관: 관성(나를 극하는 오행)의 장생지
    geumyeo: [4, 5, 7, 8, 7, 8, 10, 11, 1, 2],       // 금여록
    amrok: [11, 10, 8, 7, 8, 7, 5, 4, 2, 1],         // 암록: 건록과 육합하는 자리
    // 글자 자체
    hyeonchimStems: [0, 7], hyeonchimBranches: [3, 6, 7, 8], // 현침살: 甲辛 · 卯午未申
    // 월지 → 천간(천덕은 일부 달이 지지)
    cheondeok: { 0: ['b', 5], 1: ['s', 6], 2: ['s', 3], 3: ['b', 8], 4: ['s', 8], 5: ['s', 7], 6: ['b', 11], 7: ['s', 0], 8: ['s', 9], 9: ['b', 2], 10: ['s', 2], 11: ['s', 1] },
    woldeok: [8, 6, 2, 0, 8, 6, 2, 0, 8, 6, 2, 0]   // 월덕귀인: 월지 삼합 — 申子辰 壬, 巳酉丑 庚, 寅午戌 丙, 亥卯未 甲 (월지 인덱스 순)
  };
  // 연지 → 지지
  function hongran(yb) { return mod(3 - yb, 12); }
  function cheonhui(yb) { return mod(9 - yb, 12); }
  function gosinGwasuk(yb) { var g = Math.floor(mod(yb + 1, 12) / 3); return [[2, 10], [5, 1], [8, 4], [11, 7]][g]; }
  // 특수 신살. at: 이 신살이 걸린 자리(간·지·주) — 근거 칩 이름에 쓴다
  function specialStars(dayStem, p, isDay, cx) {
    var out = [];
    if (!p) return out;
    function add(name, at) { out.push({ name: name, at: at }); }
    var b = p.branch, s = p.stem;
    if ((RULES.cheoneul[dayStem] || []).indexOf(b) >= 0) add('천을귀인', '지');
    if (RULES.cheonbok[dayStem] === b) add('천복귀인', '지');
    if (RULES.cheongwan[dayStem] === b) add('천관귀인', '지');
    if ((RULES.taegeuk[dayStem] || []).indexOf(b) >= 0) add('태극귀인', '지');
    if (RULES.munchang[dayStem] === b) add('문창귀인', '지');
    if (RULES.mungok[dayStem] === b) add('문곡귀인', '지');
    if (RULES.hakdang[dayStem] === b) add('학당귀인', '지');
    if (RULES.gwangwi[dayStem] === b) add('관귀학관', '지');
    if (RULES.geumyeo[dayStem] === b) add('금여록', '지');
    if (RULES.amrok[dayStem] === b) add('암록', '지');
    if (cx && cx.monthBranch != null) {
      var cd = RULES.cheondeok[cx.monthBranch];
      if ((cd[0] === 's' && cd[1] === s) || (cd[0] === 'b' && cd[1] === b)) add('천덕귀인', cd[0] === 's' ? '간' : '지');
      if (RULES.woldeok[cx.monthBranch] === s) add('월덕귀인', '간');
    }
    if (cx && cx.yearBranch != null) {
      if (hongran(cx.yearBranch) === b) add('홍란', '지');
      if (cheonhui(cx.yearBranch) === b) add('천희', '지');
      var gg = gosinGwasuk(cx.yearBranch);
      if (gg[0] === b) add('고신', '지');
      if (gg[1] === b) add('과숙', '지');
    }
    if (RULES.yangin[dayStem] === b) add('양인', '지');
    if (RULES.hongyeom[dayStem] === b) add('홍염', '지');
    var hs = RULES.hyeonchimStems.indexOf(s) >= 0, hb = RULES.hyeonchimBranches.indexOf(b) >= 0;
    if (hs || hb) add('현침', hs && hb ? '주' : hs ? '간' : '지');
    if (RULES.baekho.indexOf(p.hanja) >= 0) add('백호', '주');
    if (isDay && RULES.goegang.indexOf(p.hanja) >= 0) add('괴강', '주'); // 다수설: 일주에만 적용
    return out;
  }
  function describe(p, dayStem, base, isDay, cx) {
    if (!p) return null;
    var hid = HIDDEN[p.branch];
    var st = specialStars(dayStem, p, isDay, cx);
    return {
      hanja: p.hanja, ko: p.ko, stem: p.stem, branch: p.branch,
      stemElement: ELEMENTS[Math.floor(p.stem / 2)], branchElement: ELEMENTS[BRANCH_ELEMENT[p.branch]],
      stemYang: p.stem % 2 === 0, branchYang: BRANCH_YANG[p.branch],
      stemTenGod: isDay ? '일간' : tenGod(dayStem, p.stem),
      branchTenGod: tenGod(dayStem, hid[2]),
      hidden: hid.map(function (s, k) { return s === null ? null : { stem: STEMS[s], role: ['여기', '중기', '정기'][k], tenGod: tenGod(dayStem, s) }; }).filter(Boolean),
      stage: stage12(dayStem, p.branch),      // 봉법: 일간을 이 지지에 대어 봄
      stageSelf: stage12(p.stem, p.branch),   // 거법: 이 기둥의 천간이 자기 지지에 앉은 자리(자좌)
      shinsal12: shinsal12(base, p.branch),
      stars: st.map(function (x) { return x.name; }),
      starsAt: st
    };
  }

  // ───────────────── 합충형파해 ─────────────────
  var STEM_HAP = [[0, 5, '토'], [1, 6, '금'], [2, 7, '수'], [3, 8, '목'], [4, 9, '화']];
  var STEM_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  var YUKHAP = [[0, 1, '토'], [2, 11, '목'], [3, 10, '화'], [4, 9, '금'], [5, 8, '수'], [6, 7, '화']];
  var SAMHAP = [[8, 0, 4, '수'], [11, 3, 7, '목'], [2, 6, 10, '화'], [5, 9, 1, '금']];
  var BANGHAP = [[2, 3, 4, '목'], [5, 6, 7, '화'], [8, 9, 10, '금'], [11, 0, 1, '수']];
  var PA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];
  var HAE = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
  var WONJIN = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]];
  var GWIMUN = [[0, 9], [1, 6], [2, 7], [3, 8], [4, 11], [5, 10]];
  // 암합(다수설): 두 지지의 지장간 정기끼리 천간합 — 子戌(癸戊) 丑寅(己甲) 寅未(甲己) 卯申(乙庚) 午亥(丁壬)
  var AMHAP = [[0, 10, '癸戊 합'], [1, 2, '己甲 합'], [2, 7, '甲己 합'], [3, 8, '乙庚 합'], [6, 11, '丁壬 합']];
  var HYEONG_GROUPS = [[2, 5, 8, '인사신 삼형'], [1, 10, 7, '축술미 삼형']];
  var SELF_HYEONG = [4, 6, 9, 11];
  function pairIn(list, a, b) { for (var i = 0; i < list.length; i++) { var x = list[i]; if ((x[0] === a && x[1] === b) || (x[0] === b && x[1] === a)) return x; } return null; }

  function relations(pillars) { // pillars: [시,일,월,연] (시주 없으면 null)
    var st = [], br = [], idx = [];
    pillars.forEach(function (p, i) { if (p) { idx.push(i); } });
    var res = { stems: [], branches: [] };
    function add(list, type, ids, note) { list.push({ type: type, pillars: ids.map(function (i) { return PILLAR_NAMES[i]; }), chars: ids.map(function (i) { return list === res.stems ? STEMS[pillars[i].stem] : BRANCHES[pillars[i].branch]; }).join(''), note: note || '' }); }
    for (var a = 0; a < idx.length; a++) for (var b = a + 1; b < idx.length; b++) {
      var i = idx[a], j = idx[b], P = pillars[i], Q = pillars[j], x;
      if ((x = pairIn(STEM_HAP, P.stem, Q.stem))) add(res.stems, '천간합', [i, j], x[2] + ' 기운');
      if (pairIn(STEM_CHUNG, P.stem, Q.stem)) add(res.stems, '천간충', [i, j]);
      var u = P.branch, v = Q.branch;
      if ((x = pairIn(YUKHAP, u, v))) add(res.branches, '육합', [i, j], x[2] + ' 기운');
      SAMHAP.forEach(function (g) { // 반합: 왕지(가운데 글자) 포함 두 글자
        if (u !== v && g.indexOf(u) >= 0 && g.indexOf(v) >= 0 && g.indexOf(u) < 3 && g.indexOf(v) < 3 && (u === g[1] || v === g[1])) add(res.branches, '반합', [i, j], g[3] + ' 기운');
      });
      if (mod(u - v, 12) === 6) add(res.branches, '충', [i, j]);
      HYEONG_GROUPS.forEach(function (g) { if (u !== v && g.indexOf(u) >= 0 && g.indexOf(v) >= 0 && g.indexOf(u) < 3 && g.indexOf(v) < 3) add(res.branches, '형', [i, j], g[3]); });
      if ((u === 0 && v === 3) || (u === 3 && v === 0)) add(res.branches, '형', [i, j], '자묘 상형');
      if (u === v && SELF_HYEONG.indexOf(u) >= 0) add(res.branches, '형', [i, j], '자형');
      if (pairIn(PA, u, v)) add(res.branches, '파', [i, j]);
      if (pairIn(HAE, u, v)) add(res.branches, '해', [i, j]);
      if (pairIn(WONJIN, u, v)) add(res.branches, '원진', [i, j]);
      if (pairIn(GWIMUN, u, v)) add(res.branches, '귀문', [i, j]);
      if ((x = pairIn(AMHAP, u, v))) add(res.branches, '암합', [i, j], '지장간 정기 ' + x[2]);
    }
    // 삼합·방합(세 글자 모두), 삼형(세 글자 모두)
    function triple(groups, type) {
      groups.forEach(function (g) {
        var ids = [g[0], g[1], g[2]].map(function (c) { for (var k = 0; k < idx.length; k++) if (pillars[idx[k]].branch === c) return idx[k]; return -1; });
        if (ids.indexOf(-1) < 0) add(res.branches, type, ids, g[3] + (type === '형' ? '' : ' 기운'));
      });
    }
    triple(SAMHAP, '삼합'); triple(BANGHAP, '방합'); triple(HYEONG_GROUPS, '형');
    return res;
  }

  function elementCount(pillars) {
    var c = [0, 0, 0, 0, 0];
    pillars.forEach(function (p) { if (!p) return; c[Math.floor(p.stem / 2)]++; c[BRANCH_ELEMENT[p.branch]]++; });
    var o = {}; ELEMENTS.forEach(function (e, i) { o[e] = c[i]; }); return o;
  }

  // ───────────────── 메인 계산 ─────────────────
  /**
   * input: { calendar:'solar'|'lunar', year, month, day, leap, hour, minute, timeUnknown,
   *          gender:'M'|'F', longitude, timeZone, placeName }
   * options: { jasi:'yaja'|'joja', useSolarTime:true, shinsalBase:'year'|'day', dst:'auto'|'off', seunFrom, wolunYear }
   */
  function calculate(input, options) {
    options = Object.assign({ jasi: 'yaja', useSolarTime: true, shinsalBase: 'year', dst: 'auto' }, options || {});
    var warnings = [];
    var tz = input.timeZone || 'Asia/Seoul';
    var lon = Number(input.longitude);
    if (!isFinite(lon) || lon < -180 || lon > 180) throw Object.assign(new Error('출생지 경도가 올바르지 않습니다.'), { code: 'LON' });

    // 1) 양력 날짜 확정
    var sd = input.calendar === 'lunar' ? lunarToSolar(+input.year, +input.month, +input.day, !!input.leap) : { year: +input.year, month: +input.month, day: +input.day };
    if (sd.year < SUPPORT.from || sd.year > SUPPORT.to) throw rangeError();
    var chk = new Date(Date.UTC(sd.year, sd.month - 1, sd.day));
    if (chk.getUTCMonth() + 1 !== sd.month || chk.getUTCDate() !== sd.day) throw Object.assign(new Error('존재하지 않는 날짜입니다.'), { code: 'DATE' });
    var timeUnknown = !!input.timeUnknown;
    var hh = timeUnknown ? 12 : +input.hour, mi = timeUnknown ? 0 : +input.minute;
    if (timeUnknown) warnings.push('출생 시각을 모르므로 시주를 비우고, 연·월주 경계와 대운은 정오(12:00) 기준으로 계산했습니다.');
    // 시진만 아는 경우: 시진의 가운데 시각(자시는 당일 0:30 또는 전날 밤 23:30)으로 놓고, 분 단위 보정 없이 그 시진으로 시주를 세운다
    var sijin = (input.sijin === null || input.sijin === undefined || input.sijin === '') ? null : input.sijin;
    if (!timeUnknown && sijin !== null) {
      if (sijin === 'yaja') { hh = 23; mi = 30; } else { var sb = +sijin; hh = sb === 0 ? 0 : sb * 2; mi = sb === 0 ? 30 : 0; }
      options = Object.assign({}, options, { useSolarTime: false });
      warnings.push('시진만 입력되어 ' + (sijin === 'yaja' ? '밤 자시(23–24시)' : +sijin === 0 ? '새벽 자시(0–1시)' : BRANCHES_KO[+sijin] + '시') + '의 가운데 시각으로 계산했습니다. 진태양시 보정은 적용하지 않으며, 절입 시각 근처라면 월주가 달라질 수 있습니다.');
    }

    // 2) UTC 순간
    var wall = Date.UTC(sd.year, sd.month - 1, sd.day, hh, mi);
    var z = zonedToUtc(wall, tz);
    // 서머타임 적용 여부: 'auto' = 시간대 자료대로(기록 시각을 당시 서머타임 시계로 봄), 'off' = 기록 시각을 표준시로 봄
    var dstMode = options.dst === 'off' ? 'off' : 'auto';
    var dstAt = tzOffsetMs(z.utc, tz) - standardOffsetMs(z.utc, tz); // 그 날짜에 시행 중이던 서머타임(ms)
    var dstSkipped = 0;
    if (dstMode === 'off' && dstAt > 0) { z = { utc: wall - standardOffsetMs(z.utc, tz), warn: null }; dstSkipped = dstAt / MIN; }
    if (z.warn === 'GAP') warnings.push('입력한 시각은 서머타임 전환으로 시계에 존재하지 않는 시각입니다. 기록을 다시 확인하세요.');
    if (z.warn === 'AMBIGUOUS') warnings.push('입력한 시각은 서머타임 해제로 두 번 있었던 시각입니다. 앞쪽 시각으로 계산했습니다.');
    if (!timeUnknown && sijin === null && dstMode === 'auto' && dstAt > 0) warnings.push('출생 당시 서머타임(+' + Math.round(dstAt / MIN) + '분)이 시행 중이어서, 입력한 시각을 서머타임 시계로 보고 계산했습니다. 기록된 시각이 서머타임이 아닌 표준시라면 계산 기준의 [서머타임]을 [적용 안 함]으로 바꾸십시오. 시주가 달라질 수 있습니다.');
    if (!timeUnknown && sijin === null && dstSkipped) warnings.push('서머타임 적용 안 함: 출생 당시 서머타임(+' + Math.round(dstSkipped) + '분) 기간이지만, 입력한 시각을 표준시로 보고 계산했습니다.');
    var utc = z.utc;
    var stdMs = standardOffsetMs(utc, tz), offMs = dstMode === 'off' ? stdMs : tzOffsetMs(utc, tz);

    // 3) 진태양시 보정 내역(분)
    var meridian = stdMs / 3600e3 * 15;
    var corr = {
      clockOffset: offMs / MIN, standardOffset: stdMs / MIN, dst: (offMs - stdMs) / MIN, dstMode: dstMode, dstSkipped: dstSkipped,
      meridian: meridian, longitude: lon,
      longitudeMin: (lon - meridian) * 4,
      eotMin: equationOfTime(utc)
    };
    corr.totalMin = -corr.dst + corr.longitudeMin + corr.eotMin;
    var solarClock = utc + (lon * 4 + corr.eotMin) * MIN; // UTC 필드 = 진태양시 현지 필드
    var stdClock = wall; // 입력한 벽시계 그대로(보정 없음)
    var fmt = function (ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) + ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()); };
    corr.solarTime = fmt(solarClock); corr.wallTime = fmt(wall);

    // 4) 원국
    var Y = yearPillar(utc), M = monthPillar(utc);
    var useClock = options.useSolarTime ? solarClock : stdClock;
    var useClock2 = useClock; var DH = dayHourFromClock(useClock2, options.jasi, timeUnknown);
    var DHstd = dayHourFromClock(stdClock, options.jasi, timeUnknown);
    var pillars = [DH.hour, DH.day, M, Y];
    var dayStem = DH.day.stem;
    var base = options.shinsalBase === 'day' ? DH.day.branch : Y.branch;
    var cx = { yearBranch: Y.branch, monthBranch: M.branch };
    var chart = pillars.map(function (p, i) { return describe(p, dayStem, base, i === 1, cx); });

    var compare = {
      day: DHstd.day.hanja, hour: DHstd.hour ? DHstd.hour.hanja : null,
      dayDiffers: DHstd.day.idx !== DH.day.idx,
      hourDiffers: !!(DH.hour && DHstd.hour && DH.hour.idx !== DHstd.hour.idx)
    };
    if (options.useSolarTime && (compare.dayDiffers || compare.hourDiffers))
      warnings.push('진태양시 보정으로 ' + (compare.dayDiffers ? '일주' : '') + (compare.dayDiffers && compare.hourDiffers ? '와 ' : '') + (compare.hourDiffers ? '시주' : '') + '가 표준시 결과와 달라집니다.');
    if (DH.lateZi) warnings.push('23시 이후 출생(' + (options.jasi === 'yaja' ? '야자시: 일주는 당일' : '조자시: 일주는 다음 날') + ')입니다. 학파에 따라 일주가 달라질 수 있습니다.');

    // 절입 경계 근접 경고(±2시간)
    var pj = prevJie(utc), nj = nextJie(utc);
    [[pj, utc - pj.ms], [nj, nj.ms - utc]].forEach(function (x) {
      if (x[1] < 2 * 3600e3) warnings.push(TERM_NAMES[x[0].i] + ' 절입 시각과 ' + Math.round(x[1] / MIN) + '분 차이입니다. 월주(입춘이면 연주도) 경계 사례이니 출생 시각을 확인하세요.');
    });

    // 5) 대운
    var male = input.gender === 'M';
    var forward = (Y.stem % 2 === 0) === male;
    var target = forward ? nj : pj;
    var days = Math.abs(target.ms - utc) / DAY;
    var daeunNum = Math.max(1, Math.round(days / 3));
    var exactY = Math.floor(days / 3), exactM = Math.floor((days - exactY * 3) * 4);
    var daeun = [];
    for (var k = 1; k <= 10; k++) {
      var p = fromIdx(M.idx + (forward ? k : -k));
      var d = describe(p, dayStem, base, false, cx);
      d.age = daeunNum + 10 * (k - 1);
      d.startYear = sd.year + d.age; // 만 나이 기준 대략 연도
      daeun.push(d);
    }

    // 6) 세운·월운
    var nowYear = new Date().getFullYear();
    var seunFrom = options.seunFrom || nowYear;
    var seun = [];
    for (var s = 0; s < 10; s++) { var yy = seunFrom + s; var dp = describe(fromIdx(yy - 4), dayStem, base, false, cx); dp.year = yy; seun.push(dp); }
    var wy = options.wolunYear || nowYear, ys = mod(wy - 4, 10), wolun = [];
    for (var w = 0; w < 12; w++) {
      var br = mod(2 + w, 12), wp = describe(ganzhi(mod((ys % 5) * 2 + 2 + w, 10), br), dayStem, base, false, cx);
      var ti = 2 + 2 * w, ty = wy + (ti >= 24 ? 1 : 0);
      wp.term = TERM_NAMES[ti % 24]; wp.startsAt = fmtKST(termMs(ty, ti % 24));
      wp.monthLabel = (w < 11 ? (w + 2) : 1) + '월'; wolun.push(wp);
    }

    var lunar = solarToLunar(sd.year, sd.month, sd.day);
    return {
      version: '0.6',
      input: { solar: sd, lunar: lunar, timeUnknown: timeUnknown, sijin: timeUnknown ? null : sijin, gender: male ? '남' : '여', placeName: input.placeName || '', timeZone: tz },
      options: options,
      correction: corr,
      chart: { hour: chart[0], day: chart[1], month: chart[2], year: chart[3] },
      dayMaster: { stem: STEMS[dayStem], ko: STEMS_KO[dayStem], element: ELEMENTS[Math.floor(dayStem / 2)], yang: dayStem % 2 === 0 },
      elements: elementCount(pillars),
      relations: relations(pillars),
      standardCompare: compare,
      daeun: { forward: forward, number: daeunNum, exact: exactY + '년 ' + exactM + '개월', daysToTerm: Math.round(days * 100) / 100, termName: TERM_NAMES[target.i], list: daeun },
      seun: seun,
      wolun: { year: wy, list: wolun },
      terms: { prev: { name: TERM_NAMES[pj.i], at: fmtKST(pj.ms) }, next: { name: TERM_NAMES[nj.i], at: fmtKST(nj.ms) } },
      warnings: warnings
    };
  }
  function fmtKST(ms) { var d = new Date(ms + 9 * 3600e3); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) + ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()); }

  return {
    version: '0.6', SUPPORT: SUPPORT, KASI_YEARS: CAL.kasiYears || [],
    STEMS: STEMS, BRANCHES: BRANCHES, STEMS_KO: STEMS_KO, BRANCHES_KO: BRANCHES_KO, ELEMENTS: ELEMENTS, ELEMENTS_HANJA: ELEMENTS_HANJA,
    TERM_NAMES: TERM_NAMES, HIDDEN: HIDDEN, RULES: RULES, STAGE_START: STAGE_START,
    calculate: calculate,
    solarToLunar: solarToLunar, lunarToSolar: lunarToSolar,
    equationOfTime: equationOfTime, zonedToUtc: zonedToUtc, tzOffsetMs: tzOffsetMs,
    yearPillar: yearPillar, monthPillar: monthPillar, dayPillarOfDate: dayPillarOfDate, dayHourFromClock: dayHourFromClock,
    termMs: termMs, tenGod: tenGod, stage12: stage12, specialStars: specialStars, standardOffsetMs: standardOffsetMs, hongran: hongran, cheonhui: cheonhui, gosinGwasuk: gosinGwasuk, shinsal12: shinsal12, relations: relations, fromIdx: fromIdx, ganzhi: ganzhi
  };
});

