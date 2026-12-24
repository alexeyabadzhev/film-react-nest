import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('formatMessage', () => {
    it('check JSON with field', () => {
      const raw = logger.formatMessage('log', 'film', 'service');

      expect(JSON.parse(raw)).toEqual({
        level: 'log',
        message: 'film',
        optionalParams: ['service'],
      });
    });

    it('save message as JSON', () => {
      const raw = logger.formatMessage('log', { filmId: 'film-1' });

      expect(JSON.parse(raw)).toEqual({
        level: 'log',
        message: { filmId: 'film-1' },
        optionalParams: [],
      });
    });
  });

  describe('console print', () => {
    it('log in console.log', () => {
      const spy = jest
        .spyOn(console, 'log')
        .mockImplementation(() => undefined);

      logger.log('server start', 'NestApp');

      expect(spy).toHaveBeenCalledTimes(1);
      expect(JSON.parse(spy.mock.calls[0][0] as string)).toEqual({
        level: 'log',
        message: 'server start',
        optionalParams: ['NestApp'],
      });
    });

    it('error in console.error', () => {
      const spy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => undefined);

      logger.error('error', 'stack', 'OrderService');

      expect(JSON.parse(spy.mock.calls[0][0] as string)).toEqual({
        level: 'error',
        message: 'error',
        optionalParams: ['stack', 'OrderService'],
      });
    });

    it('warn in console.warn', () => {
      const spy = jest
        .spyOn(console, 'warn')
        .mockImplementation(() => undefined);

      logger.warn('warning');

      expect(spy).toHaveBeenCalledTimes(1);
    });
  });
});
