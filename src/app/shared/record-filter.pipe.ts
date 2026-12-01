import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'recordFilter'
})
export class RecordFilterPipe implements PipeTransform {

  transform(items: any[] | null | undefined, term: string, status: string): any[] {
    if (!items) {
      return [];
    }

    const query = (term || '').trim().toLowerCase();
    const statusQuery = (status || '').trim().toLowerCase();

    return items.filter((item) => {
      if (statusQuery) {
        const statusName = (item?.status?.name ?? '').toString().toLowerCase();
        const statusId = (item?.status?.id ?? '').toString().toLowerCase();
        if (!statusName.includes(statusQuery) && statusId !== statusQuery) {
          return false;
        }
      }

      if (!query) {
        return true;
      }

      return JSON.stringify(item).toLowerCase().includes(query);
    });
  }
}
