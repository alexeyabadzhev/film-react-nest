import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { FilmDto, ScheduleDto } from './dto/films.dto';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';

describe('FilmsController', () => {
  let controller: FilmsController;
  let filmsService: {
    findAll: jest.Mock;
    findSchedule: jest.Mock;
  };

  const film: FilmDto = {
    id: 'film-1',
    rating: 8.1,
    director: 'Амелия Хьюз',
    tags: ['Рекомендуемые'],
    title: 'Сон в летний день',
    about: 'Фэнтези-фильм о группе друзей.',
    description: 'Причудливый фэнтези-фильм.',
    image: '/bg6s.jpg',
    cover: '/bg6c.jpg',
  };

  const schedule: ScheduleDto = {
    id: 'session-1',
    daytime: '2024-06-28T10:00:53+03:00',
    hall: 0,
    rows: 5,
    seats: 10,
    price: 350,
    taken: [],
  };

  beforeEach(async () => {
    filmsService = {
      findAll: jest.fn(),
      findSchedule: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [{ provide: FilmsService, useValue: filmsService }],
    }).compile();

    controller = module.get<FilmsController>(FilmsController);
  });

  it('return films', async () => {
    filmsService.findAll.mockResolvedValue({ total: 1, items: [film] });

    await expect(controller.findAll()).resolves.toEqual({
      total: 1,
      items: [film],
    });
    expect(filmsService.findAll).toHaveBeenCalledTimes(1);
  });

  it('return schedule', async () => {
    filmsService.findSchedule.mockResolvedValue({
      total: 1,
      items: [schedule],
    });

    await expect(controller.findSchedule('film-1')).resolves.toEqual({
      total: 1,
      items: [schedule],
    });
    expect(filmsService.findSchedule).toHaveBeenCalledWith('film-1');
  });

  it('NotFoundException if no film', async () => {
    filmsService.findSchedule.mockRejectedValue(
      new NotFoundException('film not found'),
    );

    await expect(controller.findSchedule('unknown')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
