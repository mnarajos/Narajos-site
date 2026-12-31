/* Human Biology (F170 and F171) flashcard answer rules.
   This file is data only. How to fill it in: docs/flashcard-wording-instructions.md.
   The matching code is in /assets/flashcard-match.js and must not be changed from here.
   Keep one entry per line so that changes are easy to review.

   A card's own extra accepted answers stay with the card. These lists apply wherever an answer appears.
   ALTS.ok:     [answer, [accepted alternatives]]  counted as right.
   ALTS.avoid:  [answer, [wordings]]  counted as right this time, with a note to use the full term.
   ALTS.reject: [answer, [wordings]]  definite rejects: never right, and "my answer was right too" is not offered.
   STRICT:      words that must be spelt exactly. A near spelling is a definite reject.
   TWINS:       groups of near-twin terms, for example ["mitosis","meiosis"]. Typing a twin is a definite reject.
   FHINT_AUTO:  answers whose card always shows its starting letters. */
window.KeystoneHumanBiologyFlashRules={
 ALTS:{
  ok:[
  ],
  avoid:[
  ],
  reject:[
  ]
 },
 STRICT:[
 ],
 TWINS:[
 ],
 FHINT_AUTO:[
 ]
};
