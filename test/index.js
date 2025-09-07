import {acquireChart, releaseChart, createMockContext, afterEvent, waitForResize, injectWrapperCSS, specsFromFixtures, triggerMouseEvent, addMatchers, releaseCharts} from 'chartjs-test-utils';



window.devicePixelRatio = 1;

window.acquireChart = acquireChart;
window.afterEvent = afterEvent;
window.releaseChart = releaseChart;
window.waitForResize = waitForResize;
window.createMockContext = createMockContext;

injectWrapperCSS();

jasmine.fixture = {
  specs: specsFromFixtures
};

jasmine.triggerMouseEvent = triggerMouseEvent;



window.moment.tz.setDefault('Etc/UTC');

beforeAll(() => {
  
  window.Chart.defaults.plugins.colors.enabled = false;
});

beforeEach(() => {
  addMatchers();
});

afterEach(() => {
  releaseCharts();
});
