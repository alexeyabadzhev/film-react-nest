import { LoggerService, Injectable } from '@nestjs/common';
import { safeStringify } from './logger.utils';

@Injectable()
export class TskvLogger implements LoggerService {
  private trimming(data: string): string {
    return data
      .replace(/\\/g, '\\\\')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  }

  private myString(data: unknown): string {
    if (typeof data === 'string') {
      return data;
    }

    if (data instanceof Error) {
      return data.stack ?? data.message;
    }

    if (data === undefined) {
      return '';
    }

    if (typeof data === 'bigint') {
      return data.toString();
    }

    const serialized = safeStringify(data);

    if (serialized !== undefined) {
      return serialized;
    }

    try {
      return String(data);
    } catch {
      return '[Unserializable]';
    }
  }

  formatMessage(
    level: string,
    message: unknown,
    ...optionalParams: unknown[]
  ): string {
    const fields: Array<[string, string]> = [
      ['level', level],
      ['message', this.myString(message)],
    ];

    optionalParams.forEach((param, index) => {
      fields.push([`param${index}`, this.myString(param)]);
    });

    fields.push(['time', new Date().toISOString()]);

    return (
      fields
        .map(([key, value]) => `${key}=${this.trimming(value)}`)
        .join('\t') + '\n'
    );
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
