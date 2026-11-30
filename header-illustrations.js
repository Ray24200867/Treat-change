/* Text-free illustrations, mapped by page rather than interface language. */
const HEADER_ILLUSTRATIONS={
 'p2-1':'welcome','p2-2':'governance','p2-3':'finance','p2-4':'inclusion',
 'p3-1':'activities','p3-2':'reviews','p4-1':'education','p4-2':'experiences','p4-3':'youth','p4-4':'training',
 'p5-1':'partners','p5-2':'volunteer','p6-sch':'scholarships','p6-1':'potential','p6-1b':'leader',
 'p6-2':'park','p6-3':'research','p6-4':'homeplay','p7':'documents','p8':'media','p9':'contact','p10':'donate',
 'p12-4':'terms','p12-5':'privacy','parents':'parents','find-resources':'resources',
 'activity-youth':'ambassador','activity-kinball':'kinball','activity-sailing':'sailing','activity-spark':'spark'
};
function headerIllustration(id){const name=HEADER_ILLUSTRATIONS[id]||'resources';return `<div class="header-illustration" aria-hidden="true"><img src="img/headers/people/${name}.webp?v=20261130-people-1" width="400" height="330" alt="" decoding="async"></div>`;}
