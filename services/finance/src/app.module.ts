import { Module } from '@nestjs/common';
import { FinanceModule } from './finance/finance.module';
import { ExpenseModule } from './expense/expense.module';

@Module({
  imports: [FinanceModule, ExpenseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
