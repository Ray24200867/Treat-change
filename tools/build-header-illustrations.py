"""Legacy SVG artwork generator; superseded by the people WebP illustrations.

The current website uses img/headers/people and header-art-prompts.json.
Running this only recreates the unused previous SVG files.
"""
from pathlib import Path
R='#E4002B';B='#00508C';G='#3FA535';D='#30302E';C='#FFF9ED';L='#DCEBF7';P='#FFE6EB';M='#E3F4DE'
def path(d,fill='none',stroke=D,w=5):
 if stroke=='none':stroke=D;w=2.5
 return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def circle(x,y,r,c):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{D}" stroke-width="2.4"/>'
def rect(x,y,w,h,c,rx=12):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{D}" stroke-width="2.6"/>'
def puzzle(c=B):
 return path('M-25 -77 H-8 C-16 -97 16 -97 8 -77 H27 V-61 C46 -69 46 -39 27 -47 V-29 H8 C17 -10 -17 -10 -8 -29 H-25 V-46 C-44 -38 -44 -70 -25 -62Z',c,D,2.7)
def person(x,y,c=B,skin='#C78F6A',scale=1,pose=0):
 # White outlined shirts, raised hands and colourful puzzle pieces match the reference.
 a=path('M-10 -31 V-17 Q0 -8 10 -17 V-31','white',D,2.5)
 a+=path('M-11 -22 Q-25 -24 -31 -9 L-27 12 L-22 34 Q0 28 22 34 L27 9 L32 -10 Q24 -24 11 -22 L0 -12Z','white',D,2.8)
 a+=path('M-12 -22 L-6 -3 L0 -12 L7 -3 L12 -22',stroke=D,w=2)
 a+=path('M0 -7 V28 M-12 34 L-15 59 M13 34 L17 59',stroke=D,w=2.8)
 a+=path('M-27 -12 Q-45 -5 -42 -26 L-33 -60 M28 -12 Q45 -4 44 -28 L34 -60','white',D,2.8)
 a+=path('M-40 -36 L-28 -32 M29 -32 L42 -36',stroke=D,w=2)
 a+=puzzle(c)
 a+=path('M-36 -58 Q-42 -71 -33 -75 L-24 -79 Q-20 -77 -24 -74 L-31 -69 M-30 -65 L-23 -70 M-29 -61 L-22 -66 M34 -57 Q40 -71 32 -75 L23 -79 Q19 -77 23 -73 L30 -69 M29 -65 L22 -70 M28 -61 L22 -66','white',D,2.3)
 return f'<g transform="translate({x} {y}) scale({scale})">{a}</g>'
