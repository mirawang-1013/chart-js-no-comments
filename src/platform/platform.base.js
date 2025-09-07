



export default class BasePlatform {
  
  acquireContext(canvas, aspectRatio) {} 

  
  releaseContext(context) { 
    return false;
  }

  
  addEventListener(chart, type, listener) {} 

  
  removeEventListener(chart, type, listener) {} 

  
  getDevicePixelRatio() {
    return 1;
  }

  
  getMaximumSize(element, width, height, aspectRatio) {
    width = Math.max(0, width || element.width);
    height = height || element.height;
    return {
      width,
      height: Math.max(0, aspectRatio ? Math.floor(width / aspectRatio) : height)
    };
  }

  
  isAttached(canvas) { 
    return true;
  }

  
  updateConfig(config) { 
    
  }
}
