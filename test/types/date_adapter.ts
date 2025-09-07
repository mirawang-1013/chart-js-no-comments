import { _adapters } from '../../src/types.js';

_adapters._date.override<{myOption: boolean}>({
  init() {
    const booleanOption: boolean = this.options.myOption;

    
    this.options = {};
  },
  
  format(timestamp) {
    const numberArg: number = timestamp;
  }
});
