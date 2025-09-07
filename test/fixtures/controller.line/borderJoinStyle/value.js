module.exports = {
  config: {
    type: 'line',
    data: {
      labels: [0, 1, 2],
      datasets: [
        {
          
          data: [6, 18, 6],
          borderColor: '#ff0000',
          borderJoinStyle: 'round',
        },
        {
          
          data: [2, 14, 2],
          borderColor: '#0000ff',
          borderJoinStyle: 'bevel',
        },
        {
          
          data: [-2, 10, -2]
        }
      ]
    },
    options: {
      elements: {
        line: {
          borderColor: '#00ff00',
          borderJoinStyle: 'miter',
          borderWidth: 25,
          fill: false,
          tension: 0
        }
      },
      layout: {
        padding: 32
      },
      scales: {
        x: {display: false},
        y: {display: false}
      }
    }
  },
  options: {
    canvas: {
      height: 256,
      width: 512
    }
  }
};
