







importScripts('../src/chart.umd.min.js');

onmessage = function(event) {
  try {
    const {type, canvas} = event.data;
    if (type !== 'initialize') {
      throw new Error('invalid message type received by worker: ' + type);
    }

    const chart = new Chart(canvas);
    if (!(chart.platform instanceof Chart.platforms.BasicPlatform)) {
      throw new Error('did not use basic platform for chart in web worker');
    }

    postMessage({type: 'success'});
  } catch (error) {
    postMessage({type: 'error', errorMessage: error.stack});
  }
};
