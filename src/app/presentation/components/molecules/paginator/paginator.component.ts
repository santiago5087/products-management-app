import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

/**
 * Molecule: Paginator Component
 * 
 * Reusable pagination component using Material Design
 */
@Component({
  selector: 'app-paginator',
  imports: [MatPaginatorModule],
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginatorComponent {
  totalItems = input.required<number>();
  pageSize = input.required<number>();
  currentPage = input.required<number>();
  pageSizeOptions = input<number[]>([5, 10, 25, 50]);
  
  pageChange = output<{ page: number; limit: number }>();

  /**
   * Handle page change event from Material paginator
   */
  onPageChange(event: PageEvent): void {
    this.pageChange.emit({
      page: event.pageIndex + 1, // Material uses 0-based, we use 1-based
      limit: event.pageSize,
    });
  }
}
