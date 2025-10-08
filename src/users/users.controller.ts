import {Controller, Delete, Get, Param, Post, Put, Query} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post()
  add() {
    return this.service.Add();
  }

  @Get()
  findAll() {
    return this.service.FindAll();
  }

  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.service.FindOne(id);
  }

  @Put('/:id')
  update(@Param('id') id: string) {
    return this.service.Update(id);
  }

  @Delete('/:id')
  delete(@Param('id') id: string) {
    return this.service.Delete(id);
  }

  @Post('/search')
  search(@Query('key') key) {
    return this.service.Search();
  }
}
