const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const taskRoutes = require('./routes/tasks');
const graphRoutes = require('./routes/graph');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Task Dashboard API is running. Access the UI at http://localhost:3000');
});

app.use('/api/tasks', taskRoutes);
app.use('/api/graph-data', graphRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
