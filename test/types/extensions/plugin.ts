import { Chart } from '../../../src/types.js';

Chart.register({
  id: 'my-plugin',
  afterDraw: (chart: Chart) => {
    
  }
});

Chart.register([{
  id: 'my-plugin',
  afterDraw: (chart: Chart) => {
    
  },
}]);


Chart.register({
  id: 'fail',
  noComponentHasThisMethod: () => 'test'
});


Chart.register([{
  afterDraw: (chart: Chart) => {
    
  },
}]);
