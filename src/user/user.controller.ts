import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
  @Get()
  getUser() {
    // eslint-disable-next-line prettier/prettier
    return "user data fetched successfully!!!!!!!!!!";
  }
}
