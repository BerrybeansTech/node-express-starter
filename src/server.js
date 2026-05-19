const app = require('./app');
const config = require('./config/env');
const { connectDB } = require('./config/db');

// Connect to Database (Optional: Uncomment when DB is configured)
// connectDB();

app.listen(config.PORT, () => {
  console.log(`🚀 Server running in ${config.NODE_ENV} mode on port ${config.PORT}`);
});
