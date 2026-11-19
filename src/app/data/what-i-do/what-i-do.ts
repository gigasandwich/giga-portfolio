import fullStackDev from './full-stack-dev';
import mobile from './mobile';
import oop from './oop';
import optimRefact from './optim-refact';
import { WhatIDoType } from './what-i-do.types';

export type { WhatIDoType } from './what-i-do.types';

const whatIDoData: WhatIDoType[] = [oop, mobile, optimRefact, fullStackDev];

export default whatIDoData;
