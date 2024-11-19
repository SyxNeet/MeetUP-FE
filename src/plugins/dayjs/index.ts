import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import { displayPlugin } from './format';

dayjs.extend(customParseFormat);
dayjs.extend(displayPlugin);

export default dayjs;
