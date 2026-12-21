// Typed-review fixtures must use the accepted source answer: a rendered fraction's
// textContent joins numerator and denominator without the division operator.
export function gcseCardTestAnswer(page, id) {
  return page.evaluate(requested => {
    const key=requested||JSON.parse(localStorage.getItem('narajos-gcse-fc-active-v1')).queue[0];
    const [topic,n]=key.split('-');
    const card=window.KeystoneGcseDecks[topic]?.[Number(n)-1];
    if(!card)throw new Error('Missing forward GCSE test card: '+key);
    return card[1];
  }, id);
}
