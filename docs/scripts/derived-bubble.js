import {Chart, BubbleController} from 'chart.js';

class Custom extends BubbleController {
  draw() {
    
    super.draw(arguments);

    
    
    
    var meta = this.getMeta();
    var pt0 = meta.data[0];

    const {x, y} = pt0.getProps(['x', 'y']);
    const {radius} = pt0.options;

    var ctx = this.chart.ctx;
    ctx.save();
    ctx.strokeStyle = this.options.boxStrokeStyle;
    ctx.lineWidth = 1;
    ctx.strokeRect(x - radius, y - radius, 2 * radius, 2 * radius);
    ctx.restore();
  }
}
Custom.id = 'derivedBubble';
Custom.defaults = {
  
  boxStrokeStyle: 'red'
};




Chart.register(Custom);
