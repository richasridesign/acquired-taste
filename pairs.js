// Acquired Taste · pairs
// Each pair: one principle, two snippets (better and worse) that differ in one detail.
// Snippets render inside a shadow root, so their CSS never leaks into the app.
// `w` is the design width of the snippet; frames scale it down when space is short.
// Marks are measured live from the rendered snippet (see marks.js), so the numbers are real.

const CARD = 'background:#fff;border-radius:12px;box-shadow:0 0 0 1px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04);';

const ICON_ALERT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D92D20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>';
const ICON_USERS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C1C1E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
const ICON_FILE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>';
const ICON_HEART = '<svg class="hrt" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
const CURSOR = '<svg class="cur" viewBox="0 0 24 24" fill="#1C1C1E" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="M4 3l7 17 2.5-7.5L21 10z"/></svg>';

export const PAIRS = [
  // 1.1 Proximity
  {
    id: 'proximity', n: '1.1', group: 'Perception', name: 'Proximity', level: 'Easy',
    context: 'A sign-up form',
    rule: 'Things that belong together sit closer to each other than to anything else.',
    why: 'People read spacing as grouping before they read a single word.',
    from: 'Gestalt psychology, 1920s',
    snob: 'If you have to read the label to know which field it belongs to, the spacing already lost.',
    w: 320,
    css: `.f{width:280px;display:flex;flex-direction:column;padding:20px;${CARD}}
      .h{font-size:18px;line-height:24px;font-weight:600;margin-bottom:20px}
      .lbl{font-size:13px;line-height:16px;font-weight:500;color:#3A3A3C}
      .in{height:36px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center}
      .go{margin-top:24px;height:36px;border-radius:8px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}`,
    better: `<div class="f"><div class="h">Create account</div><div class="lbl">Name</div><div class="in i1" style="margin-top:4px">Ada Lovelace</div><div class="lbl l2" style="margin-top:24px">Email</div><div class="in i2" style="margin-top:4px">ada@example.com</div><div class="go">Continue</div></div>`,
    worse: `<div class="f"><div class="h">Create account</div><div class="lbl">Name</div><div class="in i1" style="margin-top:14px">Ada Lovelace</div><div class="lbl l2" style="margin-top:14px">Email</div><div class="in i2" style="margin-top:14px">ada@example.com</div><div class="go">Continue</div></div>`,
    marks: [
      { type: 'gap', from: '.i1', to: '.l2', axis: 'y', dx: 120 },
      { type: 'gap', from: '.l2', to: '.i2', axis: 'y', dx: 120 },
    ],
  },

  // 1.4 Figure and ground
  {
    id: 'figure-ground', n: '1.4', group: 'Perception', name: 'Figure and ground', level: 'Easy',
    context: 'A confirmation dialog',
    rule: 'The thing in focus must clearly sit in front of everything else.',
    why: "Without a clear foreground, people don't know where to look.",
    from: 'Gestalt psychology, Edgar Rubin, 1915',
    snob: 'A dialog without a scrim is a dialog people miss.',
    w: 420,
    css: `.pg{position:relative;width:400px;height:260px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
      .nav{height:44px;background:#F2F2F7;display:flex;align-items:center;gap:12px;padding:0 16px}
      .nav i{width:48px;height:8px;border-radius:4px;background:#C7C7CC}
      .nav i:first-child{background:#5B5BD6;width:20px;height:20px;border-radius:6px}
      .cards{display:flex;gap:12px;padding:16px}
      .cards i{flex:1;height:84px;border-radius:10px}
      .cards i:nth-child(1){background:#DCE6FF}.cards i:nth-child(2){background:#FFE1D2}.cards i:nth-child(3){background:#DDF3E4}
      .ln{height:10px;margin:8px 16px 0;border-radius:5px;background:#E5E5EA}.ln.s{width:60%}
      .scrim{position:absolute;inset:0;background:rgba(17,17,20,.45)}
      .dlg{position:absolute;left:72px;top:58px;width:256px;background:#fff;border-radius:12px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.18)}
      .t{font-weight:600;font-size:15px}
      .d{margin-top:4px;color:#636366;font-size:13px;line-height:18px}
      .acts{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
      .acts span{height:32px;padding:0 12px;border-radius:8px;display:inline-flex;align-items:center;font-size:13px;font-weight:500}
      .b2{border:1px solid #D1D1D6}.b1{background:#1C1C1E;color:#fff}`,
    better: `<div class="pg"><div class="nav"><i></i><i></i><i></i></div><div class="cards"><i></i><i></i><i></i></div><div class="ln"></div><div class="ln s"></div><div class="scrim"></div><div class="dlg"><div class="t">Leave without saving?</div><div class="d">Your changes to this draft will be lost.</div><div class="acts"><span class="b2">Keep editing</span><span class="b1">Leave</span></div></div></div>`,
    worse: `<div class="pg"><div class="nav"><i></i><i></i><i></i></div><div class="cards"><i></i><i></i><i></i></div><div class="ln"></div><div class="ln s"></div><div class="dlg"><div class="t">Leave without saving?</div><div class="d">Your changes to this draft will be lost.</div><div class="acts"><span class="b2">Keep editing</span><span class="b1">Leave</span></div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.dlg', label: 'Scrim at 45%: the page steps back', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.dlg', label: 'No scrim: the page competes', pos: 'bottom', kind: 'fail' }],
  },

  // 3.2 Line height
  {
    id: 'line-height', n: '3.2', group: 'Typography', name: 'Line height', level: 'Easy',
    context: 'A paragraph in a help article',
    rule: 'Body text has a line height of about 1.4 to 1.6 times its size.',
    why: 'Tight lines blur together; loose lines fall apart.',
    from: 'Typographic tradition',
    snob: 'Text needs room to breathe between lines.',
    w: 400,
    css: `.k{width:360px;font-size:12px;line-height:16px;font-weight:600;color:#636366;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px}
      .p{width:360px;font-size:16px;color:#1C1C1E;margin:0}`,
    better: `<div class="k">Resetting your password</div><p class="p" style="line-height:24px">To reset your password, open Settings and choose Security. You'll get an email with a link that works for 30 minutes. If it doesn't arrive, check your spam folder or ask your admin to send a new one.</p>`,
    worse: `<div class="k">Resetting your password</div><p class="p" style="line-height:17px">To reset your password, open Settings and choose Security. You'll get an email with a link that works for 30 minutes. If it doesn't arrive, check your spam folder or ask your admin to send a new one.</p>`,
    marks: [{ type: 'lh', sel: '.p', pos: 'bottom', range: [1.4, 1.6] }],
  },

  // 4.1 Contrast
  {
    id: 'contrast', n: '4.1', group: 'Colour and contrast', name: 'Contrast', level: 'Easy',
    context: 'A settings list',
    rule: 'Text has at least 4.5:1 contrast with its background (3:1 for large text).',
    why: 'Low contrast fails in sunlight, on cheap screens and for anyone with low vision.',
    from: 'WCAG 2.x',
    snob: "It looks subtle on your monitor. It looks blank on theirs.",
    w: 380,
    css: `.l{width:340px;${CARD}}
      .r{display:flex;align-items:center;gap:16px;padding:14px 16px}
      .r+.r{border-top:1px solid #EFEFF4}
      .tx{flex:1}.t{font-weight:500;font-size:15px;line-height:20px}.d{font-size:13px;line-height:18px;margin-top:2px}
      .tg{width:40px;height:24px;border-radius:99px;background:#34C759;position:relative;flex:none}
      .tg::after{content:"";position:absolute;right:2px;top:2px;width:20px;height:20px;border-radius:99px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
      .tg.off{background:#E5E5EA}.tg.off::after{right:auto;left:2px}`,
    better: `<div class="l"><div class="r r1"><div class="tx"><div class="t">Auto-save drafts</div><div class="d" style="color:#6B6B6B">Saves your work every 30 seconds.</div></div><span class="tg"></span></div><div class="r r2"><div class="tx"><div class="t">Weekly summary</div><div class="d" style="color:#6B6B6B">An email every Monday with last week's changes.</div></div><span class="tg off"></span></div></div>`,
    worse: `<div class="l"><div class="r r1"><div class="tx"><div class="t">Auto-save drafts</div><div class="d" style="color:#BDBDBD">Saves your work every 30 seconds.</div></div><span class="tg"></span></div><div class="r r2"><div class="tx"><div class="t">Weekly summary</div><div class="d" style="color:#BDBDBD">An email every Monday with last week's changes.</div></div><span class="tg off"></span></div></div>`,
    marks: [{ type: 'contrast', sel: '.r2 .d', pos: 'bottom', min: 4.5 }],
  },

  // 7.1 Buttons say what they do
  {
    id: 'button-labels', n: '7.1', group: 'Words and actions', name: 'Buttons say what they do', level: 'Easy',
    context: 'A delete dialog',
    rule: 'Button labels name the action, not "OK" or "Yes".',
    why: 'People should know the result before they click.',
    from: 'Platform guidelines (Apple, Microsoft, Material)',
    snob: '"OK" doesn\'t tell anyone what\'s about to happen.',
    w: 360,
    css: `.dlg{width:320px;padding:20px;${CARD}box-shadow:0 0 0 1px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.08)}
      .t{font-weight:600;font-size:16px;line-height:22px}
      .d{margin-top:6px;color:#636366;font-size:13px;line-height:18px}
      .acts{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}
      .acts span{height:34px;padding:0 14px;border-radius:8px;display:inline-flex;align-items:center;font-size:13px;font-weight:500}
      .c{border:1px solid #D1D1D6}.go{background:#D92D20;color:#fff}`,
    better: `<div class="dlg"><div class="t">Delete “Q3 plan”?</div><div class="d">This removes the project and its 12 files for everyone on the team.</div><div class="acts"><span class="c">Cancel</span><span class="go">Delete project</span></div></div>`,
    worse: `<div class="dlg"><div class="t">Delete “Q3 plan”?</div><div class="d">This removes the project and its 12 files for everyone on the team.</div><div class="acts"><span class="c">Cancel</span><span class="go">OK</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.go', label: 'Says what happens', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.go', label: 'Says nothing', pos: 'bottom', kind: 'fail' }],
  },

  // 6.3 Chunking
  {
    id: 'chunking', n: '6.3', group: 'UX laws', name: 'Chunking', level: 'Easy',
    context: 'A contact card',
    rule: 'Break long strings and lists into small groups.',
    why: 'Short-term memory holds only a few items at once.',
    from: 'George Miller, 1956',
    snob: 'Chunks are easier to read and to remember.',
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .top{display:flex;gap:12px;align-items:center}
      .av{width:40px;height:40px;border-radius:99px;background:#E8E3FF;color:#5B4BC4;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px}
      .n{font-weight:600;font-size:15px;line-height:20px}.r{color:#636366;font-size:13px;line-height:18px}
      .f{margin-top:16px}.k{font-size:12px;line-height:16px;color:#636366}
      .v{display:inline-block;font-size:17px;line-height:24px;font-weight:500;margin-top:2px;font-variant-numeric:tabular-nums}`,
    better: `<div class="c"><div class="top"><div class="av">MH</div><div><div class="n">Mira Holt</div><div class="r">Account manager</div></div></div><div class="f"><div class="k">Phone</div><div class="v ph">+47 912 34 567</div></div><div class="f"><div class="k">Account number</div><div class="v ac">1503 42 87613</div></div></div>`,
    worse: `<div class="c"><div class="top"><div class="av">MH</div><div><div class="n">Mira Holt</div><div class="r">Account manager</div></div></div><div class="f"><div class="k">Phone</div><div class="v ph">+4791234567</div></div><div class="f"><div class="k">Account number</div><div class="v ac">15034287613</div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.ph', label: 'Read in chunks', pos: 'right', kind: 'pass' }, { type: 'box', sel: '.ac', label: 'Read in chunks', pos: 'right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.ph', label: 'One long run', pos: 'right', kind: 'fail' }, { type: 'box', sel: '.ac', label: 'One long run', pos: 'right', kind: 'fail' }],
  },

  // 2.2 Alignment
  {
    id: 'alignment', n: '2.2', group: 'Hierarchy and layout', name: 'Alignment', level: 'Medium',
    context: 'An empty state card',
    rule: 'Elements share edges. Fewer edges means a calmer screen.',
    why: 'Aligned edges create invisible lines the eye can follow.',
    from: 'Grid systems, Swiss design, 1950s',
    snob: 'Count the edges. Then remove some.',
    w: 360,
    css: `.c{width:300px;padding:24px;display:flex;flex-direction:column;${CARD}}
      .ic{display:flex;width:20px;height:20px}
      .t{margin-top:12px;font-weight:600;font-size:16px;line-height:22px}
      .d{margin-top:4px;color:#636366;font-size:13px;line-height:18px}
      .b{margin-top:20px;height:34px;padding:0 14px;border-radius:8px;background:#1C1C1E;color:#fff;display:inline-flex;align-items:center;font-size:13px;font-weight:500}`,
    better: `<div class="c"><span class="ic">${ICON_USERS}</span><div class="t">Invite your team</div><div class="d">Projects move faster with more eyes on them. Invite people to review and comment.</div><span class="b" style="align-self:flex-start">Invite people</span></div>`,
    worse: `<div class="c"><span class="ic">${ICON_USERS}</span><div class="t">Invite your team</div><div class="d">Projects move faster with more eyes on them. Invite people to review and comment.</div><span class="b" style="align-self:center">Invite people</span></div>`,
    marks: [{ type: 'edges', sels: ['.ic', '.t', '.d', '.b'], side: 'left' }],
  },

  // 2.5 Isolation effect
  {
    id: 'isolation', n: '2.5', group: 'Hierarchy and layout', name: 'Isolation effect', level: 'Medium',
    context: 'A pricing table',
    rule: 'The one thing that looks different gets noticed. Use it for one thing only.',
    why: 'Difference draws attention, and too many differences cancel out.',
    from: 'Hedwig von Restorff, 1933',
    snob: 'Highlight one thing and it stands out. Highlight three and none of them do.',
    w: 460,
    css: `.g{display:flex;gap:10px;width:440px;padding-top:10px}
      .p{flex:1;padding:16px 14px 14px;display:flex;flex-direction:column;position:relative;${CARD}}
      .n{font-weight:600;font-size:14px;line-height:20px}
      .pr{font-size:22px;line-height:28px;font-weight:600;margin-top:8px}
      .pr small{font-size:12px;color:#636366;font-weight:400}
      .f{font-size:12px;line-height:16px;color:#636366;margin-top:4px}
      .b{margin-top:14px;height:30px;border-radius:8px;border:1px solid #D1D1D6;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500}
      .b.fill{background:#1C1C1E;border-color:#1C1C1E;color:#fff}
      .tag{position:absolute;top:-9px;left:12px;font-size:10px;font-weight:600;padding:2px 8px;border-radius:99px;line-height:14px;color:#fff}`,
    better: `<div class="g"><div class="p"><div class="n">Free</div><div class="pr">$0 <small>/ mo</small></div><div class="f">1 project</div><div class="b">Choose</div></div><div class="p pro" style="box-shadow:0 0 0 2px #1C1C1E"><span class="tag" style="background:#1C1C1E">Recommended</span><div class="n">Pro</div><div class="pr">$12 <small>/ mo</small></div><div class="f">Unlimited projects</div><div class="b fill">Choose</div></div><div class="p"><div class="n">Team</div><div class="pr">$40 <small>/ mo</small></div><div class="f">Up to 10 people</div><div class="b">Choose</div></div></div>`,
    worse: `<div class="g"><div class="p" style="box-shadow:0 0 0 2px #34C759"><span class="tag" style="background:#34C759">Popular</span><div class="n">Free</div><div class="pr">$0 <small>/ mo</small></div><div class="f">1 project</div><div class="b">Choose</div></div><div class="p pro" style="box-shadow:0 0 0 2px #7C5CFF"><span class="tag" style="background:#7C5CFF">Recommended</span><div class="n">Pro</div><div class="pr">$12 <small>/ mo</small></div><div class="f">Unlimited projects</div><div class="b">Choose</div></div><div class="p" style="box-shadow:0 0 0 2px #FF8A00"><span class="tag" style="background:#FF8A00">Best value</span><div class="n">Team</div><div class="pr">$40 <small>/ mo</small></div><div class="f">Up to 10 people</div><div class="b">Choose</div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.pro', label: '1 highlight', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.p', label: '3 highlights, no focus', pos: 'bottom', kind: 'fail' }],
  },

  // 4.2 Not by colour alone
  {
    id: 'not-colour-alone', n: '4.2', group: 'Colour and contrast', name: 'Not by colour alone', level: 'Medium',
    context: 'A payment form with an error',
    rule: 'Colour never carries meaning on its own. Add an icon, text or shape.',
    why: 'About 1 in 12 men has some colour blindness, and grayscale screens exist.',
    from: 'WCAG 2.x (Use of colour)',
    snob: 'Squint in grayscale. Is the error still there?',
    grayscale: true,
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500}
      .in{margin-top:4px;height:38px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;gap:8px;font-size:14px;font-variant-numeric:tabular-nums}
      .in span{flex:1}.in.err{border:1.5px solid #D92D20}
      .e{margin-top:6px;display:flex;gap:6px;align-items:center;color:#B42318;font-size:12px;line-height:16px}
      .e svg{width:14px;height:14px}
      .l2{margin-top:16px}`,
    better: `<div class="c"><div class="l">Card number</div><div class="in err"><span>4242 4242 4242 424</span>${ICON_ALERT}</div><div class="e">Card number needs 16 digits. You entered 15.</div><div class="l l2">Expiry</div><div class="in"><span>12 / 28</span></div></div>`,
    worse: `<div class="c"><div class="l">Card number</div><div class="in err"><span>4242 4242 4242 424</span></div><div class="l l2">Expiry</div><div class="in"><span>12 / 28</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.err', label: 'Border, icon, message', pos: 'top-right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.err', label: 'Colour only', pos: 'top-right', kind: 'fail' }],
  },

  // 5.4 Consistency
  {
    id: 'consistency', n: '5.4', group: 'Usability heuristics', name: 'Consistency', level: 'Medium',
    context: 'A list of shared files',
    rule: 'The same thing has the same name, look and place everywhere.',
    why: 'People learn a pattern once and reuse it.',
    from: 'Jakob Nielsen, 10 usability heuristics, 1994',
    snob: "Three words for one action makes people wonder if they're three actions.",
    w: 380,
    css: `.l{width:340px;${CARD}}
      .h{padding:12px 16px;font-size:12px;line-height:16px;font-weight:600;color:#636366;border-bottom:1px solid #EFEFF4}
      .r{display:flex;align-items:center;gap:12px;padding:12px 16px}
      .r+.r{border-top:1px solid #EFEFF4}
      .ic{display:flex}
      .nm{flex:1;font-size:14px;line-height:20px}.sz{font-size:12px;line-height:16px;color:#8E8E93}
      .a{font-size:13px;font-weight:500;color:#D92D20}`,
    better: `<div class="l"><div class="h">Shared with you</div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Brand guide.pdf<div class="sz">2.4 MB</div></div><span class="a">Remove</span></div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Q3 numbers.xlsx<div class="sz">860 KB</div></div><span class="a">Remove</span></div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Kickoff notes.docx<div class="sz">120 KB</div></div><span class="a">Remove</span></div></div>`,
    worse: `<div class="l"><div class="h">Shared with you</div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Brand guide.pdf<div class="sz">2.4 MB</div></div><span class="a">Remove</span></div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Q3 numbers.xlsx<div class="sz">860 KB</div></div><span class="a">Delete</span></div><div class="r"><span class="ic">${ICON_FILE}</span><div class="nm">Kickoff notes.docx<div class="sz">120 KB</div></div><span class="a">Discard</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.a', label: '1 word, 1 action', pos: 'top-right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.a', label: '3 words, 1 action', pos: 'top-right', kind: 'fail' }],
  },

  // 7.3 Labels outside the field
  {
    id: 'labels-outside', n: '7.3', group: 'Words and actions', name: 'Labels outside the field', level: 'Medium',
    context: 'A log-in form, mid-typing',
    rule: 'Field labels stay visible. Placeholders are hints, not labels.',
    why: 'A placeholder label disappears the moment people start typing.',
    from: 'Form usability research (Nielsen Norman Group)',
    snob: 'Once people start typing, a placeholder label is gone.',
    w: 340,
    css: `.c{width:300px;padding:20px;${CARD}}
      .t{font-weight:600;font-size:17px;line-height:24px;margin-bottom:16px}
      .l{font-size:13px;line-height:16px;font-weight:500;margin-bottom:4px}
      .in{height:38px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;font-size:14px}
      .in.f{border-color:#1C1C1E;box-shadow:0 0 0 3px rgba(28,28,30,.08)}
      .ph{color:#8E8E93}
      .cur{display:inline-block;width:1px;height:18px;background:#1C1C1E;margin-left:1px;animation:bl 1s steps(1) infinite}
      @keyframes bl{50%{opacity:0}}
      .g{height:16px}
      .go{margin-top:20px;height:36px;border-radius:8px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}`,
    better: `<div class="c"><div class="t">Log in</div><div class="l">Email</div><div class="in f">ada@exam<span class="cur"></span></div><div class="g"></div><div class="l">Password</div><div class="in"><span class="ph">At least 8 characters</span></div><div class="go">Log in</div></div>`,
    worse: `<div class="c"><div class="t">Log in</div><div class="in f">ada@exam<span class="cur"></span></div><div class="g"></div><div class="in"><span class="ph">Password</span></div><div class="go">Log in</div></div>`,
    marksBetter: [{ type: 'box', sel: '.in.f', label: 'Label still visible', pos: 'top-right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.in.f', label: 'What was this field?', pos: 'top-right', kind: 'fail' }],
  },

  // 3.1 Line length
  {
    id: 'line-length', n: '3.1', group: 'Typography', name: 'Line length', level: 'Medium',
    context: 'A blog post on a wide screen',
    rule: 'Body text runs about 45 to 75 characters per line.',
    why: 'Long lines make it hard to find the next line. Short lines break reading rhythm.',
    from: 'Typographic tradition (Robert Bringhurst, The Elements of Typographic Style)',
    snob: 'If you lose your place going back to the next line, the line is too long.',
    w: 960,
    css: `.a{width:920px;padding:48px;${CARD}border-radius:16px}
      .col{margin:0 auto}
      .k{font-size:13px;color:#636366}
      .h{font-size:30px;line-height:38px;font-weight:600;margin:8px 0 16px;letter-spacing:-.01em}
      .p{font-size:17px;line-height:28px;margin:0 0 16px;color:#2C2C2E}`,
    better: `<div class="a"><div class="col" style="max-width:560px"><div class="k">Notes · 6 min read</div><div class="h">Why small teams ship faster</div><p class="p p1">Small teams spend less time agreeing on what to do and more time doing it. Every extra person adds a line of communication, and every line is a place where context leaks. When three people own a feature, the decision is a conversation over coffee. When twelve people own it, the decision is a meeting with a deck.</p></div></div>`,
    worse: `<div class="a"><div class="col"><div class="k">Notes · 6 min read</div><div class="h">Why small teams ship faster</div><p class="p p1">Small teams spend less time agreeing on what to do and more time doing it. Every extra person adds a line of communication, and every line is a place where context leaks. When three people own a feature, the decision is a conversation over coffee. When twelve people own it, the decision is a meeting with a deck.</p></div></div>`,
    marks: [{ type: 'chars', sel: '.p1', range: [45, 75] }],
  },

  // 2.3 Spacing rhythm
  {
    id: 'spacing-rhythm', n: '2.3', group: 'Hierarchy and layout', name: 'Spacing rhythm', level: 'Hard',
    context: 'A notifications panel',
    rule: 'Spacing comes from a small set of steps (4, 8, 16, 24, 32), not random numbers.',
    why: "Repeated steps make a layout feel planned, even when people can't say why.",
    from: 'Grid systems; 4 and 8 point grids in modern design systems',
    snob: 'Nobody can name the problem with 13px. Everybody can feel it.',
    w: 380,
    css: `.pn{width:340px;${CARD}}
      .h{font-weight:600;font-size:16px;line-height:22px}
      .s{color:#636366;font-size:13px;line-height:18px;margin-top:2px}
      .r{display:flex;align-items:center;gap:16px}
      .tx{flex:1}.t{font-size:14px;line-height:20px;font-weight:500}.d{font-size:12px;line-height:16px;color:#636366}
      .tg{width:36px;height:22px;border-radius:99px;background:#34C759;position:relative;flex:none}
      .tg::after{content:"";position:absolute;right:2px;top:2px;width:18px;height:18px;border-radius:99px;background:#fff}
      .tg.off{background:#E5E5EA}.tg.off::after{right:auto;left:2px}`,
    better: `<div class="pn" style="padding:24px"><div class="hd"><div class="h">Notifications</div><div class="s">Choose what reaches your inbox.</div></div><div class="r r1" style="margin-top:24px"><div class="tx"><div class="t">Comments</div><div class="d">When someone replies to you</div></div><span class="tg"></span></div><div class="r r2" style="margin-top:16px"><div class="tx"><div class="t">Mentions</div><div class="d">When someone tags you</div></div><span class="tg"></span></div><div class="r r3" style="margin-top:16px"><div class="tx"><div class="t">Product news</div><div class="d">Once a month, at most</div></div><span class="tg off"></span></div></div>`,
    worse: `<div class="pn" style="padding:19px"><div class="hd"><div class="h">Notifications</div><div class="s">Choose what reaches your inbox.</div></div><div class="r r1" style="margin-top:22px"><div class="tx"><div class="t">Comments</div><div class="d">When someone replies to you</div></div><span class="tg"></span></div><div class="r r2" style="margin-top:13px"><div class="tx"><div class="t">Mentions</div><div class="d">When someone tags you</div></div><span class="tg"></span></div><div class="r r3" style="margin-top:13px"><div class="tx"><div class="t">Product news</div><div class="d">Once a month, at most</div></div><span class="tg off"></span></div></div>`,
    marks: [
      { type: 'inset', outer: '.pn', inner: '.hd', side: 'left', dy: 8 },
      { type: 'gap', from: '.hd', to: '.r1', axis: 'y', dx: 200 },
      { type: 'gap', from: '.r1', to: '.r2', axis: 'y', dx: 200 },
    ],
  },

  // 8.4 Thorough down to the last detail
  {
    id: 'tabular-numbers', n: '8.4', group: 'Good design (Dieter Rams)', name: 'Thorough down to the last detail', level: 'Hard',
    context: 'A table of invoice amounts',
    rule: 'Small details (truncation, alignment of icons, numbers) are part of the design.',
    why: 'Small details are what people mean when they say it feels well made.',
    from: 'Dieter Rams, ten principles of good design',
    snob: "Numbers line up by place value, or they're hard to compare.",
    w: 360,
    css: `.tb{width:320px;padding:4px 0;${CARD}}
      .r{display:grid;grid-template-columns:1fr 120px;padding:10px 16px;font-size:14px;line-height:20px}
      .r+.r{border-top:1px solid #EFEFF4}
      .hd{font-size:12px;line-height:16px;color:#636366;font-weight:500}
      .amt{display:inline-block}`,
    better: `<div class="tb" style="font-variant-numeric:tabular-nums"><div class="r hd"><span>Client</span><span style="text-align:right">Amount (€)</span></div><div class="r"><span>Northwind</span><span style="text-align:right"><span class="amt">1,240.00</span></span></div><div class="r"><span>Atlas Studio</span><span style="text-align:right"><span class="amt">86.50</span></span></div><div class="r"><span>Acme Corp</span><span style="text-align:right"><span class="amt">12,900.00</span></span></div><div class="r"><span>Bluebird</span><span style="text-align:right"><span class="amt">7.25</span></span></div></div>`,
    worse: `<div class="tb" style="font-variant-numeric:proportional-nums"><div class="r hd"><span>Client</span><span>Amount (€)</span></div><div class="r"><span>Northwind</span><span><span class="amt">1,240.00</span></span></div><div class="r"><span>Atlas Studio</span><span><span class="amt">86.50</span></span></div><div class="r"><span>Acme Corp</span><span><span class="amt">12,900.00</span></span></div><div class="r"><span>Bluebird</span><span><span class="amt">7.25</span></span></div></div>`,
    marks: [{ type: 'edges', sels: ['.amt'], side: 'right' }],
  },

  // 6.6 Doherty threshold
  {
    id: 'doherty', n: '6.6', group: 'UX laws', name: 'Doherty threshold', level: 'Hard',
    context: 'Liking a post. Watch both loop.',
    rule: 'Respond within about 400ms, or show progress right away.',
    why: 'Fast feedback keeps people in flow.',
    from: 'Doherty and Thadani, IBM, 1982',
    snob: 'A second feels like a long time when nothing is moving.',
    w: 360,
    css: `.post{width:320px;padding:16px;position:relative;${CARD}}
      .top{display:flex;gap:10px;align-items:center}
      .av{width:32px;height:32px;border-radius:99px;background:#FFE1D2}
      .n{font-weight:600;font-size:14px;line-height:20px}.tm{font-size:12px;line-height:16px;color:#8E8E93}
      .tx{margin-top:10px;font-size:14px;line-height:20px}
      .acts{margin-top:12px;display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#636366}
      .hrt{width:20px;height:20px;display:block}
      .hrt path{stroke-width:2;animation:4s infinite}
      .fast .hrt path{animation-name:hf}.slow .hrt path{animation-name:hs}
      .cnt{position:relative;display:inline-block;width:20px;height:16px}
      .cnt span{position:absolute;left:0;top:0;line-height:16px}
      .fast .c1{animation:af 4s infinite}.fast .c2{animation:bf 4s infinite}
      .slow .c1{animation:as 4s infinite}.slow .c2{animation:bs 4s infinite}
      .cur{position:absolute;width:20px;height:20px;animation:mv 4s infinite}
      @keyframes hf{0%,20%{fill:transparent;stroke:#8E8E93}21%,88%{fill:#E5245B;stroke:#E5245B}89%,100%{fill:transparent;stroke:#8E8E93}}
      @keyframes hs{0%,50%{fill:transparent;stroke:#8E8E93}51%,88%{fill:#E5245B;stroke:#E5245B}89%,100%{fill:transparent;stroke:#8E8E93}}
      @keyframes af{0%,20%{opacity:1}21%,88%{opacity:0}89%,100%{opacity:1}}
      @keyframes bf{0%,20%{opacity:0}21%,88%{opacity:1}89%,100%{opacity:0}}
      @keyframes as{0%,50%{opacity:1}51%,88%{opacity:0}89%,100%{opacity:1}}
      @keyframes bs{0%,50%{opacity:0}51%,88%{opacity:1}89%,100%{opacity:0}}
      @keyframes mv{0%{left:250px;top:24px;opacity:0}5%{opacity:1}17%{left:26px;top:120px;transform:scale(1)}20%{transform:scale(.8)}23%{transform:scale(1)}80%{left:26px;top:120px;opacity:1}90%,100%{left:250px;top:24px;opacity:0}}`,
    better: `<div class="post fast"><div class="top"><div class="av"></div><div><div class="n">Jonas Berg</div><div class="tm">2h</div></div></div><div class="tx">Shipped the new onboarding today. Small change, big drop in drop-off.</div><div class="acts">${ICON_HEART}<span class="cnt"><span class="c1">24</span><span class="c2">25</span></span></div>${CURSOR}</div>`,
    worse: `<div class="post slow"><div class="top"><div class="av"></div><div><div class="n">Jonas Berg</div><div class="tm">2h</div></div></div><div class="tx">Shipped the new onboarding today. Small change, big drop in drop-off.</div><div class="acts">${ICON_HEART}<span class="cnt"><span class="c1">24</span><span class="c2">25</span></span></div>${CURSOR}</div>`,
    marksBetter: [{ type: 'box', sel: '.acts', label: 'Responds right away', pos: 'right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.acts', label: 'Responds after 1.2 seconds', pos: 'right', kind: 'fail' }],
  },

  // 1.2 Similarity
  {
    id: 'similarity', n: '1.2', group: 'Perception', name: 'Similarity', level: 'Medium',
    context: 'A help article with links',
    rule: 'Things that look alike should act alike, and things that act differently should look different.',
    why: "People guess what's clickable from how it looks.",
    from: 'Gestalt psychology, 1920s',
    snob: 'Blue text that does nothing is a small betrayal.',
    w: 400,
    css: `.a{width:360px;padding:20px;${CARD}}
      .h{font-weight:600;font-size:16px;line-height:22px;margin-bottom:8px}
      .p{margin:0;font-size:14px;line-height:22px;color:#3A3A3C}
      .lk{color:#2F5BD3;text-decoration:underline;text-underline-offset:2px}
      .term{font-weight:600;color:#1C1C1E}
      .term.blue{color:#2F5BD3;font-weight:400}`,
    better: `<div class="a"><div class="h">Sharing a project</div><p class="p">Anyone with <span class="term">edit access</span> can invite others. To change who can see a project, open <span class="lk">sharing settings</span> or read the <span class="lk">guide to roles</span>.</p></div>`,
    worse: `<div class="a"><div class="h">Sharing a project</div><p class="p">Anyone with <span class="term blue">edit access</span> can invite others. To change who can see a project, open <span class="lk">sharing settings</span> or read the <span class="lk">guide to roles</span>.</p></div>`,
    marksBetter: [{ type: 'box', sel: '.term', label: 'Bold, not blue: not a link', at: '.p', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.term', label: 'Blue, but not a link', at: '.p', pos: 'bottom', kind: 'fail' }],
  },

  // 1.3 Common region
  {
    id: 'common-region', n: '1.3', group: 'Perception', name: 'Common region', level: 'Easy',
    context: 'A pricing comparison',
    rule: 'A shared container groups its contents, even when spacing is the same.',
    why: 'Boxes and backgrounds are the strongest grouping signal.',
    from: 'Gestalt, later work by Stephen Palmer, 1992',
    snob: 'A card is a promise that everything inside it is one thing.',
    w: 440,
    css: `.pg{width:420px;background:#fff;border-radius:12px;padding:16px;display:flex;gap:12px;box-shadow:0 0 0 1px rgba(0,0,0,.06)}
      .p{flex:1;padding:12px;border-radius:10px}
      .p.box{background:#F7F7F9;box-shadow:inset 0 0 0 1px #E5E5EA}
      .n{font-weight:600;font-size:14px;line-height:20px}
      .pr{font-size:20px;line-height:28px;font-weight:600;margin-top:4px}
      .f{font-size:12px;line-height:18px;color:#636366;margin-top:2px}
      .pr + .f{margin-top:8px}`,
    better: `<div class="pg"><div class="p box"><div class="n">Starter</div><div class="pr">$0</div><div class="f">1 project</div><div class="f">Community help</div><div class="f">Basic exports</div></div><div class="p box mid"><div class="n">Pro</div><div class="pr">$12</div><div class="f">Unlimited projects</div><div class="f">Email help</div><div class="f">All exports</div></div><div class="p box"><div class="n">Team</div><div class="pr">$40</div><div class="f">Shared libraries</div><div class="f">Priority help</div><div class="f">Admin controls</div></div></div>`,
    worse: `<div class="pg"><div class="p"><div class="n">Starter</div><div class="pr">$0</div><div class="f">1 project</div><div class="f">Community help</div><div class="f">Basic exports</div></div><div class="p mid"><div class="n">Pro</div><div class="pr">$12</div><div class="f">Unlimited projects</div><div class="f">Email help</div><div class="f">All exports</div></div><div class="p"><div class="n">Team</div><div class="pr">$40</div><div class="f">Shared libraries</div><div class="f">Priority help</div><div class="f">Admin controls</div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.mid', label: 'One container, one plan', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.mid', label: 'Nothing holds it together', pos: 'bottom', kind: 'fail' }],
  },

  // 2.1 Visual hierarchy
  {
    id: 'hierarchy', n: '2.1', group: 'Hierarchy and layout', name: 'Visual hierarchy', level: 'Easy',
    context: 'A dashboard stat card',
    rule: 'Every screen has one clear starting point, then a second level, then the rest.',
    why: 'People scan before they read. Hierarchy tells them where to start.',
    from: 'Graphic design tradition',
    snob: 'When everything shouts, nothing gets heard.',
    w: 340,
    css: `.c{width:280px;padding:20px;${CARD}}
      .lb,.num,.ch{display:block}
      .s .lb{font-size:13px;line-height:18px;color:#636366}
      .s .num{font-size:32px;line-height:40px;font-weight:600;margin-top:4px;letter-spacing:-.01em}
      .s .ch{font-size:13px;line-height:18px;color:#1A7F45;margin-top:4px}
      .f .lb,.f .num,.f .ch{font-size:16px;line-height:24px;color:#1C1C1E;font-weight:400;margin-top:4px}
      .f .lb{margin-top:0}`,
    better: `<div class="c s"><span class="lb">Revenue · last 30 days</span><span class="num">€48,210</span><span class="ch">+12% on last month</span></div>`,
    worse: `<div class="c f"><span class="lb">Revenue · last 30 days</span><span class="num">€48,210</span><span class="ch">+12% on last month</span></div>`,
    marks: [{ type: 'size', sel: '.num', prop: 'font-size', pos: 'right' }, { type: 'size', sel: '.lb', prop: 'font-size', pos: 'top-right' }],
  },

  // 3.3 Type scale contrast
  {
    id: 'scale-contrast', n: '3.3', group: 'Typography', name: 'Type scale contrast', level: 'Medium',
    context: 'A settings page section',
    rule: 'Sizes in a hierarchy differ enough to be seen, about 1.25 times or more.',
    why: 'Sizes that are almost the same look like a mistake.',
    from: 'Modular scales in typography',
    snob: "If you can't tell it's a heading, it isn't one.",
    w: 380,
    css: `.c{width:340px;padding:20px;${CARD}}
      .b{margin:6px 0 0;font-size:14px;line-height:20px;color:#3A3A3C}
      .row{margin-top:16px;padding-top:16px;border-top:1px solid #EFEFF4;display:flex;justify-content:space-between;font-size:14px;line-height:20px}
      .v{color:#636366}`,
    better: `<div class="c"><div class="h" style="font-size:20px;line-height:28px;font-weight:600">Privacy</div><p class="b">Control who can find you and what they see on your profile.</p><div class="row"><span>Profile visibility</span><span class="v">Team only</span></div></div>`,
    worse: `<div class="c"><div class="h" style="font-size:15px;line-height:20px;font-weight:500">Privacy</div><p class="b">Control who can find you and what they see on your profile.</p><div class="row"><span>Profile visibility</span><span class="v">Team only</span></div></div>`,
    marks: [{ type: 'ratio', a: '.h', b: '.b', min: 1.25, pos: 'right' }],
  },

  // 3.5 Readable size
  {
    id: 'readable-size', n: '3.5', group: 'Typography', name: 'Readable size', level: 'Easy',
    context: 'An app permissions list',
    rule: 'Body text is at least 14px in product UI and 16px for reading.',
    why: 'Small text costs everyone effort and locks some people out.',
    from: 'Accessibility and platform guidelines (Apple, Material)',
    snob: 'Tiny grey text looks refined until someone tries to read it.',
    w: 380,
    css: `.l{width:340px;${CARD}}
      .r{display:flex;gap:16px;align-items:center;padding:14px 16px}
      .r+.r{border-top:1px solid #EFEFF4}
      .tx{flex:1}.t{font-weight:500;font-size:15px;line-height:20px}
      .d{color:#636366;margin-top:2px}
      .tg{width:40px;height:24px;border-radius:99px;background:#34C759;position:relative;flex:none}
      .tg::after{content:"";position:absolute;right:2px;top:2px;width:20px;height:20px;border-radius:99px;background:#fff}
      .tg.off{background:#E5E5EA}.tg.off::after{right:auto;left:2px}`,
    better: `<div class="l"><div class="r"><div class="tx"><div class="t">Location</div><div class="d d1" style="font-size:14px;line-height:20px">Used to suggest nearby offices when you book a room.</div></div><span class="tg"></span></div><div class="r"><div class="tx"><div class="t">Contacts</div><div class="d" style="font-size:14px;line-height:20px">Used to find teammates who already use the app.</div></div><span class="tg off"></span></div></div>`,
    worse: `<div class="l"><div class="r"><div class="tx"><div class="t">Location</div><div class="d d1" style="font-size:11px;line-height:14px">Used to suggest nearby offices when you book a room.</div></div><span class="tg"></span></div><div class="r"><div class="tx"><div class="t">Contacts</div><div class="d" style="font-size:11px;line-height:14px">Used to find teammates who already use the app.</div></div><span class="tg off"></span></div></div>`,
    marks: [{ type: 'size', sel: '.d1', prop: 'font-size', min: 14, pos: 'top-right' }],
  },

  // 3.6 Left-aligned body text
  {
    id: 'left-aligned', n: '3.6', group: 'Typography', name: 'Left-aligned body text', level: 'Medium',
    context: 'An onboarding screen',
    rule: 'Paragraphs are left-aligned. Centre only short lines, like a headline.',
    why: 'A ragged left edge makes every line start in a new place.',
    from: 'Typographic tradition',
    snob: 'Centred paragraphs make every line start in a different place.',
    w: 360,
    css: `.c{width:320px;padding:24px;${CARD}}
      .h{font-weight:600;font-size:20px;line-height:28px;text-align:center}
      .p{margin:8px 0 0;font-size:14px;line-height:22px;color:#3A3A3C}
      .go{margin-top:36px;height:38px;border-radius:8px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}`,
    better: `<div class="c"><div class="h">Welcome to Atlas</div><p class="p" style="text-align:left">Atlas keeps your team's docs, decisions and tasks in one place. Start with a project, invite a few people, and we'll show you around as you go.</p><div class="go">Create a project</div></div>`,
    worse: `<div class="c"><div class="h">Welcome to Atlas</div><p class="p" style="text-align:center">Atlas keeps your team's docs, decisions and tasks in one place. Start with a project, invite a few people, and we'll show you around as you go.</p><div class="go">Create a project</div></div>`,
    marks: [{ type: 'lines', sel: '.p', pos: 'bottom' }],
  },

  // 4.3 Semantic colour
  {
    id: 'semantic-colour', n: '4.3', group: 'Colour and contrast', name: 'Semantic colour', level: 'Easy',
    context: 'The footer of an edit form',
    rule: 'Colours keep their meaning: red is danger, green is success, and so on.',
    why: 'People bring these meanings with them. Breaking them causes mistakes.',
    from: 'Convention, design systems',
    snob: 'A red Save button makes people hesitate before saving.',
    w: 400,
    css: `.c{width:360px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500}
      .in{margin-top:4px;height:38px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;font-size:14px}
      .ft{display:flex;align-items:center;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:1px solid #EFEFF4}
      .del{font-size:13px;font-weight:500;color:#D92D20}
      .right{display:flex;gap:8px}
      .right span{height:34px;padding:0 14px;border-radius:8px;display:inline-flex;align-items:center;font-size:13px;font-weight:500}
      .c2{border:1px solid #D1D1D6}.save{color:#fff}`,
    better: `<div class="c"><div class="l">Project name</div><div class="in">Q3 launch plan</div><div class="ft"><span class="del">Delete project</span><div class="right"><span class="c2">Cancel</span><span class="save" style="background:#2F5BD3">Save changes</span></div></div></div>`,
    worse: `<div class="c"><div class="l">Project name</div><div class="in">Q3 launch plan</div><div class="ft"><span class="del">Delete project</span><div class="right"><span class="c2">Cancel</span><span class="save" style="background:#D92D20">Save changes</span></div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.save', label: 'Safe action, calm colour', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.save', label: 'Red reads as danger', pos: 'bottom', kind: 'fail' }],
  },

  // 5.1 Show what's happening
  {
    id: 'system-status', n: '5.1', group: 'Usability heuristics', name: "Show what's happening", level: 'Easy',
    context: 'Just after clicking Save',
    rule: "The system always tells people what it's doing.",
    why: 'Silence makes people click again, wait, or leave.',
    from: 'Jakob Nielsen, 10 usability heuristics, 1994',
    snob: 'No feedback looks broken, so people click again.',
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500}
      .ta{margin-top:4px;height:72px;border:1px solid #C7C7CC;border-radius:8px;padding:8px 12px;font-size:14px;line-height:20px}
      .ft{display:flex;justify-content:flex-end;margin-top:16px}
      .btn{height:36px;padding:0 16px;border-radius:8px;background:#1C1C1E;color:#fff;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:500}
      .btn.busy{opacity:.7}
      .sp{width:14px;height:14px;border-radius:99px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:spin .8s linear infinite}
      @keyframes spin{to{transform:rotate(360deg)}}`,
    better: `<div class="c"><div class="l">Team update</div><div class="ta">Launch moves to Tuesday. Design review stays on Monday.</div><div class="ft"><span class="btn busy"><span class="sp"></span>Saving…</span></div></div>`,
    worse: `<div class="c"><div class="l">Team update</div><div class="ta">Launch moves to Tuesday. Design review stays on Monday.</div><div class="ft"><span class="btn">Save</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.btn', label: "Shows it's working", pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.btn', label: 'Looks like nothing happened', pos: 'bottom', kind: 'fail' }],
  },

  // 5.5 Prevent errors
  {
    id: 'prevent-errors', n: '5.5', group: 'Usability heuristics', name: 'Prevent errors', level: 'Medium',
    context: 'Picking a return date (today is the 14th)',
    rule: 'Stop mistakes before they happen rather than reporting them after.',
    why: 'The best error message is the one nobody sees.',
    from: 'Jakob Nielsen, 10 usability heuristics, 1994',
    snob: "Don't offer an option you'll reject anyway.",
    w: 340,
    css: `.c{width:300px;padding:16px;${CARD}}
      .m{font-weight:600;font-size:14px;line-height:20px;margin-bottom:8px}
      .g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:12px;line-height:30px;font-variant-numeric:tabular-nums}
      .wd{color:#8E8E93;font-size:11px;line-height:20px}
      .d{border-radius:99px}
      .d.past{color:#C7C7CC;text-decoration:line-through}
      .d.today{box-shadow:inset 0 0 0 1px #1C1C1E}
      .d.sel{background:#1C1C1E;color:#fff}
      .d.bad{background:#D92D20;color:#fff}
      .err{margin-top:8px;font-size:12px;line-height:16px;color:#B42318}`,
    better: null, worse: null,
    marksBetter: [{ type: 'box', sel: '.past', label: "Past days can't be picked", at: '.m', pos: 'right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.err', label: 'Error after the fact', pos: 'top-right', kind: 'fail' }],
  },

  // 5.8 Help people recover
  {
    id: 'recover', n: '5.8', group: 'Usability heuristics', name: 'Help people recover', level: 'Easy',
    context: 'A file upload that failed',
    rule: 'Error messages say what went wrong and how to fix it.',
    why: 'A vague error is a dead end.',
    from: 'Jakob Nielsen, 10 usability heuristics, 1994',
    snob: "\"Invalid input\" doesn't tell anyone what to fix.",
    w: 380,
    css: `.c{width:340px;padding:16px;${CARD}}
      .f{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:10px;background:#FEF3F2;box-shadow:inset 0 0 0 1px #FECDCA}
      .f svg{flex:none;margin-top:2px}
      .t{font-weight:600;font-size:14px;line-height:20px;color:#1C1C1E}
      .msg{font-size:13px;line-height:18px;color:#3A3A3C;margin-top:2px}
      .lk{display:inline-block;margin-top:8px;font-size:13px;font-weight:500;color:#1C1C1E;text-decoration:underline;text-underline-offset:2px}`,
    better: `<div class="c"><div class="f">${ICON_ALERT}<div><div class="t">Q3 report.pdf didn't upload</div><div class="msg">It's 32 MB and the limit is 25 MB. Compress it or split it into two files.</div><span class="lk">Try another file</span></div></div></div>`,
    worse: `<div class="c"><div class="f">${ICON_ALERT}<div><div class="t">Upload failed</div><div class="msg">Error 413. Invalid request.</div><span class="lk">Try another file</span></div></div></div>`,
    marksBetter: [{ type: 'box', sel: '.msg', label: 'What happened, and the fix', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.msg', label: 'Nothing to act on', pos: 'bottom', kind: 'fail' }],
  },

  // 6.1 Fitts's law
  {
    id: 'fitts', n: '6.1', group: 'UX laws', name: "Fitts's law", level: 'Medium',
    context: 'A chat on a phone',
    rule: 'Important targets are big and close to where people already are.',
    why: 'Small, far targets take longer to hit and get missed.',
    from: 'Paul Fitts, 1954',
    snob: 'A target you have to aim at is too small.',
    w: 320,
    css: `.ph{width:280px;height:300px;border-radius:20px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08);display:flex;flex-direction:column;overflow:hidden}
      .hd{height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid #EFEFF4;font-weight:600;font-size:14px}
      .body{flex:1;padding:12px;display:flex;flex-direction:column;gap:8px;justify-content:flex-end}
      .b{max-width:75%;padding:8px 12px;border-radius:14px;font-size:13px;line-height:18px}
      .b.them{background:#F2F2F7;align-self:flex-start}
      .b.me{background:#1C1C1E;color:#fff;align-self:flex-end}
      .cp{display:flex;align-items:center;gap:8px;padding:8px 10px;border-top:1px solid #EFEFF4}
      .in{flex:1;height:40px;border-radius:99px;background:#F2F2F7;display:flex;align-items:center;padding:0 14px;font-size:13px}
      .send{display:flex;align-items:center;justify-content:center;border-radius:99px;background:#1C1C1E;flex:none}
      .send svg{display:block}`,
    better: `<div class="ph"><div class="hd">Mira</div><div class="body"><div class="b them">Can you send the deck before 3?</div><div class="b me">On it</div></div><div class="cp"><div class="in">Sending it now</div><span class="send" style="width:44px;height:44px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></span></div></div>`,
    worse: `<div class="ph"><div class="hd">Mira<span class="send" style="width:22px;height:22px"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></span></div><div class="body"><div class="b them">Can you send the deck before 3?</div><div class="b me">On it</div></div><div class="cp"><div class="in">Sending it now</div></div></div>`,
    marks: [{ type: 'size', sel: '.send', prop: 'height', min: 44, pos: 'left' }],
  },

  // 6.2 Hick's law
  {
    id: 'hick', n: '6.2', group: 'UX laws', name: "Hick's law", level: 'Easy',
    context: 'An onboarding question',
    rule: 'More choices mean slower decisions. Cut or group them.',
    why: 'Every option adds time and doubt.',
    from: 'Hick and Hyman, 1952',
    snob: 'Fourteen options feels generous to the team and tiring to the user.',
    w: 400,
    css: `.c{width:360px;padding:20px;${CARD}}
      .q{font-weight:600;font-size:17px;line-height:24px}
      .s{font-size:13px;line-height:18px;color:#636366;margin-top:2px}
      .os{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
      .opt{height:32px;padding:0 12px;border-radius:99px;box-shadow:inset 0 0 0 1px #D1D1D6;display:inline-flex;align-items:center;font-size:13px}`,
    better: `<div class="c"><div class="q">What brings you here?</div><div class="s">Pick one. You can change it later.</div><div class="os"><span class="opt">Plan projects</span><span class="opt">Track tasks</span><span class="opt">Write docs</span><span class="opt">Something else</span></div></div>`,
    worse: `<div class="c"><div class="q">What brings you here?</div><div class="s">Pick one. You can change it later.</div><div class="os"><span class="opt">Plan projects</span><span class="opt">Track tasks</span><span class="opt">Write docs</span><span class="opt">Roadmaps</span><span class="opt">OKRs</span><span class="opt">Sprints</span><span class="opt">Wikis</span><span class="opt">Meeting notes</span><span class="opt">Hiring</span><span class="opt">CRM</span><span class="opt">Bug tracking</span><span class="opt">Design reviews</span><span class="opt">Budgets</span><span class="opt">Something else</span></div></div>`,
    marks: [{ type: 'count', sel: '.opt', noun: 'option', max: 5, pos: 'bottom' }],
  },

  // 6.5 Tesler's law
  {
    id: 'tesler', n: '6.5', group: 'UX laws', name: "Tesler's law", level: 'Hard',
    context: 'A card payment form',
    rule: "Some complexity can't be removed. The product should carry it, not the user.",
    why: 'One engineer handling it once beats a million users handling it daily.',
    from: 'Larry Tesler, 1980s',
    snob: "If the product can work it out, it shouldn't ask.",
    w: 360,
    css: `.c{width:320px;padding:20px;${CARD}}
      .l{font-size:13px;line-height:16px;font-weight:500;margin-bottom:4px}
      .in{height:38px;border:1px solid #C7C7CC;border-radius:8px;padding:0 8px 0 12px;display:flex;align-items:center;gap:8px;font-size:14px;font-variant-numeric:tabular-nums}
      .in span:first-child{flex:1}
      .brand{height:22px;padding:0 6px;border-radius:4px;background:#1A1F71;color:#fff;font-size:10px;font-weight:700;letter-spacing:.06em;display:inline-flex;align-items:center}
      .seg{display:flex;padding:2px;border-radius:8px;background:#F2F2F7;margin-bottom:16px}
      .seg span{flex:1;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:#3A3A3C}
      .seg .on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.12);color:#1C1C1E}
      .go{margin-top:16px;height:38px;border-radius:8px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}`,
    better: `<div class="c"><div class="l">Card number</div><div class="in"><span>4242 4242 4242 4242</span><span class="brand">VISA</span></div><div class="go">Pay €48.00</div></div>`,
    worse: `<div class="c"><div class="l">Card type</div><div class="seg"><span class="on">Visa</span><span>Mastercard</span><span>Amex</span></div><div class="l">Card number</div><div class="in"><span>4242 4242 4242 4242</span></div><div class="go">Pay €48.00</div></div>`,
    marksBetter: [{ type: 'box', sel: '.brand', label: 'Brand detected', pos: 'top-right', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.seg', label: 'Asks what it could work out', pos: 'top-right', kind: 'fail' }],
  },

  // 7.2 One primary action
  {
    id: 'one-primary', n: '7.2', group: 'Words and actions', name: 'One primary action', level: 'Easy',
    context: 'The footer of a post editor',
    rule: 'Each view has one main action that looks like one.',
    why: 'When everything is primary, nothing is.',
    from: 'Design system convention',
    snob: 'One filled button per screen. Pick wisely.',
    w: 400,
    css: `.c{width:360px;padding:20px;${CARD}}
      .t{font-weight:600;font-size:16px;line-height:22px}
      .ln{height:8px;border-radius:4px;background:#EFEFF4;margin-top:10px}.ln.s{width:70%}
      .ft{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}
      .ft span{height:34px;padding:0 14px;border-radius:8px;display:inline-flex;align-items:center;font-size:13px;font-weight:500;box-shadow:inset 0 0 0 1px #D1D1D6}
      .ft .fill{background:#1C1C1E;color:#fff;box-shadow:none}`,
    better: `<div class="c"><div class="t">Release notes · v2.4</div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ft"><span>Cancel</span><span>Save draft</span><span class="fill">Publish</span></div></div>`,
    worse: `<div class="c"><div class="t">Release notes · v2.4</div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ft"><span class="fill">Cancel</span><span class="fill">Save draft</span><span class="fill">Publish</span></div></div>`,
    marks: [{ type: 'count', sel: '.fill', noun: 'filled button', max: 1, anchor: '.ft', pos: 'bottom' }],
  },

  // 8.2 Honest design
  {
    id: 'honest', n: '8.2', group: 'Good design (Dieter Rams)', name: 'Honest design', level: 'Easy',
    context: 'A newsletter pop-up',
    rule: "Don't trick people into choices.",
    why: "Trust lost to a dark pattern doesn't come back.",
    from: 'Dieter Rams; dark patterns work by Harry Brignull',
    snob: 'Guilt-tripping people is a dark pattern.',
    w: 360,
    css: `.c{width:300px;padding:24px;text-align:center;${CARD}box-shadow:0 0 0 1px rgba(0,0,0,.06),0 12px 32px rgba(0,0,0,.10)}
      .t{font-weight:600;font-size:18px;line-height:24px}
      .d{font-size:13px;line-height:18px;color:#636366;margin-top:4px}
      .in{margin-top:16px;height:38px;border:1px solid #C7C7CC;border-radius:8px;padding:0 12px;display:flex;align-items:center;font-size:14px;color:#8E8E93}
      .go{margin-top:8px;height:38px;border-radius:8px;background:#1C1C1E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500}
      .nw{display:flex;justify-content:center;margin-top:8px}`,
    better: `<div class="c"><div class="t">Get 10% off your first order</div><div class="d">One email a week. Unsubscribe any time.</div><div class="in">you@example.com</div><div class="go">Subscribe</div><div class="nw"><span class="no" style="font-size:13px;line-height:34px;font-weight:500;color:#1C1C1E;padding:0 12px">No thanks</span></div></div>`,
    worse: `<div class="c"><div class="t">Get 10% off your first order</div><div class="d">One email a week. Unsubscribe any time.</div><div class="in">you@example.com</div><div class="go">Subscribe</div><div class="nw"><span class="no" style="font-size:10px;line-height:20px;color:#C7C7CC;margin-top:6px">No thanks, I don't like saving money</span></div></div>`,
    marksBetter: [{ type: 'box', sel: '.no', label: 'A plain choice', pos: 'bottom', kind: 'pass' }],
    marksWorse: [{ type: 'box', sel: '.no', label: 'Tiny, grey and guilt-tripping', pos: 'bottom', kind: 'fail' }],
  },
];

// 5.5 calendar is generated, so both versions share one layout
(() => {
  const p = PAIRS.find((x) => x.id === 'prevent-errors');
  const wd = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="wd">${d}</span>`).join('');
  const days = (mode) => {
    let out = '<span></span><span></span><span></span><span></span><span></span>';
    for (let d = 1; d <= 30; d++) {
      let cls = 'd';
      if (mode === 'better' && d < 14) cls += ' past';
      if (d === 14) cls += ' today';
      if (mode === 'better' && d === 18) cls += ' sel';
      if (mode === 'worse' && d === 9) cls += ' bad';
      out += `<span class="${cls}">${d}</span>`;
    }
    return out;
  };
  p.better = `<div class="c"><div class="m">November</div><div class="g">${wd}${days('better')}</div></div>`;
  p.worse = `<div class="c"><div class="m">November</div><div class="g">${wd}${days('worse')}</div><div class="err">Return date can't be in the past.</div></div>`;
})();
