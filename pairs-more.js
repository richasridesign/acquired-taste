// Acquired Taste · more pairs per principle
// Each entry is one more pair for a principle in pairs.js (`of` is that principle's id).
// It borrows the principle's name, rule, why and source, and brings its own context, snippets, marks
// and `note`, the line shown on the reveal in place of the principle's snob note.

const CARD = 'background:#fff;border-radius:12px;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04);';
const TOGGLE = `.tg{width:36px;height:22px;border-radius:99px;background:#34C759;position:relative;flex:none}
  .tg::after{content:"";position:absolute;right:2px;top:2px;width:18px;height:18px;border-radius:99px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
  .tg.off{background:#E5E5EA}.tg.off::after{right:auto;left:2px}`;
const CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1C1C1E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const CHEVRON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#636366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

const rows = (items) => items.map(([t, on]) => `<div class="r"><span class="lb">${t}</span><span class="tg${on ? '' : ' off'}"></span></div>`).join('');

export const MORE = [
  // 1.1 Proximity · Medium
  {
    id: 'proximity-team', of: 'proximity', level: 'Medium',
    context: 'A team members list',
    note: "When a name sits as far from its role as from the next person, you can't tell who does what.",
    w: 340,
    css: `.l{width:300px;padding:16px 20px;${CARD}}
      .h{font-weight:600;font-size:15px;line-height:20px;margin-bottom:16px}
      .p{display:flex;gap:12px;align-items:flex-start}
      .av{width:32px;height:32px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;flex:none}
      .n{font-size:14px;line-height:20px;font-weight:500}.r{font-size:13px;line-height:18px;color:#636366}`,
    better: `<div class="l"><div class="h">Team</div><div class="p p1"><span class="av" style="background:#E8E3FF;color:#5B4BC4">SL</span><div><div class="n">Sam Lee</div><div class="r" style="margin-top:2px">Product designer</div></div></div><div class="p p2" style="margin-top:16px"><span class="av" style="background:#DDF3E4;color:#1F7A3D">PN</span><div><div class="n">Priya Nair</div><div class="r" style="margin-top:2px">Engineer</div></div></div><div class="p p3" style="margin-top:16px"><span class="av" style="background:#FFE9D6;color:#B2541A">TO</span><div><div class="n">Tom Okafor</div><div class="r" style="margin-top:2px">Researcher</div></div></div></div>`,
    worse: `<div class="l"><div class="h">Team</div><div class="p p1"><span class="av" style="background:#E8E3FF;color:#5B4BC4">SL</span><div><div class="n">Sam Lee</div><div class="r" style="margin-top:12px">Product designer</div></div></div><div class="p p2" style="margin-top:12px"><span class="av" style="background:#DDF3E4;color:#1F7A3D">PN</span><div><div class="n">Priya Nair</div><div class="r" style="margin-top:12px">Engineer</div></div></div><div class="p p3" style="margin-top:12px"><span class="av" style="background:#FFE9D6;color:#B2541A">TO</span><div><div class="n">Tom Okafor</div><div class="r" style="margin-top:12px">Researcher</div></div></div></div>`,
    marks: [
      { type: 'gap', from: '.p1 .n', to: '.p1 .r', axis: 'y', dx: 124 },
      { type: 'gap', from: '.p1', to: '.p2', axis: 'y', dx: 230 },
    ],
  },

  // 1.1 Proximity · Hard
  {
    id: 'proximity-sections', of: 'proximity', level: 'Hard',
    context: 'A settings page with two sections',
    note: 'Both have more space between sections than inside them. Only one makes it obvious. Aim for at least 2×.',
    w: 360,
    css: `.pg{width:320px;padding:20px;${CARD}}
      .h{font-weight:600;font-size:15px;line-height:20px}
      .rw{display:flex;justify-content:space-between;font-size:14px;line-height:20px}
      .rw+.rw{margin-top:8px}
      .rw span:last-child{color:#636366}`,
    better: `<div class="pg"><div class="h h1">Profile</div><div class="s1" style="margin-top:8px"><div class="rw"><span>Name</span><span>Sam Lee</span></div><div class="rw"><span>Email</span><span>sam@acme.com</span></div></div><div class="h h2" style="margin-top:40px">Notifications</div><div class="s2" style="margin-top:8px"><div class="rw"><span>Email digest</span><span>Weekly</span></div><div class="rw"><span>Mentions</span><span>On</span></div></div></div>`,
    worse: `<div class="pg"><div class="h h1">Profile</div><div class="s1" style="margin-top:16px"><div class="rw"><span>Name</span><span>Sam Lee</span></div><div class="rw"><span>Email</span><span>sam@acme.com</span></div></div><div class="h h2" style="margin-top:24px">Notifications</div><div class="s2" style="margin-top:16px"><div class="rw"><span>Email digest</span><span>Weekly</span></div><div class="rw"><span>Mentions</span><span>On</span></div></div></div>`,
    marks: [
      { type: 'gap', from: '.h1', to: '.s1', axis: 'y', dx: 150 },
      { type: 'gap', from: '.s1', to: '.h2', axis: 'y', dx: 150 },
    ],
  },

  // 1.2 Similarity · Easy
  {
    id: 'similarity-chips', of: 'similarity', level: 'Easy',
    context: 'A row of filters',
    note: 'Four filters that work the same should look the same. The odd one out looks like it does something else.',
    w: 400,
    css: `.bar{width:360px;padding:16px;${CARD}}
      .k{font-size:12px;line-height:16px;color:#636366;margin-bottom:8px}
      .cs{display:flex;gap:8px}
      .c{height:30px;padding:0 12px;border-radius:99px;border:1px solid #C7C7CC;font-size:13px;font-weight:500;display:inline-flex;align-items:center}
      .c.tag{border-color:transparent;background:#F2F2F7;color:#636366;border-radius:6px}`,
    better: `<div class="bar"><div class="k">Filter by team</div><div class="cs"><span class="c">Design</span><span class="c">Engineering</span><span class="c c3">Research</span><span class="c">Sales</span></div></div>`,
    worse: `<div class="bar"><div class="k">Filter by team</div><div class="cs"><span class="c">Design</span><span class="c">Engineering</span><span class="c c3 tag">Research</span><span class="c">Sales</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.c3', label: 'Same action, same look', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.c3', label: 'Same action, different look', pos: 'bottom', kind: 'fail' }],
  },

  // 1.2 Similarity · Hard
  {
    id: 'similarity-status', of: 'similarity', level: 'Hard',
    context: 'An orders table with filters above it',
    note: 'Pills look tidy. But if a status looks like the filter above it, people will try to click it.',
    w: 420,
    css: `.t{width:380px;${CARD}}
      .fb{display:flex;gap:6px;padding:12px 16px;border-bottom:1px solid #EFEFF4}
      .pill{height:24px;padding:0 10px;border-radius:99px;background:#F2F2F7;font-size:12px;font-weight:500;display:inline-flex;align-items:center;color:#3A3A3C}
      .r{display:grid;grid-template-columns:1fr 90px 90px;align-items:center;padding:10px 16px;font-size:14px;line-height:20px}
      .r+.r{border-top:1px solid #EFEFF4}
      .amt{font-variant-numeric:tabular-nums;color:#3A3A3C}
      .st{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#3A3A3C}
      .dot{width:6px;height:6px;border-radius:99px}`,
    better: `<div class="t"><div class="fb"><span class="pill">All</span><span class="pill">Paid</span><span class="pill">Refunded</span></div><div class="r r1"><span>#1042</span><span class="amt">$120.00</span><span><span class="s st"><i class="dot" style="background:#34C759"></i>Paid</span></span></div><div class="r"><span>#1041</span><span class="amt">$48.50</span><span><span class="st"><i class="dot" style="background:#8E8E93"></i>Refunded</span></span></div><div class="r"><span>#1040</span><span class="amt">$310.00</span><span><span class="s3 st"><i class="dot" style="background:#34C759"></i>Paid</span></span></div></div>`,
    worse: `<div class="t"><div class="fb"><span class="pill">All</span><span class="pill">Paid</span><span class="pill">Refunded</span></div><div class="r r1"><span>#1042</span><span class="amt">$120.00</span><span><span class="s pill">Paid</span></span></div><div class="r"><span>#1041</span><span class="amt">$48.50</span><span><span class="pill">Refunded</span></span></div><div class="r"><span>#1040</span><span class="amt">$310.00</span><span><span class="s3 pill">Paid</span></span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.s3', label: 'Reads as a label', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.s3', label: "Looks like a filter, isn't one", pos: 'bottom', kind: 'fail' }],
  },

  // 1.3 Common region · Medium
  {
    id: 'common-region-settings', of: 'common-region', level: 'Medium',
    context: 'Notification settings in two groups',
    note: 'Headings name the groups. Cards make them groups.',
    w: 380,
    css: `.wrap{width:340px}
      .gh{font-size:12px;line-height:16px;font-weight:600;color:#636366;text-transform:uppercase;letter-spacing:.05em}
      .card{${CARD}}
      .r{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;font-size:14px;line-height:20px}
      .r+.r,.card .gh.in+.r{border-top:1px solid #EFEFF4}
      .gh.in{padding:12px 16px 0}
      .card .r+.gh.in{border-top:1px solid #EFEFF4}
      ${TOGGLE}`,
    better: `<div class="wrap"><div class="gh">Email</div><div class="card g1" style="margin-top:8px">${rows([['Comments', 1], ['Mentions', 1], ['Weekly digest', 0]])}</div><div class="gh" style="margin-top:20px">Push</div><div class="card g2" style="margin-top:8px">${rows([['Comments', 0], ['Mentions', 1], ['Reminders', 1]])}</div></div>`,
    worse: `<div class="wrap"><div class="card all"><div class="gh in">Email</div>${rows([['Comments', 1], ['Mentions', 1], ['Weekly digest', 0]])}<div class="gh in">Push</div>${rows([['Comments', 0], ['Mentions', 1], ['Reminders', 1]])}</div></div>`,
    marksBetter: [{ type: 'box', sel: '.g1', label: '1 card, 1 group', pos: 'top-right', kind: 'pass' }, { type: 'box', sel: '.g2' }],
    marksWorse: [{ type: 'box', sel: '.all', label: 'Nothing holds each group', pos: 'top-right', kind: 'fail' }],
  },

  // 1.3 Common region · Hard
  {
    id: 'common-region-nested', of: 'common-region', level: 'Hard',
    context: 'An account card with four sections',
    note: 'Boxes group things until everything is boxed. Then they group nothing.',
    w: 380,
    css: `.c{width:340px;padding:20px;${CARD}}
      .t{font-weight:600;font-size:16px;line-height:22px;margin-bottom:12px}
      .s{display:flex;justify-content:space-between;align-items:center;gap:12px}
      .k{font-size:12px;line-height:16px;color:#636366}.v{font-size:14px;line-height:20px;font-weight:500;margin-top:2px}
      .a{font-size:13px;font-weight:500;color:#3A3A3C;text-decoration:underline;text-underline-offset:2px}
      .flat .s{padding:12px 0}.flat .s+.s{border-top:1px solid #EFEFF4}
      .boxed .s{padding:12px;border:1px solid #E5E5EA;border-radius:10px}.boxed .s+.s{margin-top:8px}`,
    better: `<div class="c cont flat"><div class="t">Account</div><div class="s"><div><div class="k">Plan</div><div class="v">Pro · $12 a month</div></div><span class="a">Change</span></div><div class="s"><div><div class="k">Payment</div><div class="v">Visa ending 4242</div></div><span class="a">Update</span></div><div class="s"><div><div class="k">Seats</div><div class="v">5 of 10 used</div></div><span class="a">Manage</span></div><div class="s"><div><div class="k">Invoices</div><div class="v">Last sent 1 Nov</div></div><span class="a">View all</span></div></div>`,
    worse: `<div class="c cont boxed"><div class="t">Account</div><div class="s cont"><div><div class="k">Plan</div><div class="v">Pro · $12 a month</div></div><span class="a">Change</span></div><div class="s cont"><div><div class="k">Payment</div><div class="v">Visa ending 4242</div></div><span class="a">Update</span></div><div class="s cont"><div><div class="k">Seats</div><div class="v">5 of 10 used</div></div><span class="a">Manage</span></div><div class="s cont"><div><div class="k">Invoices</div><div class="v">Last sent 1 Nov</div></div><span class="a">View all</span></div></div>`,
    marks: [{ type: 'count', sel: '.cont', noun: 'container', max: 1, anchor: '.t', pos: 'right' }],
  },

  // 1.4 Figure and ground · Medium
  {
    id: 'figure-ground-menu', of: 'figure-ground', level: 'Medium',
    context: 'A dropdown open over a form',
    note: "A menu with no edge or shadow looks like part of the form. People can't tell what's on top.",
    w: 360,
    css: `.pg{position:relative;width:320px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500;margin-bottom:4px}
      .in{height:36px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:14px}
      .in.f{border-color:#1C1C1E}
      .g{height:16px}
      .mn{position:absolute;left:20px;top:84px;width:280px;padding:4px;background:#fff;border-radius:10px}
      .o{height:34px;padding:0 10px;border-radius:6px;display:flex;align-items:center;justify-content:space-between;font-size:14px}
      .o.on{background:#F2F2F7;font-weight:500}`,
    better: `<div class="pg"><div class="l">Country</div><div class="in f">Norway ${CHEVRON}</div><div class="g"></div><div class="l">City</div><div class="in">Oslo</div><div class="g"></div><div class="l">Postcode</div><div class="in">0150</div><div class="mn" style="border:1px solid #E5E5EA;box-shadow:0 8px 24px rgba(0,0,0,.12)"><div class="o">New Zealand</div><div class="o on">Norway ${CHECK}</div><div class="o">Oman</div></div></div>`,
    worse: `<div class="pg"><div class="l">Country</div><div class="in f">Norway ${CHEVRON}</div><div class="g"></div><div class="l">City</div><div class="in">Oslo</div><div class="g"></div><div class="l">Postcode</div><div class="in">0150</div><div class="mn"><div class="o">New Zealand</div><div class="o on">Norway ${CHECK}</div><div class="o">Oman</div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.mn', label: 'Edge and shadow: clearly on top', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.mn', label: 'Same plane as the form', pos: 'bottom', kind: 'fail' }],
  },

  // 1.4 Figure and ground · Hard
  {
    id: 'figure-ground-header', of: 'figure-ground', level: 'Hard',
    context: 'A sticky header, scrolled halfway down an article',
    note: 'Frosted headers look modern. Text sliding under text is still noise.',
    w: 380,
    css: `.pg{position:relative;width:340px;height:240px;overflow:hidden;${CARD}}
      .ct{position:absolute;left:0;right:0;top:22px;padding:0 20px}
      .ct h3{margin:0;font-size:22px;line-height:28px;font-weight:700;letter-spacing:-.01em}
      .ct p{margin:10px 0 0;font-size:14px;line-height:22px;color:#3A3A3C}
      .hd{position:absolute;top:0;left:0;right:0;height:52px;display:flex;align-items:center;justify-content:space-between;padding:0 20px;border-bottom:1px solid rgba(0,0,0,.06)}
      .lg{font-weight:600;font-size:15px}
      .sb{height:30px;padding:0 12px;border-radius:99px;background:#1C1C1E;color:#fff;font-size:12px;font-weight:500;display:inline-flex;align-items:center}`,
    better: `<div class="pg"><div class="ct"><h3>How we plan a quarter without a roadmap deck</h3><p>We start with three questions, not a list of features. What did customers struggle with? What did we promise them? What would make next quarter easier?</p></div><div class="hd" style="background:#fff"><span class="lg">Acme Journal</span><span class="sb">Subscribe</span></div></div>`,
    worse: `<div class="pg"><div class="ct"><h3>How we plan a quarter without a roadmap deck</h3><p>We start with three questions, not a list of features. What did customers struggle with? What did we promise them? What would make next quarter easier?</p></div><div class="hd" style="background:rgba(255,255,255,.72);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)"><span class="lg">Acme Journal</span><span class="sb">Subscribe</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.hd', at: '.pg', label: 'Solid: content stays behind', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.hd', at: '.pg', label: 'Content shows through', pos: 'bottom', kind: 'fail' }],
  },

  // 2.1 Visual hierarchy · Medium
  {
    id: 'hierarchy-card', of: 'hierarchy', level: 'Medium',
    context: 'An article card',
    note: 'Three lines, three styles. When two lines match, the eye has to read both to rank them.',
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .ti{font-size:18px;line-height:24px;font-weight:600}
      .ex{margin-top:6px;font-size:14px;line-height:20px;color:#3A3A3C}
      .me{margin-top:12px}`,
    better: `<div class="c"><div class="ti">Designing for slow networks</div><div class="ex">What we learned shipping a lighter app to people on 3G, and the three changes that mattered most.</div><div class="me" style="font-size:12px;line-height:16px;color:#8E8E93">Sam Lee · 5 min read · 2 Nov</div></div>`,
    worse: `<div class="c"><div class="ti">Designing for slow networks</div><div class="ex">What we learned shipping a lighter app to people on 3G, and the three changes that mattered most.</div><div class="me" style="font-size:14px;line-height:20px;color:#3A3A3C">Sam Lee · 5 min read · 2 Nov</div></div>`,
    marksBetter: [{ type: 'box', sel: '.me', label: '12px, lighter: clearly third', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.me', label: '14px, same as the excerpt', pos: 'bottom', kind: 'fail' }],
  },

  // 2.1 Visual hierarchy · Hard
  {
    id: 'hierarchy-bold', of: 'hierarchy', level: 'Hard',
    context: 'An invoice summary',
    note: 'Bold on everything is bold on nothing.',
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .top{display:flex;justify-content:space-between;align-items:center}
      .ti{font-size:16px;line-height:22px}
      .tag{font-size:11px;line-height:16px;padding:2px 8px;border-radius:99px;background:#FFF4E5;color:#9A5B00}
      .rw{display:flex;justify-content:space-between;font-size:14px;line-height:20px;margin-top:10px;font-variant-numeric:tabular-nums}
      .rw .k{color:#636366}
      .tot{margin-top:14px;padding-top:12px;border-top:1px solid #EFEFF4;font-size:15px}
      .lk{display:inline-block;margin-top:16px;font-size:13px;color:#3A3A3C;text-decoration:underline;text-underline-offset:2px}
      .b{font-weight:650}`,
    better: `<div class="c"><div class="top"><span class="ti" style="font-weight:500">Invoice #2041</span><span class="tag">Due in 5 days</span></div><div class="rw"><span class="k">Subtotal</span><span>$1,200.00</span></div><div class="rw"><span class="k">Tax</span><span>$240.00</span></div><div class="rw tot b"><span>Total</span><span>$1,440.00</span></div><span class="lk">Download PDF</span></div>`,
    worse: `<div class="c"><div class="top"><span class="ti b">Invoice #2041</span><span class="tag b">Due in 5 days</span></div><div class="rw"><span class="k b">Subtotal</span><span>$1,200.00</span></div><div class="rw"><span class="k b">Tax</span><span>$240.00</span></div><div class="rw tot b"><span>Total</span><span>$1,440.00</span></div><span class="lk b">Download PDF</span></div>`,
    marks: [{ type: 'count', sel: '.b', noun: 'bold item', max: 2, anchor: '.lk', pos: 'right' }],
  },

  // 2.2 Alignment · Easy
  {
    id: 'alignment-signin', of: 'alignment', level: 'Easy',
    context: 'A sign-in card',
    note: 'A centred title over left-aligned fields gives the card two spines. Pick one.',
    w: 340,
    css: `.c{width:300px;padding:24px;display:flex;flex-direction:column;${CARD}}
      .t{font-size:18px;line-height:24px;font-weight:600}
      .d{font-size:13px;line-height:18px;color:#636366}
      .l{font-size:13px;line-height:16px;font-weight:500;margin-top:20px;align-self:flex-start}
      .in{margin-top:4px;height:36px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;font-size:14px;color:#8E8E93}
      .go{margin-top:20px;height:36px;border-radius:99px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}`,
    better: `<div class="c"><div class="t" style="align-self:flex-start">Welcome back</div><div class="d" style="align-self:flex-start">Sign in to your Atlas workspace.</div><div class="l">Email</div><div class="in">you@company.com</div><div class="go">Continue</div></div>`,
    worse: `<div class="c"><div class="t" style="align-self:center">Welcome back</div><div class="d" style="align-self:center">Sign in to your Atlas workspace.</div><div class="l">Email</div><div class="in">you@company.com</div><div class="go">Continue</div></div>`,
    marks: [{ type: 'edges', sels: ['.t', '.d', '.l', '.in', '.go'], side: 'left' }],
  },

  // 2.2 Alignment · Hard
  {
    id: 'alignment-inset', of: 'alignment', level: 'Hard',
    context: 'A settings card',
    note: '4px off is hard to see and easy to feel. The card just looks slightly wrong.',
    w: 380,
    css: `.c{width:340px;${CARD}}
      .hd{padding:16px 20px;border-bottom:1px solid #EFEFF4}
      .t{font-weight:600;font-size:15px;line-height:20px;display:inline-block}.s{font-size:13px;line-height:18px;color:#636366;margin-top:2px}
      .r{display:flex;align-items:center;justify-content:space-between;padding-top:12px;padding-bottom:12px;font-size:14px;line-height:20px}
      .r+.r{border-top:1px solid #EFEFF4}
      ${TOGGLE}`,
    better: `<div class="c"><div class="hd"><div class="t">Notifications</div><div class="s">What reaches your inbox</div></div><div class="r" style="padding-left:20px;padding-right:20px"><span class="lb">Comments</span><span class="tg"></span></div><div class="r" style="padding-left:20px;padding-right:20px"><span class="lb">Mentions</span><span class="tg"></span></div><div class="r" style="padding-left:20px;padding-right:20px"><span class="lb">Product news</span><span class="tg off"></span></div></div>`,
    worse: `<div class="c"><div class="hd"><div class="t">Notifications</div><div class="s">What reaches your inbox</div></div><div class="r" style="padding-left:16px;padding-right:16px"><span class="lb">Comments</span><span class="tg"></span></div><div class="r" style="padding-left:16px;padding-right:16px"><span class="lb">Mentions</span><span class="tg"></span></div><div class="r" style="padding-left:16px;padding-right:16px"><span class="lb">Product news</span><span class="tg off"></span></div></div>`,
    marks: [{ type: 'edges', sels: ['.t', '.lb'], side: 'left' }],
  },

  // 2.3 Spacing rhythm · Easy
  {
    id: 'spacing-profile', of: 'spacing-rhythm', level: 'Easy',
    context: 'A profile card',
    note: 'Every gap on the left is a step on the scale: 16, 4, 24. The right one was eyeballed.',
    w: 340,
    css: `.c{width:300px;padding:24px;display:flex;flex-direction:column;align-items:flex-start;${CARD}}
      .av{width:56px;height:56px;border-radius:99px;background:#E8E3FF;color:#5B4BC4;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:18px}
      .n{font-size:17px;line-height:24px;font-weight:600}
      .bio{font-size:13px;line-height:18px;color:#636366}
      .b{height:32px;padding:0 14px;border-radius:99px;border:1px solid #C7C7CC;display:inline-flex;align-items:center;font-size:13px;font-weight:500}`,
    better: `<div class="c"><span class="av">SL</span><div class="n" style="margin-top:16px">Sam Lee</div><div class="bio" style="margin-top:4px">Product designer at Atlas. Writes about forms, tables and the boring parts.</div><span class="b" style="margin-top:24px">Follow</span></div>`,
    worse: `<div class="c"><span class="av">SL</span><div class="n" style="margin-top:10px">Sam Lee</div><div class="bio" style="margin-top:14px">Product designer at Atlas. Writes about forms, tables and the boring parts.</div><span class="b" style="margin-top:9px">Follow</span></div>`,
    marks: [
      { type: 'gap', from: '.av', to: '.n', axis: 'y', dx: 240 },
      { type: 'gap', from: '.n', to: '.bio', axis: 'y', dx: 240 },
      { type: 'gap', from: '.bio', to: '.b', axis: 'y', dx: 240 },
    ],
  },

  // 2.3 Spacing rhythm · Medium
  {
    id: 'spacing-form', of: 'spacing-rhythm', level: 'Medium',
    context: 'A billing form',
    note: 'Same kind of thing, same gap. When the gaps wobble, the form looks unfinished.',
    w: 340,
    css: `.c{width:300px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500;margin-bottom:4px}
      .in{height:36px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;font-size:14px}`,
    better: `<div class="c"><div class="f f1"><div class="l">Company</div><div class="in">Acme Ltd</div></div><div class="f f2" style="margin-top:24px"><div class="l">Billing email</div><div class="in">billing@acme.com</div></div><div class="f f3" style="margin-top:24px"><div class="l">VAT number</div><div class="in">GB 123 4567 89</div></div><div class="f f4" style="margin-top:24px"><div class="l">Country</div><div class="in">United Kingdom</div></div></div>`,
    worse: `<div class="c"><div class="f f1"><div class="l">Company</div><div class="in">Acme Ltd</div></div><div class="f f2" style="margin-top:24px"><div class="l">Billing email</div><div class="in">billing@acme.com</div></div><div class="f f3" style="margin-top:18px"><div class="l">VAT number</div><div class="in">GB 123 4567 89</div></div><div class="f f4" style="margin-top:30px"><div class="l">Country</div><div class="in">United Kingdom</div></div></div>`,
    marks: [
      { type: 'gap', from: '.f1', to: '.f2', axis: 'y', dx: 220 },
      { type: 'gap', from: '.f2', to: '.f3', axis: 'y', dx: 220 },
      { type: 'gap', from: '.f3', to: '.f4', axis: 'y', dx: 220 },
    ],
  },

  // 2.5 Isolation effect · Easy
  {
    id: 'isolation-badges', of: 'isolation', level: 'Easy',
    context: 'A side menu',
    note: "One badge says look here. Four badges say nothing, and people learn to ignore them.",
    w: 280,
    css: `.nv{width:240px;padding:8px;${CARD}}
      .it{display:flex;align-items:center;justify-content:space-between;height:36px;padding:0 12px;border-radius:8px;font-size:14px}
      .bd{font-size:10px;line-height:14px;font-weight:600;padding:2px 7px;border-radius:99px;background:#1C1C1E;color:#fff}`,
    better: `<div class="nv"><div class="it">Home</div><div class="it">Inbox</div><div class="it">Projects</div><div class="it">Reports</div><div class="it">Automations <span class="bd">New</span></div><div class="it">Settings</div></div>`,
    worse: `<div class="nv"><div class="it">Home</div><div class="it">Inbox <span class="bd">3</span></div><div class="it">Projects</div><div class="it">Reports <span class="bd">Beta</span></div><div class="it">Automations <span class="bd">New</span></div><div class="it">Settings <span class="bd">Pro</span></div></div>`,
    marks: [{ type: 'count', sel: '.bd', noun: 'badge', max: 1, anchor: '.nv', pos: 'bottom' }],
  },

  // 2.5 Isolation effect · Hard
  {
    id: 'isolation-alert', of: 'isolation', level: 'Hard',
    context: 'A dashboard with one problem on it',
    note: 'The colourful one looks livelier. It also hides the one card that needed you.',
    w: 440,
    css: `.g{width:400px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .k{padding:14px 16px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
      .lb{font-size:12px;line-height:16px;color:#636366}
      .v{font-size:22px;line-height:28px;font-weight:600;margin-top:4px;font-variant-numeric:tabular-nums}
      .d{font-size:12px;line-height:16px;color:#636366;margin-top:2px}`,
    better: `<div class="g"><div class="k"><div class="lb">Revenue</div><div class="v">$48,200</div><div class="d">Up 6% this week</div></div><div class="k"><div class="lb">Sign-ups</div><div class="v">1,284</div><div class="d">Up 2% this week</div></div><div class="k"><div class="lb">Active teams</div><div class="v">312</div><div class="d">Same as last week</div></div><div class="k tint" style="background:#FEF3F2;box-shadow:0 0 0 1px #FECDCA"><div class="lb" style="color:#B42318">Failed payments</div><div class="v" style="color:#B42318">12</div><div class="d" style="color:#B42318">Up from 3 yesterday</div></div></div>`,
    worse: `<div class="g"><div class="k tint" style="background:#EEF4FF;box-shadow:0 0 0 1px #D1E0FF"><div class="lb">Revenue</div><div class="v">$48,200</div><div class="d">Up 6% this week</div></div><div class="k tint" style="background:#ECFDF3;box-shadow:0 0 0 1px #ABEFC6"><div class="lb">Sign-ups</div><div class="v">1,284</div><div class="d">Up 2% this week</div></div><div class="k tint" style="background:#F4EBFF;box-shadow:0 0 0 1px #E9D7FE"><div class="lb">Active teams</div><div class="v">312</div><div class="d">Same as last week</div></div><div class="k tint" style="background:#FEF3F2;box-shadow:0 0 0 1px #FECDCA"><div class="lb" style="color:#B42318">Failed payments</div><div class="v" style="color:#B42318">12</div><div class="d" style="color:#B42318">Up from 3 yesterday</div></div></div>`,
    marks: [{ type: 'count', sel: '.tint', noun: 'tinted card', max: 1, anchor: '.g', pos: 'bottom' }],
  },

  // 3.1 Line length · Easy
  {
    id: 'line-length-settings', of: 'line-length', level: 'Easy',
    context: 'A settings page on a big monitor',
    note: 'A setting that stretches across the whole screen reads like a terms page. Cap the column.',
    w: 1160,
    css: `.a{width:1120px;padding:32px;${CARD}border-radius:16px}
      .h{font-size:18px;line-height:24px;font-weight:600}
      .p{margin:8px 0 0;font-size:14px;line-height:22px;color:#3A3A3C}
`,
    better: `<div class="a"><div class="h">Data retention</div><p class="p" style="max-width:440px">Choose how long we keep activity logs for your workspace. Logs older than this are deleted every night and can't be recovered. Admins get an email a week before a deletion runs, and you can export logs at any time from the Audit page.</p></div>`,
    worse: `<div class="a"><div class="h">Data retention</div><p class="p">Choose how long we keep activity logs for your workspace. Logs older than this are deleted every night and can't be recovered. Admins get an email a week before a deletion runs, and you can export logs at any time from the Audit page.</p></div>`,
    marks: [{ type: 'chars', sel: '.p', range: [45, 75] }],
  },

  // 3.1 Line length · Hard
  {
    id: 'line-length-narrow', of: 'line-length', level: 'Hard',
    context: 'A tip in a sidebar',
    note: 'Too short is a problem too. The eye jumps back so often it never settles.',
    w: 420,
    css: `.side{padding:20px;background:#F7F7F9;border-radius:12px;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
      .k{font-size:12px;line-height:16px;font-weight:600;color:#636366;text-transform:uppercase;letter-spacing:.05em}
      .p{margin:8px 0 0;font-size:14px;line-height:21px;color:#2C2C2E}`,
    better: `<div class="side" style="width:380px"><div class="k">Tip</div><p class="p">Drag a column header to reorder the table. Your layout is saved for you only, so teammates keep their own view. Reset it any time from the View menu.</p></div>`,
    worse: `<div class="side" style="width:236px"><div class="k">Tip</div><p class="p">Drag a column header to reorder the table. Your layout is saved for you only, so teammates keep their own view. Reset it any time from the View menu.</p></div>`,
    marks: [{ type: 'chars', sel: '.p', range: [45, 75] }],
  },

  // 3.2 Line height · Medium
  {
    id: 'line-height-pricing', of: 'line-height', level: 'Medium',
    context: 'A pricing card',
    note: 'At small sizes the gap between lines matters more, not less. 1.25 crowds 14px text.',
    w: 340,
    css: `.c{width:300px;padding:20px;${CARD}}
      .n{font-weight:600;font-size:15px;line-height:20px}
      .pr{font-size:28px;line-height:34px;font-weight:600;margin-top:6px}.pr small{font-size:13px;font-weight:400;color:#636366}
      .p{margin:10px 0 0;font-size:14px;color:#3A3A3C}
      .b{margin-top:36px;height:36px;border-radius:99px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500;font-size:14px}`,
    better: `<div class="c"><div class="n">Team</div><div class="pr">$40 <small>a month</small></div><p class="p" style="line-height:1.5">For teams up to 10 people. Shared projects, comments on every file, version history for 90 days and priority email support.</p><div class="b">Choose Team</div></div>`,
    worse: `<div class="c"><div class="n">Team</div><div class="pr">$40 <small>a month</small></div><p class="p" style="line-height:1.25">For teams up to 10 people. Shared projects, comments on every file, version history for 90 days and priority email support.</p><div class="b">Choose Team</div></div>`,
    marks: [{ type: 'lh', sel: '.p', pos: 'bottom', range: [1.4, 1.6] }],
  },

  // 3.2 Line height · Hard
  {
    id: 'line-height-headline', of: 'line-height', level: 'Hard',
    context: 'A landing page headline',
    note: 'Line height goes down as size goes up. The body text rule makes a headline fall apart.',
    w: 460,
    css: `.hero{width:420px;padding:28px;${CARD}}
      .h{margin:0;font-size:40px;font-weight:700;letter-spacing:-.02em;color:#1C1C1E}
      .s{margin:14px 0 0;font-size:16px;line-height:24px;color:#636366}
      .b{margin-top:20px;display:inline-flex;height:40px;padding:0 18px;border-radius:99px;background:#1C1C1E;color:#fff;align-items:center;font-weight:500}`,
    better: `<div class="hero"><h1 class="h" style="line-height:1.1">Ship the work you're proud of</h1><p class="s">Plan, review and launch in one place, with your whole team.</p><span class="b">Start free</span></div>`,
    worse: `<div class="hero"><h1 class="h" style="line-height:1.5">Ship the work you're proud of</h1><p class="s">Plan, review and launch in one place, with your whole team.</p><span class="b">Start free</span></div>`,
    marks: [{ type: 'lh', sel: '.h', pos: 'top', range: [1.0, 1.25] }],
  },
];
