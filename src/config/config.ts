export default () => ({
  port: process.env.PORT,
  database: {
    connectionString: process.env.DATABASE_URL,
  },
  jwt:{
    secret:process.env.JWT_SECRET
  },
  redis:{
    port:process.env.REDIS_PORT,
    host:process.env.REDIS_HOST
  }
});
