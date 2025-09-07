import DoughnutController from './controller.doughnut.js';


export default class PieController extends DoughnutController {

  static id = 'pie';

  
  static defaults = {
    
    cutout: 0,

    
    rotation: 0,

    
    circumference: 360,

    
    radius: '100%'
  };
}
