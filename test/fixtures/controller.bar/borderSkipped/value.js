module.exports = {
  config: {
    type: 'bar',
    data: {
      labels: [0, 1, 2, 3],
      datasets: [
        {
          
          data: [0, 5, -10, null],
          borderSkipped: 'top'
        },
        {
          
          data: [0, 5, -10, null],
          borderSkipped: 'right'
        },
        {
          
          data: [0, 5, -10, null],
          borderSkipped: 'bottom'
        },
        {
          
          data: [0, 5, -10, null],
        },
        {
          
          data: [0, 5, -10, null],
          borderSkipped: false
        }
      ]
    },
    options: {
      elements: {
        bar: {
          backgroundColor: 'transparent',
          borderColor: '#888',
          borderSkipped: 'left',
          borderWidth: 8
        }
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
