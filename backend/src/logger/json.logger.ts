import { Injectable, LoggerService } from '@nestjs/common';
import { safeStringify } from './logger.utils';

@Injectable()
export class JsonLogger implements LoggerService {
  private normalize(data: unknown): unknown {
    if (data instanceof Error) {
      return {
        name: data.name,
        message: data.message,
        stack: data.stack,
      };
    }

    if (data === undefined) {
      return null;
    }

    return data;
  }

  private toStringSafe(value: unknown): string {
    if (typeof value === 'string') {
      return value;
    }

    try {
      return value === undefined ? 'undefined' : String(value);
    } catch {
      return '[Unserializable]';
    }
  }

  formatMessage(
    level: string,
    message: unknown,
    ...optionalParams: unknown[]
  ): string {
    const payload = {
      level,
      message: this.normalize(message),
      optionalParams: optionalParams.map((param) => this.normalize(param)),
    };

    const serialized = safeStringify(payload);

    if (serialized !== undefined) {
      return serialized;
    }

    return JSON.stringify({
      level,
      message: this.toStringSafe(payload.message),
      optionalParams: payload.optionalParams.map((param) =>
        this.toStringSafe(param),
      ),
    });
  }

  log(message: unknown, ...optionalParams: unknown[]): void {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: unknown, ...optionalParams: unknown[]): void {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: unknown, ...optionalParams: unknown[]): void {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: unknown, ...optionalParams: unknown[]): void {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: unknown, ...optionalParams: unknown[]): void {
    console.log(this.formatMessage('verbose', message, ...optionalParams));
  }

  fatal(message: unknown, ...optionalParams: unknown[]): void {
    console.error(this.formatMessage('fatal', message, ...optionalParams));
  }
}
