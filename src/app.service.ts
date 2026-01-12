import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
////////////////////////////////////////




@Injectable()
export class MathService {
  add(a: number, b: number) {
    return a + b;
  }
}
