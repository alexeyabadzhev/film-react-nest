import { DevLogger } from './dev.logger';
import { JsonLogger } from './json.logger';
import { createLogger } from './logger.module';
import { TskvLogger } from './tskv.logger';

describe('createLogger', () => {
  it('return DevLogger', () => {
    expect(createLogger('dev')).toBeInstanceOf(DevLogger);
    expect(createLogger(undefined)).toBeInstanceOf(DevLogger);
  });

  it('return JsonLogger', () => {
    expect(createLogger('json')).toBeInstanceOf(JsonLogger);
  });

  it('return TskvLogger', () => {
    expect(createLogger('tskv')).toBeInstanceOf(TskvLogger);
  });
});
