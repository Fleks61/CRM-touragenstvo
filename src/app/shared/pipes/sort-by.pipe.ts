import { Pipe, PipeTransform } from '@angular/core';

import { sortByKey } from '../utils';

@Pipe({ name: 'sortBy', standalone: false })
export class SortByPipe implements PipeTransform {
  transform<T>(items: T[] | null | undefined, key: string, direction: 'asc' | 'desc' = 'asc'): T[] {
    return sortByKey(items ?? [], key as keyof T, direction);
  }
}
