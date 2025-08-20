import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './config/database.config';
import { UserModule } from './modules/user/user.module';
import { GoalTypeModule } from './modules/goal-type/goal-type.module';
import { GoalModule } from './modules/goal/goal.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot(databaseConfig),
    UserModule,
    GoalTypeModule,
    GoalModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
