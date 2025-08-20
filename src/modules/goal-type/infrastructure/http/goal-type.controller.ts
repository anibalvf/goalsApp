import { Controller, Post, Body, HttpStatus, HttpCode, Get, Req } from '@nestjs/common';
import { CreateGoalTypeDto } from './dtos/create-goal-type.dto';
import { CreateGoalTypeUseCase } from '../../application/use-cases/create-goal-type.use-case';

@Controller('goal-types')
export class GoalTypeController {
  constructor(
    private readonly createGoalTypeUseCase: CreateGoalTypeUseCase
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createGoalTypeDto: CreateGoalTypeDto, @Req() req: any) {
    // For now, using a hardcoded userId - in real app, get from JWT token
    const userId = '123e4567-e89b-12d3-a456-426614174000';
    
    return await this.createGoalTypeUseCase.execute({
      ...createGoalTypeDto,
      userId
    });
  }

  @Get('test')
  @HttpCode(HttpStatus.OK)
  test() {
    return { message: 'Goal Type module is working!' };
  }
} 