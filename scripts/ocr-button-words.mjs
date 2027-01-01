// The OCR copies are built from pinned A-level snapshots. This applies the site-wide
// "do it again" words (docs/instructional-language-standard.md) to the built copy.
const ICON='<svg class="replay-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M4 4v6h6"/><path d="M5.5 15a7.5 7.5 0 1 0 1.5-8L4 10"/></svg>';
const BIG='style="min-width:44px;min-height:44px"';
const WORDS=[
  ['Try this one again','Try again'],['Do the set again','Start again'],
  ['Yes, clear course data','Yes, delete saved work'],['Clear browser data for this course','Delete saved work for this course'],
  ['Reset to the example set-up','Reset settings'],['Reset to the AQA set-up','Reset settings'],
  ['>Restart the count</button>','>Reset count</button>'],
  ['<button class="btn small" id="zreset" type="button">Restart</button>',`<button class="btn small" id="zreset" type="button" aria-label="Replay" title="Replay" ${BIG}>${ICON}</button>`],
  ['<button class="btn" id="replay" type="button" hidden>Replay method</button>',`<button class="btn" id="replay" type="button" hidden aria-label="Replay method" title="Replay method" ${BIG}>${ICON}</button>`],
  ["button.textContent = 'Replay animation';",`button.innerHTML = '${ICON}'; button.setAttribute('aria-label', 'Replay animation'); button.style.minWidth = button.style.minHeight = '44px';`],
  ["button.textContent = playing ? 'Pause animation' : 'Resume animation';","button.removeAttribute('aria-label');\n    button.textContent = playing ? 'Pause animation' : 'Resume animation';"],
  ['\n.spd.icon{margin-left:.3rem;padding:.4rem .5rem}\n','\n.spd.icon{margin-left:.3rem;padding:.4rem .5rem}\n@media (max-width:480px){.stepper{flex-wrap:wrap}}\n'],
];
export function buttonWords(text){
  for(const [from,to] of WORDS)text=text.replaceAll(from,to);
  return text.replace(/<button type="button" class="spd icon" id="(cnew|creset)" aria-label="[^"]*" title="[^"]*">\$\{I\("reset",18\)\}<\/button>/g,'<button type="button" class="spd" id="$1">Reset</button>');
}
