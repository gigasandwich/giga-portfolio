import agenticAi from './agentic-ai';
import fullStackDev from './full-stack-dev';
import oop from './oop';
import optimRefact from './optim-refact';
import { WhatIDoType } from './what-i-do.types';

export type { WhatIDoType } from './what-i-do.types';

const whatIDoData: WhatIDoType[] = [oop, agenticAi, optimRefact, fullStackDev];

export default whatIDoData;