def star(x,y,c=G,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+path('M0 -22 L7 -7 L24 -5 L11 6 L14 23 L0 15 L-14 23 L-11 6 L-24 -5 L-7 -7Z',c,'none')+'</g>'
def book(x=112,y=115):return rect(x,y,78,102,B,8)+rect(x+78,y,78,102,G,8)+path(f'M{x+78} {y+9} V{y+94}',stroke=C,w=4)+path(f'M{x+15} {y+24} H{x+57} M{x+15} {y+40} H{x+57} M{x+95} {y+24} H{x+137} M{x+95} {y+40} H{x+137}',stroke=C,w=4)
def heart(x,y,c=R,s=1):return f'<g transform="translate({x} {y}) scale({s})">'+path('M0 22 C-66 -14 -40 -62 -8 -39 L0 -30 L8 -39 C40 -62 66 -14 0 22Z',c,'none')+'</g>'
def paper():return rect(116,64,165,198,C,17)+rect(139,46,118,31,B,12)+path('M143 124 H250 M143 156 H226 M143 188 H241 M143 220 H204',stroke=B,w=7)
def calendar():return rect(95,74,208,168,C,18)+rect(95,74,208,45,R,18)+path('M139 58 V89 M259 58 V89',stroke=B,w=9)+''.join(circle(x,y,9,G if (x+y)%3 else R) for y in [149,184,218] for x in [137,179,221,263])
def laptop():return rect(108,92,184,126,B,12)+rect(121,105,158,98,C,4)+path('M92 221 H308 L327 243 H74Z',G,'none')
def speech(x,y,c=B):return path(f'M{x} {y} h88 q12 0 12 12 v40 q0 12 -12 12 h-45 l-23 19 4 -19 h-24 q-12 0 -12 -12 v-40 q0 -12 12 -12Z',c,'none')
scenes={}
scenes['welcome']=person(105,205,B,scale=.9,pose=1)+person(199,186,G,skin='#E6B894',scale=1.15,pose=1)+person(296,211,R,skin='#8E5C44',scale=.85,pose=1)+heart(200,65,s=.6)
scenes['governance']=circle(200,165,77,C)+rect(111,160,178,68,G,34)+person(82,174,B,scale=.7)+person(317,174,R,skin='#E6B894',scale=.7)+person(200,93,B,skin='#8E5C44',scale=.65)+rect(164,177,71,29,C,5)
scenes['finance']=paper()+rect(144,199,21,37,G,3)+rect(181,174,21,62,R,3)+rect(218,145,21,91,B,3)+circle(92,237,27,G)+circle(301,228,34,R)+path('M284 229 L297 241 L319 213',stroke=C,w=6)
scenes['inclusion']=path('M66 224 Q200 45 334 224',stroke=G,w=31)+path('M53 243 H347',stroke=B,w=8)+person(113,194,B,scale=.65,pose=1)+person(280,193,R,skin='#E6B894',scale=.65,pose=1)+heart(202,80,s=.65)
scenes['activities']=calendar()+circle(301,243,37,G)+path('M280 216 Q309 240 283 270 M268 245 H335',stroke=C,w=4)+star(75,75,R,.75)
scenes['reviews']=rect(80,94,176,154,B,15)+rect(105,63,210,163,C,15)+path('M121 204 L171 133 L209 174 L244 122 L299 204Z',G,'none')+circle(263,99,17,R)+circle(87,250,24,R)+path('M80 239 L99 250 L80 262Z',C,'none')
scenes['education']=rect(80,60,240,131,B,14)+path('M116 101 H220 M116 128 H193 M258 91 L276 109 L253 144',stroke=C,w=7)+person(119,242,R,scale=.65)+person(280,240,G,skin='#8E5C44',scale=.65)+book(163,211)
scenes['experiences']=path('M50 245 L146 84 L229 245Z',G,'none')+path('M146 84 L115 137 L160 126 L184 158Z',C,'none')+path('M173 245 L264 113 L352 245Z',B,'none')+circle(302,68,27,R)+path('M86 177 Q72 229 116 258',stroke=B,w=4)+path('M73 121 L103 155 L77 184 L48 152Z',R,'none')
scenes['youth']=person(109,211,B,scale=.9,pose=1)+person(285,210,G,skin='#8E5C44',scale=.9,pose=1)+speech(168,74,R)+star(211,109,C,.55)+path('M90 270 Q200 296 310 270',stroke=B,w=7)
scenes['training']=laptop()+person(87,229,R,scale=.7)+person(314,227,G,skin='#8E5C44',scale=.7)+star(201,160,G,1.1)
scenes['partners']=path('M62 140 L126 105 L183 137 L136 215 L69 183Z',B,'none')+path('M338 140 L274 105 L217 137 L264 215 L331 183Z',G,'none')+path('M136 142 L184 117 L214 126 L257 172 L222 209 L186 213 L144 184 L170 151',C,D,4)+heart(200,64,s=.7)
scenes['volunteer']=person(111,205,B,scale=1,pose=1)+person(284,232,G,skin='#E6B894',scale=.68,pose=1)+heart(210,113,s=1.1)+star(322,77,R,.65)
scenes['scholarships']=book(123,161)+star(202,100,R,1.4)+star(105,100,G,.7)+star(303,133,B,.7)
scenes['potential']=book(119,173)+path('M200 191 V110',stroke=G,w=8)+path('M199 151 Q144 155 155 113 Q191 111 199 151 M201 134 Q250 133 247 91 Q207 91 201 134Z',G,'none')+star(116,91,R,.75)+star(303,177,R,.7)
scenes['leader']=person(145,211,B,scale=1.05,pose=1)+path('M255 59 V267',stroke=D,w=7)+path('M259 61 L329 75 L307 116 L259 107Z',R,'none')+star(219,166,G,.8)
scenes['park']=path('M76 222 Q146 101 222 236 Q267 290 330 165',stroke=C,w=36)+rect(67,151,13,105,B,5)+circle(73,124,45,G)+rect(293,121,12,121,B,5)+circle(300,100,36,G)+path('M184 102 Q158 73 184 49 Q210 73 184 102Z',R,'none')+circle(184,70,7,C)
scenes['research']=paper()+circle(268,183,49,G)+circle(268,183,31,C)+path('M302 218 L340 258',stroke=B,w=18)+rect(248,173,10,24,R,2)+rect(265,161,10,36,B,2)
scenes['homeplay']=person(95,204,B,scale=.9)+person(287,223,G,skin='#E6B894',scale=.7)+rect(145,223,52,49,R,8)+rect(199,223,55,49,B,8)+path('M170 174 L200 219 H140Z',G,'none')+circle(232,190,25,C)
scenes['documents']=rect(73,111,172,145,B,14)+rect(98,74,172,163,G,14)+paper()+rect(145,103,106,12,R,4)
scenes['media']=rect(91,106,163,121,B,19)+circle(172,168,38,C)+circle(172,168,24,G)+rect(114,86,57,25,R,7)+rect(283,93,26,93,R,13)+path('M270 149 V166 Q296 201 322 166 V149 M296 190 V242 M272 246 H320',stroke=B,w=7)+speech(81,43,G)
scenes['contact']=rect(77,113,184,129,C,14)+path('M81 122 L168 189 L254 122',stroke=B,w=6)+path('M83 231 L142 177 M253 231 L198 177',stroke=G,w=5)+rect(269,70,65,132,B,14)+rect(278,85,47,95,M,5)+circle(301,191,4,C)+heart(166,92,s=.55)
scenes['donate']=heart(199,134,s=1.5)+path('M66 202 Q103 160 139 205 L197 228 L236 211 Q255 201 265 219 L231 256 L146 271 L75 244Z',C,D,4)+circle(294,221,31,G)+circle(325,165,22,R)+path('M286 220 L294 229 L307 212',stroke=C,w=5)
scenes['terms']=paper()+circle(269,222,44,G)+path('M246 222 L264 237 L294 202',stroke=C,w=9)
scenes['privacy']=path('M115 91 L200 61 L285 91 V157 Q285 230 200 275 Q115 230 115 157Z',B,'none')+rect(161,135,78,75,C,13)+path('M176 139 V119 Q200 90 224 119 V139',stroke=G,w=12)+circle(200,168,9,R)+path('M200 172 V188',stroke=R,w=7)
scenes['parents']=person(112,203,B,scale=1.1)+person(284,203,G,skin='#E6B894',scale=1.1)+person(200,238,R,skin='#8E5C44',scale=.68,pose=1)+heart(201,68,s=.7)
scenes['resources']=book(103,161)+path('M296 70 V262',stroke=B,w=9)+path('M247 91 H326 L346 115 L326 138 H247Z',G,'none')+path('M326 155 H249 L229 178 L249 200 H326Z',R,'none')+star(104,93,R,.8)
scenes['ambassador']=person(123,211,B,scale=1,pose=1)+person(284,211,G,skin='#8E5C44',scale=.9,pose=1)+circle(208,122,42,R)+star(208,121,C,1)+path('M188 159 L180 204 L208 191 L230 208 L227 158Z',R,'none')
scenes['kinball']=circle(203,177,83,R)+path('M124 168 Q199 198 270 120 M165 101 Q237 164 218 258',stroke=C,w=5)+person(83,219,B,scale=.65,pose=1)+person(319,220,G,skin='#8E5C44',scale=.65,pose=1)
scenes['sailing']=path('M80 222 H328 L296 266 H116Z',B,'none')+path('M201 53 V222',stroke=D,w=7)+path('M190 63 L190 209 L87 209Z',C,'none')+path('M211 92 L289 209 H211Z',R,'none')+path('M54 282 Q84 260 115 282 T177 282 T239 282 T301 282 T363 282',stroke=G,w=8)
scenes['spark']=rect(142,123,115,80,R,26)+circle(265,164,32,R)+circle(265,164,15,C)+rect(151,91,38,40,B,5)+path('M163 95 Q85 70 104 155',stroke=G,w=8)+path('M297 96 L316 68 M315 116 L347 106',stroke=B,w=8)+star(97,228,G,1)+circle(299,246,24,B)
for name,scene in scenes.items():
 backdrop=path('M52 141 Q32 77 111 62 Q182 17 263 64 Q355 64 357 155 Q380 236 309 276 Q230 308 139 279 Q49 277 52 211Z','#FFFFFF','none',1.4)+f'<g transform="translate(330 67) scale(.33)">{puzzle(G)}</g>'
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 330" fill="none">{backdrop}{scene}</svg>\n'
 Path('img/headers',name+'.svg').write_text(svg)
print(f'Built {len(scenes)} illustrations.')
