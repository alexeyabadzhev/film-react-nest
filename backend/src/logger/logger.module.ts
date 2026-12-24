import { Module, LoggerService } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DevLogger } from './dev.logger';
import { JsonLogger } from './json.logger';
import { TskvLogger } from './tskv.logger';

export const LOGGER = 'LOGGER';

export function createLogger(logger: string | undefined): LoggerService {
  switch (logger) {
    case 'json':
      return new JsonLogger();
    case 'tskv':
      return new TskvLogger();
    default:
      return new DevLogger();
  }
}

@Module({
  providers: [
    {
      provide: LOGGER,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): LoggerService =>
        createLogger(configService.get<string>('LOGGER')),
    },
  ],
  exports: [LOGGER],
})
export class LoggerModule {}
