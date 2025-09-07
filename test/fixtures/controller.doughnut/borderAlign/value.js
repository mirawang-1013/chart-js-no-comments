module.exports = {
  config: {
    type: 'doughnut',
    data: {
      labels: [0, 1, 2, 3, 4, 5],
      datasets: [
        {
          
          data: [0, 2, 4, null, 6, 8],
          borderAlign: 'inner',
          borderColor: '#00ff00',
        },
        {
          
          data: [0, 2, 4, null, 6, 8],
        }
      ]
    },
    options: {
      elements: {
        arc: {
          backgroundColor: 'transparent',
          borderAlign: 'center',
          borderColor: '#0000ff',
          borderWidth: 4,
        }
      },
    }
  },
  options: {
    canvas: {
      height: 256,
      width: 512
    }
  }
};
