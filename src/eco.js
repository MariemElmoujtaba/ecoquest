// ECO, mature version: thin lines, simple eyes, no cheeks. Five moods.
const L='#B8E986',O='#FF6B5E',V='#A99AF7';
const rg=d=>`<path d="${d}" stroke-width="8"/><path d="${d}" stroke="${V}" stroke-width="4"/>`;
const back='M16.6 142.8A86 20-14 0 1 183.4 101.2',front='M16.6 142.8A86 20-14 0 0 183.4 101.2';
const dots=(x=0,y=0)=>`<g fill="#242424" stroke="none"><circle cx="${82+x}" cy="${104+y}" r="6.5"/><circle cx="${118+x}" cy="${104+y}" r="6.5"/></g>`;
const arcs=`<path d="M75 106q7-9 14 0m22 0q7-9 14 0"/>`;
const smile=`<path d="M91 119q9 8 18 0"/>`,wide=`<path d="M88 117q12 12 24 0"/>`;
const sp=(x,y,c)=>`<path transform="translate(${x} ${y})" d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2z" fill="${c}" stroke-width="1.5"/>`;
const F={
 welcome:[dots()+wide,'qui vous accueille'],
 curious:[dots(2,-2)+`<path d="M110 86l15-4"/><circle cx="101" cy="121" r="4"/>`,'curieux'],
 learning:[dots()+smile+`<circle cx="82" cy="104" r="13"/><circle cx="118" cy="104" r="13"/><path d="M95 103h10"/>`,'avec ses lunettes'],
 happy:[arcs+wide,'heureux'],
 achievement:[arcs+wide+sp(36,62,V)+sp(166,58,O),'fier']
};
module.exports=(st,cls='')=>{const [f,l]=F[st];
 return `<svg class="eco ${cls}" viewBox="0 0 200 200" ${cls.includes("h")?"":`role="img" aria-label="ECO ${l}"`}><g fill="none" stroke="#242424" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${rg(back)}<circle cx="100" cy="110" r="58" fill="${L}"/><path d="M54 92c5-12 22-15 28-6s-3 17-13 16-17-2-15-10zm60 54c6-9 20-10 25-2-3 8-12 12-20 11-6-1-8-5-5-9z" fill="${O}" stroke="none" opacity=".85"/><path d="M100 52V42"/><path d="M100 45c-3-11-15-14-21-9 2 9 12 13 21 9zm0-2c5-12 18-15 24-9-2 10-15 14-24 9z" fill="${L}"/>${f}${rg(front)}</g></svg>`};
