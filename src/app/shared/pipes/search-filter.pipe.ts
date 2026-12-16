import { Pipe, PipeTransform } from '@angular/core';

/** Поиск по подстроке в указанных полях объектов массива */
@Pipe({ name: 'searchFilter', standalone: false })
export class SearchFilterPipe implements PipeTransform {
  transform<T extends object>(items: T[] | null | undefined, term: string | null | undefined, keys: string[]): T[] {
    const list = items ?? [];
    const query = (term ?? '').trim().toLowerCase();
    if (!query) return list;
    return list.filter((item) =>
      keys.some((key) =>
        String((item as Record<string, unknown>)[key] ?? '')
          .toLowerCase()
          .includes(query),
      ),
    );
  }
}
