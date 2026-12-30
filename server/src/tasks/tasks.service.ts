import { BadRequestException, Injectable } from '@nestjs/common';
import type { Task } from './task';
import { normalizeTitle } from './normalizeTitle';

@Injectable()
export class TasksService {
  private readonly tasks: Task[] = [];
  private nextId = 1;

  findAll(): Task[] {
    return this.tasks;
  }

  create(value: unknown): Task {
    const title = normalizeTitle(value);
    if (title === null) {
      throw new BadRequestException('Название задачи не должно быть пустым');
    }

    const task = { id: this.nextId++, title };
    this.tasks.push(task);
    return task;
  }
}
