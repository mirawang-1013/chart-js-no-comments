import { Chart, ChartMeta, Element } from '../../../src/types.js';

const chart = new Chart('id', {
  type: 'doughnut',
  data: {
    labels: [],
    datasets: [{
      data: [],
    }]
  },
});



const meta = <ChartMeta<'doughnut', Element, Element>>chart.getDatasetMeta(0);
const total = meta.total;
