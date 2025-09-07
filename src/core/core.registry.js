import DatasetController from './core.datasetController.js';
import Element from './core.element.js';
import Scale from './core.scale.js';
import TypedRegistry from './core.typedRegistry.js';
import {each, callback as call, _capitalize} from '../helpers/helpers.core.js';


export class Registry {
  constructor() {
    this.controllers = new TypedRegistry(DatasetController, 'datasets', true);
    this.elements = new TypedRegistry(Element, 'elements');
    this.plugins = new TypedRegistry(Object, 'plugins');
    this.scales = new TypedRegistry(Scale, 'scales');
    
    
    this._typedRegistries = [this.controllers, this.scales, this.elements];
  }

  
  add(...args) {
    this._each('register', args);
  }

  remove(...args) {
    this._each('unregister', args);
  }

  
  addControllers(...args) {
    this._each('register', args, this.controllers);
  }

  
  addElements(...args) {
    this._each('register', args, this.elements);
  }

  
  addPlugins(...args) {
    this._each('register', args, this.plugins);
  }

  
  addScales(...args) {
    this._each('register', args, this.scales);
  }

  
  getController(id) {
    return this._get(id, this.controllers, 'controller');
  }

  
  getElement(id) {
    return this._get(id, this.elements, 'element');
  }

  
  getPlugin(id) {
    return this._get(id, this.plugins, 'plugin');
  }

  
  getScale(id) {
    return this._get(id, this.scales, 'scale');
  }

  
  removeControllers(...args) {
    this._each('unregister', args, this.controllers);
  }

  
  removeElements(...args) {
    this._each('unregister', args, this.elements);
  }

  
  removePlugins(...args) {
    this._each('unregister', args, this.plugins);
  }

  
  removeScales(...args) {
    this._each('unregister', args, this.scales);
  }

  
  _each(method, args, typedRegistry) {
    [...args].forEach(arg => {
      const reg = typedRegistry || this._getRegistryForType(arg);
      if (typedRegistry || reg.isForType(arg) || (reg === this.plugins && arg.id)) {
        this._exec(method, reg, arg);
      } else {
        
        
        
        
        each(arg, item => {
          
          
          
          
          

          const itemReg = typedRegistry || this._getRegistryForType(item);
          this._exec(method, itemReg, item);
        });
      }
    });
  }

  
  _exec(method, registry, component) {
    const camelMethod = _capitalize(method);
    call(component['before' + camelMethod], [], component); 
    registry[method](component);
    call(component['after' + camelMethod], [], component); 
  }

  
  _getRegistryForType(type) {
    for (let i = 0; i < this._typedRegistries.length; i++) {
      const reg = this._typedRegistries[i];
      if (reg.isForType(type)) {
        return reg;
      }
    }
    
    return this.plugins;
  }

  
  _get(id, typedRegistry, type) {
    const item = typedRegistry.get(id);
    if (item === undefined) {
      throw new Error('"' + id + '" is not a registered ' + type + '.');
    }
    return item;
  }

}


export default  new Registry();
