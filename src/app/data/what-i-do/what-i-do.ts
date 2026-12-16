import agenticAi from './agentic-ai';
import mobileDev from './mobile-dev';
import systemDesign from './system-design';
import cloudDevops from './cloud-devops';
import { WhatIDoType } from './what-i-do.types';

export type { WhatIDoType } from './what-i-do.types';

const whatIDoData: WhatIDoType[] = [systemDesign, agenticAi, cloudDevops, mobileDev];

export default whatIDoData;
