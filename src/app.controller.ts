import { Controller, Get } from '@nestjs/common';
import { AppService, MathService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
////////////////////////////////////




// /math/add
@Controller('math')
export class MathController {
  constructor(private mathService: MathService) {}

  @Get('add')
  add() {
    return this.mathService.add(2, 3);
  }
}

// @Controller('hello')
// export class HelloController {

//   @Get()
//   sayHello() {
//     return 'Hello Nest!';
//   }
// }

// @Get(':id')
// getUser(@Param('id') id: string) {
//   return `User ${id}`;
// }

