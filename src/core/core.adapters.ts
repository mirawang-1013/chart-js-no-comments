

import type {AnyObject} from '../types/basic.js';
import type {ChartOptions} from '../types/index.js';

export type TimeUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';

export interface DateAdapter<T extends AnyObject = AnyObject> {
  readonly options: T;
  
  init(this: DateAdapter<T>, chartOptions: ChartOptions): void;
  
  formats(this: DateAdapter<T>): Record<TimeUnit | 'datetime', string>;
  
  parse(this: DateAdapter<T>, value: unknown, format?: string): number | null;
  
  format(this: DateAdapter<T>, timestamp: number, format: string): string;
  
  add(this: DateAdapter<T>, timestamp: number, amount: number, unit: TimeUnit): number;
  
  diff(this: DateAdapter<T>, a: number, b: number, unit: TimeUnit): number;
  
  startOf(this: DateAdapter<T>, timestamp: number, unit: TimeUnit | 'isoWeek', weekday?: number | boolean): number;
  
  endOf(this: DateAdapter<T>, timestamp: number, unit: TimeUnit): number;
}

function abstract<T = void>(): T {
  throw new Error('This method is not implemented: Check that a complete date adapter is provided.');
}


class DateAdapterBase implements DateAdapter {

  
  static override<T extends AnyObject = AnyObject>(
    members: Partial<Omit<DateAdapter<T>, 'options'>>
  ) {
    Object.assign(DateAdapterBase.prototype, members);
  }

  readonly options: AnyObject;

  constructor(options?: AnyObject) {
    this.options = options || {};
  }

  
  init() {}

  formats(): Record<TimeUnit | 'datetime', string> {
    return abstract();
  }

  parse(): number | null {
    return abstract();
  }

  format(): string {
    return abstract();
  }

  add(): number {
    return abstract();
  }

  diff(): number {
    return abstract();
  }

  startOf(): number {
    return abstract();
  }

  endOf(): number {
    return abstract();
  }
}

export default {
  _date: DateAdapterBase as {
    new (options?: AnyObject): DateAdapter;
    override<T extends AnyObject = AnyObject>(
      members: Partial<Omit<DateAdapter<T>, 'options'>>
    ): void;
  }
};
