// server/services/logger.js

class Logger {
    info(message, meta = {}) {
      console.log(`ℹ️  INFO: ${message}`, meta);
    }
  
    warn(message, meta = {}) {
      console.warn(`⚠️  WARN: ${message}`, meta);
    }
  
    error(message, meta = {}) {
      console.error(`❌ ERROR: ${message}`, meta);
    }
  
    debug(message, meta = {}) {
      if (process.env.NODE_ENV === "development") {
        console.debug(`🐞 DEBUG: ${message}`, meta);
      }
    }
  }
  
  export default new Logger();
  