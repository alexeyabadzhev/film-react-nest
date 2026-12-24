import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';

describe('OrderController', () => {
  let controller: OrderController;
  let orderService: { createOrder: jest.Mock };

  const order: CreateOrderDto = {
    email: 'test@test.com',
    phone: '+79990000000',
    tickets: [{ film: 'film-1', session: 'session-1', row: 1, seat: 1 }],
  };

  const response: OrderResponseDto = {
    total: 1,
    items: [
      {
        id: 'ticket-1',
        film: 'film-1',
        session: 'session-1',
        daytime: '2024-06-28T10:00:53+03:00',
        row: 1,
        seat: 1,
        price: 350,
      },
    ],
  };

  beforeEach(async () => {
    orderService = {
      createOrder: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: orderService }],
    }).compile();

    controller = module.get<OrderController>(OrderController);
  });

  it('send order and receive', async () => {
    orderService.createOrder.mockResolvedValue(response);

    await expect(controller.create(order)).resolves.toEqual(response);
    expect(orderService.createOrder).toHaveBeenCalledWith(order);
  });

  it('error when seats ordered or not exist', async () => {
    orderService.createOrder.mockRejectedValue(
      new BadRequestException('seat not exist'),
    );

    await expect(controller.create(order)).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
