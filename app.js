import { add } from './mathUtils';
import greet from './greet.js';
import money, { formatMoney } from './money.js';

const result = add(5, 10);
console.log(result);

const hi = sayHello(' สมชาย');
console.log(hi);

const sum = formatMoney(100);
console.log(sum);
