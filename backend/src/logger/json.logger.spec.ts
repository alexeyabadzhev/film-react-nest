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

    it('serializes Error instances', () => {
      const error = new Error('boom');
      const raw = logger.formatMessage('error', error);

      expect(JSON.parse(raw)).toEqual({
        level: 'error',
        message: {
          name: 'Error',
          message: 'boom',
          stack: expect.any(String),
        },
        optionalParams: [],
      });
    });

    it('serializes undefined as null', () => {
      const raw = logger.formatMessage('log', undefined, undefined);

      expect(JSON.parse(raw)).toEqual({
        level: 'log',
        message: null,
        optionalParams: [null],
      });
    });

    it('serializes BigInt without throwing', () => {
      const raw = logger.formatMessage('log', 'count', BigInt(10));

      expect(JSON.parse(raw)).toEqual({
        level: 'log',
        message: 'count',
        optionalParams: ['10'],
      });
    });

    it('serializes circular references without throwing', () => {
      const value: Record<string, unknown> = { name: 'loop' };
      value.self = value;

      const raw = logger.formatMessage('log', value);

      expect(JSON.parse(raw)).toEqual({
        level: 'log',
        message: { name: 'loop', self: '[Circular]' },
        optionalParams: [],
      });
    });
  });

  describe('console print', () => {
    it.each([
      ['log', 'log', 'log'],
      ['error', 'error', 'error'],
      ['warn', 'warn', 'warn'],
      ['debug', 'debug', 'debug'],
      ['verbose', 'log', 'verbose'],
      ['fatal', 'error', 'fatal'],
    ] as const)(
      '%s prints JSON to console.%s with level "%s"',
      (method, consoleMethod, level) => {
        const spy = jest
          .spyOn(console, consoleMethod)
          .mockImplementation(() => undefined);

        logger[method]('message', 'context');

        expect(spy).toHaveBeenCalledTimes(1);
        expect(JSON.parse(spy.mock.calls[0][0] as string)).toEqual({
          level,
          message: 'message',
          optionalParams: ['context'],
        });
      },
    );
  });
});
