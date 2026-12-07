require('./config/db');

const express = require('express');
const app = express();
const PORT = 3000;

const pageRoutes = require('./routes/pageRoutes');
const logger = require('./libs/logger');

app.use(logger);
app.use('/', pageRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
