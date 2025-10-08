import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { UserDto } from 'src/dto/users.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post()
  add(@Body() body: UserDto) {
    return this.service.Add(body);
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
  update(@Param('id') id: string, @Body() Body:UserDto) {
    return this.service.Update(id, Body);
  }

  @Delete('/:id')
  delete(@Param('id') id: string) {
    return this.service.Delete(id);
  }

  @Post('/search')
  search(@Query('key') key) {
    return this.service.Search(key);
  }
}
