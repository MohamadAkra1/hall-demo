import{i,t}from"./assets-B5bjoaZQ.js";import{c,g as r}from"./db-BWW5wOY9.js";import{u}from"./inputs-D_axUJvB.js";import{_ as s}from"./session-CEzK5Etf.js";import{o}from"./route-ClWnpBxK.js";import{a}from"./events-HhebpBk-.js";import{i as n}from"./invitations-CEr0bePu.js";import{t as l}from"./renders-BPtiYhAR.js";async function e(t){let{data:c,info:r}=await i(t).jpeg({quality:92,chromaSubsampling:`4:4:4`}).toBuffer({resolveWithObject:!0}),u=Math.round(360*r.height/r.width),s=`q 360 0 0 ${u} 0 0 cm /I Do Q`,o=[],a=[],n=0,l=i=>{let t=typeof i==`string`?Buffer.from(i,`latin1`):i;o.push(t),n+=t.length},e=(i,t,c)=>{a[i]=n,l(`${i} 0 obj
${t}
`),c&&(l(`stream
`),l(c),l(`
endstream
`)),l(`endobj
`)};l(`%PDF-1.4
%âãÏÓ
`),e(1,`<</Type/Catalog/Pages 2 0 R>>`),e(2,`<</Type/Pages/Kids[3 0 R]/Count 1>>`),e(3,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 360 ${u}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`),e(4,`<</Type/XObject/Subtype/Image/Width ${r.width}/Height ${r.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${c.length}>>`,c),e(5,`<</Length ${s.length}>>`,Buffer.from(s));let d=n;return l(`xref
0 6
0000000000 65535 f 
${a.slice(1).map(i=>`${String(i).padStart(10,`0`)} 00000 n 
`).join(``)}trailer
<</Size 6/Root 1 0 R>>
startxref
${d}
%%EOF
`),Buffer.concat(o)}var d=o({roles:[`hall_owner`,`hall_admin`,`event_user`],params:u,query:r({format:c([`png`,`pdf`]).default(`png`)})},async({trx:i,session:c,params:r,query:u})=>{let o=await n(i,r.id);if(await a(i,c,o.event_id,`guests.manage`),c.role===`event_user`&&o.created_by!==c.userId)throw s();let d=await l(i,o);return u.format===`pdf`?t(await e(d),`application/pdf`,`private, no-store`):t(d,`image/png`,`private, no-store`)});export{d as GET};