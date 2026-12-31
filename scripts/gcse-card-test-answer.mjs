// Typed-review fixtures must use the accepted source answer: a rendered fraction's
// textContent joins numerator and denominator without the division operator.
export async function gcseCardTestAnswer(page, id) {
  // Route clicks finish before the flashcard render and its saved queue exist.
  await page.locator("#kr-input").waitFor({ state: "visible" });
  return page.evaluate(requested => {
    const key=requested||JSON.parse(localStorage.getItem('narajos-gcse-fc-active-v1')).queue[0];
    const [topic,n]=key.split('-');
    // Photo cards have their own file and named IDs, for example b1-photonervecell.
    const photo=(window.KeystoneFlashPhotos?.CARDS.gcse||[]).find(c=>key===c.deck+'-photo'+c.key);
    if(photo)return photo.answer;
    const card=window.KeystoneGcseDecks[topic]?.[Number(n)-1];
    if(!card)throw new Error('Missing forward GCSE test card: '+key);
    return card[1];
  }, id);
}
