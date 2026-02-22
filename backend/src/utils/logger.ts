/**
 * Simple logger utility
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: unknown;
}

class Logger {
  private isDev: boolean;

  constructor() {
    this.isDev = process.env.NODE_ENV !== 'production';
  }

  private formatTimestamp(): string {
    return new Date().toISOString();
  }

  private log(level: LogLevel, message: string, data?: unknown): void {
    const entry: LogEntry = {
      level,
      message,
      timestamp: this.formatTimestamp(),
      data,
    };

    const colorMap: Record<LogLevel, string> = {
      info: '\x1b[36m',    // Cyan
      warn: '\x1b[33m',    // Yellow
      error: '\x1b[31m',   // Red
      debug: '\x1b[35m',   // Magenta
    };

    const reset = '\x1b[0m';
    const color = colorMap[level];

    const prefix = `${color}[${level.toUpperCase()}]${reset}`;
    const timestamp = `\x1b[90m${entry.timestamp}${reset}`;

    if (level === 'error') {
      console.error(`${prefix} ${timestamp} ${message}`, data || '');
    } else if (level === 'warn') {
      console.warn(`${prefix} ${timestamp} ${message}`, data || '');
    } else if (level === 'debug' && this.isDev) {
      console.log(`${prefix} ${timestamp} ${message}`, data || '');
    } else if (level === 'info') {
      console.log(`${prefix} ${timestamp} ${message}`, data || '');
    }
  }

  info(message: string, data?: unknown): void {
    this.log('info', message, data);
  }

  warn(message: string, data?: unknown): void {
    this.log('warn', message, data);
  }

  error(message: string, data?: unknown): void {
    this.log('error', message, data);
  }

  debug(message: string, data?: unknown): void {
    this.log('debug', message, data);
  }

  /**
   * Log HTTP request
   */
  request(method: string, url: string, statusCode: number, duration: number): void {
    const statusColor = statusCode >= 400 ? '\x1b[31m' : statusCode >= 300 ? '\x1b[33m' : '\x1b[32m';
    const reset = '\x1b[0m';
    
    this.info(`${method} ${url} ${statusColor}${statusCode}${reset} - ${duration}ms`);
  }
}

export const logger = new Logger();
export default logger;
