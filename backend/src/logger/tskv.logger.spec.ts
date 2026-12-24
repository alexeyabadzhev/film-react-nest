import { TskvLogger } from './tskv.logger';

describe('TskvLogger', () => {
  let logger: TskvLogger;

  beforeEach(() => {
    logger = new TskvLogger();
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-01-01T00:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('formatMessage', () => {
    it('check message', () => {
      expect(logger.formatMessage('log', 'film')).toBe(
        'level=log\tmessage=film\ttime=2026-01-01T00:00:00.000Z\n',
      );
    });

    it('add additional params', () => {
      expect(logger.formatMessage('error', 'error', 'stack', 'service')).toBe(
        'level=error\tmessage=error\tparam0=stack\tparam1=service\ttime=2026-01-01T00:00:00.000Z\n',
      );
    });

    it('check correct format', () => {
      expect(logger.formatMessage('log', 'a\tb\nc\\d')).toBe(
        'level=log\tmessage=a\\tb\\nc\\\\d\ttime=2026-01-01T00:00:00.000Z\n',
      );
    });
  });

  describe('print to console', () => {
    it('log in console.log', () => {
      const spy = jest
        .spyOn(console, 'log')
        .mockImplementation(() => undefined);

      logger.log('message', 'context');

      expect(spy).toHaveBeenCalledWith(
        'level=log\tmessage=message\tparam0=context\ttime=2026-01-01T00:00:00.000Z\n',
      );
    });

    it('error in console.error', () => {
      const spy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      logger.error('error');

      expect(spy).toHaveBeenCalledWith(
        'level=error\tmessage=error\ttime=2026-01-01T00:00:00.000Z\n',
      );
    });
  });
});
