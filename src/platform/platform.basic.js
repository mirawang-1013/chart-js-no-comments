

import BasePlatform from './platform.base.js';


export default class BasicPlatform extends BasePlatform {
  acquireContext(item) {
    
    
    
    return item && item.getContext && item.getContext('2d') || null;
  }
  updateConfig(config) {
    config.options.animation = false;
  }
}
