const queryForm = document.getElementById('search');
const parsingPanel = document.getElementById('analysis');
const runHotelQuery = queryForm.onsubmit;

queryForm.onsubmit = async event => {
  parsingPanel.dataset.state = 'loading';
  try {
    await runHotelQuery.call(queryForm, event);
  } finally {
    parsingPanel.dataset.state = 'ready';
  }
};

