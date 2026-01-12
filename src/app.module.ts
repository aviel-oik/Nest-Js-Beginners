import { Module } from '@nestjs/common';
import { AppController, MathController } from './app.controller';
import { AppService, MathService } from './app.service';
import { HelloModule } from './hello/hello.module'; 
import { TimeModule } from './time/time.module'; 

@Module({
  imports: [HelloModule, TimeModule],
  controllers: [AppController, MathController ],
  providers: [AppService, MathService ],
})
export class AppModule {}

