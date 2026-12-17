// Written Learn text for the GCSE lessons that do not yet have diagrams and questions. Keyed by the topic parameter of the generic Learn link.
import { gcseLearnTextB1 } from "./gcse-learn-text-b1.js";
import { gcseLearnTextB2 } from "./gcse-learn-text-b2.js";
import { gcseLearnTextB3 } from "./gcse-learn-text-b3.js";
import { gcseLearnTextB7 } from "./gcse-learn-text-b7.js";
import { gcseLearnTextC1 } from "./gcse-learn-text-c1.js";
import { gcseLearnTextC3 } from "./gcse-learn-text-c3.js";
import { gcseLearnTextC5 } from "./gcse-learn-text-c5.js";
import { gcseLearnTextC9 } from "./gcse-learn-text-c9.js";
import { gcseLearnTextP1 } from "./gcse-learn-text-p1.js";
import { gcseLearnTextP6 } from "./gcse-learn-text-p6.js";

export const gcseLearnText = {
  ...gcseLearnTextB1, ...gcseLearnTextB2, ...gcseLearnTextB3, ...gcseLearnTextB7,
  ...gcseLearnTextC1, ...gcseLearnTextC3, ...gcseLearnTextC5, ...gcseLearnTextC9,
  ...gcseLearnTextP1, ...gcseLearnTextP6
};
