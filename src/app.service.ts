import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '1 Hello World! Bui Truong Vu hi hi';
  }
}
