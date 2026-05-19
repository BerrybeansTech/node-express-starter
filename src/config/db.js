const connectDB = async () => {
  try {
    console.log('📡 Attempting to connect to the database...');
    // Add your DB connection logic here (e.g., mongoose.connect)
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
