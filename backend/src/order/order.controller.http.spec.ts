import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';

describe('OrderController (HTTP)', () => {
  let app: INestApplication;
  const orderService = { createOrder: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: orderService }],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    orderService.createOrder.mockReset();
  });

  it('code 200', async () => {
    orderService.createOrder.mockResolvedValue({ total: 0, items: [] });

    await request(app.getHttpServer())
      .post('/order')
      .send({
        email: 'test@test.com',
        phone: '+79990000000',
        tickets: [{ film: 'film-1', session: 'session-1', row: 1, seat: 1 }],
      })
      .expect(200);
  });

  it('code 400 if invalid email or no tickets', async () => {
    await request(app.getHttpServer())
      .post('/order')
      .send({ email: 'not-an-email', phone: '', tickets: [] })
      .expect(400);

    expect(orderService.createOrder).not.toHaveBeenCalled();
  });
});
