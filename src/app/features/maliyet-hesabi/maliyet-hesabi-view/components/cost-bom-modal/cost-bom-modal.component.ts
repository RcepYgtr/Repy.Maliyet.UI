import {
  Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, HostListener

} from '@angular/core';
import { ColDef, GetRowIdParams, RowClassRules, RowDoubleClickedEvent } from 'ag-grid-community';
import { BomGridRow, ProductGroupCostItemDto } from '../../../../../../libs/core/models/maliyet.model';

@Component({
  selector: 'app-cost-bom-modal',
  standalone: false,
  templateUrl: './cost-bom-modal.component.html',
  styleUrl: './cost-bom-modal.component.scss',
})
export class CostBomModalComponent {
  // ========================================
  // INPUTS
  // ========================================

  @Input() items: ProductGroupCostItemDto[] = [];

  @Input() title = '';

  @Input() total: number | null = null;

  @Output() closed = new EventEmitter<void>();

  // ========================================
  // GRID STATE
  // ========================================

  rowData: BomGridRow[] = [];

  private expandedKeys = new Set<string>();

  readonly defaultColDef: ColDef<BomGridRow> = {

    resizable: true,

    sortable: false,

    filter: false,

    suppressMovable: true,

    editable: false

  };

  readonly rowSelection = {

    mode: 'singleRow' as const,

    checkboxes: false,

    enableClickSelection: true

  };

  // ========================================
  // FORMATTERS
  // ========================================

  money(value: number | null | undefined): string {

    if (value == null) return '-';

    return Number(value).toLocaleString('tr-TR', {

      style: 'currency',

      currency: 'TRY',

      minimumFractionDigits: 2

    });

  }

  decimal(value: number | null | undefined): string {

    if (value == null) return '-';

    return Number(value).toLocaleString('tr-TR', {

      minimumFractionDigits: 2,

      maximumFractionDigits: 2

    });

  }

  // ========================================
  // COLUMN DEFINITIONS
  // ========================================

//   readonly columnDefs: ColDef<BomGridRow>[] = [

//     {

//       headerName: 'Bileşen',

//       field: 'componentName',

//       width: 400,

//       pinned: 'left',

//       cellRenderer: (params: any) => {

//         const row = params.data as BomGridRow;

//         if (!row) return '';

//         const container = document.createElement('div');

//         container.style.display = 'flex';

//         container.style.alignItems = 'center';

//         container.style.gap = '5px';

//         container.style.paddingLeft =
//           `${row.level * 20}px`;

//         if (row.isGroup) {

//           const icon = document.createElement('span');

//           // icon.textContent =
//           //   row.expanded ? '▼' : '▶';

//           container.appendChild(icon);

//         }

//         const name = document.createElement('span');

//         name.textContent =
//           row.componentName ||
//           row.stockName ||
//           '-';

//         container.appendChild(name);

//         if (row.isGroup) {

//           const badge = document.createElement('span');

//           badge.textContent = 'GROUPED';

//           badge.style.color = '#a90c0c';

//           badge.style.fontSize = '10px';

//           badge.style.fontWeight = '600';

//           container.appendChild(badge);

//         }

//         return container;

//       }

//     },

//     {
//       headerName: 'En',
//       field: 'en',
//       width: 65,
//       valueFormatter: p => p.value || '-'
//     },

//     {
//       headerName: 'Boy',
//       field: 'boy',
//       width: 65,
//       valueFormatter: p => p.value || '-'
//     },

//     {
//       headerName: 'Uzunluk',
//       field: 'length',
//       width: 80,
//       valueFormatter: p => p.value || '-'
//     },

//     {
//       headerName: 'Kalınlık',
//       field: 'thickness',
//       width: 80,
//       valueFormatter: p => p.value ?? '-'
//     },

//     {
//       headerName: 'Adet',
//       field: 'quantity',
//       width: 65,
//       valueFormatter: p => p.value ?? '-'
//     },

//     {
//       headerName: 'Miktar',
//       field: 'amount',
//       width: 85,
//       valueFormatter: p => this.decimal(p.value)
//     },

//     {
//       headerName: 'Birim',
//       field: 'unitCode',
//       width: 65
//     },

//     {
//       headerName: 'Yoğunluk',
//       field: 'density',
//       width: 85,
//       valueFormatter: p => p.value ?? '-'
//     },

//     {
//       headerName: 'Döviz',
//       field: 'foreignCost',
//       width: 100,
//       valueFormatter: p => this.decimal(p.value)
//     },

//     {
//     headerName: 'Para Birimi',
//     field: 'currencyType',
//     width: 100,

//     valueFormatter: p => {

//         const value = String(p.value ?? '')
//             .trim()
//             .toUpperCase();

//         return !value || value === 'TL' || value === 'TRY'
//             ? '-'
//             : value;

//     }
// },

//     {
//       headerName: 'B. Fiyat',
//       field: 'unitCost',
//       width: 110,
//       valueFormatter: p => this.money(p.value)
//     },

//     {

//       headerName: 'Toplam',

//       field: 'total',

//       width: 125,

//       valueFormatter: p => this.money(p.value),

//       cellStyle: params => ({

//         fontWeight: '600',

//         color: Number(params.value) > 1000

//           ? '#e74c3c'

//           : '#25364a'

//       })

//     }

//   ];



  columnDefs : ColDef<BomGridRow>[] =[
    {
      cellRenderer: (params: any) => {
        const componentName = params.data?.componentName ?? '';
        if (params.data?.isGroup) {
          return `${componentName} <span style=" color: #a90c0c;font-size: 10px;font-weight: 600;"> GROUPED</span>`;
        }
        return componentName;
      }, width: 400, headerName: "Bileşen", field: "componentName"
    },
    { width: 60, headerName: "En", field: "en", valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    { width: 60, headerName: "Boy", field: "boy", valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    { width: 60, field: 'length', headerName: 'Uzunluk', editable: false, valueParser: (p: any) => Number(p.newValue) || 0, valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    { width: 80, field: 'thickness', headerName: 'Kalınlık', editable: false },
    { width: 60, field: 'quantity', headerName: 'Adet', editable: false, valueParser: (p: any) => Number(p.newValue) || 0, valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    {
      width: 60, field: 'amount', headerName: 'Miktar', editable: false, valueFormatter: (p: any) => {
        if (!p.value || p.value == 0) return '-';
        return Number(p.value).toLocaleString('tr-TR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      }
    },
    { width: 50, headerName: "Birim", field: "unitCode" },
    { width: 60, headerName: "Yoğunluk", field: "density", valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    { width: 60, headerName: "Döviz", field: "foreignCost", valueFormatter: (p: any) => !p.value || p.value == 0 ? '-' : p.value },
    { width: 60, headerName: "Para Birimi", field: "currencyType", valueFormatter: (p: any) => !p.value || p.value == 'TL' ? '-' : p.value },
    { width: 60, headerName: "B.Fiyat", field: "unitCost", valueFormatter: (p: any) => `${p.value?.toLocaleString()} ₺` },
    {
      headerName: "Toplam",
      field: "total",
      valueFormatter: (p: any) => `${p.value?.toLocaleString()} ₺`,
      cellStyle: (params: any) => {
        if (params.value > 1000) {
          return { color: '#e74c3c', fontWeight: 'bold' };
        }
        return { color: '#2c3e50' };
      }
    }
  ];











  // ========================================
  // ROW ID
  // ========================================

  readonly getRowId = (
    params: GetRowIdParams<BomGridRow>
  ): string => {

    return params.data.key;

  };

  // ========================================
  // ROW CLASS RULES
  // ========================================

  readonly rowClassRules: RowClassRules<BomGridRow> = {

    'group-open': params =>

      !!params.data?.isGroup &&

      !!params.data?.expanded,

    'group-row': params =>

      !!params.data?.isGroup &&

      !params.data?.expanded,

    'child-row': params =>

      !!params.data?.isChild

  };

  // ========================================
  // INPUT CHANGED
  // ========================================

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['items']) {

      this.expandedKeys.clear();

      this.refreshGrid();

    }

  }

  // ========================================
  // RECURSIVE TREE
  // ========================================

  private refreshGrid(): void {

    const result: BomGridRow[] = [];

    const visit = (

      items: ProductGroupCostItemDto[],

      parent: string,

      level: number

    ): void => {

      items.forEach((item, index) => {

        const key = `${parent}/${index}`;

        const isGroup = !!item.items?.length;

        const expanded = this.expandedKeys.has(key);

        result.push({

          ...item,

          key,

          level,

          isGroup,

          isChild: level > 0,

          expanded

        });

        if (isGroup && expanded) {

          visit(

            item.items!,

            key,

            level + 1

          );

        }

      });

    };

    visit(this.items ?? [], 'root', 0);

    this.rowData = result;

  }

  // ========================================
  // DOUBLE CLICK
  // ========================================

  onRowDoubleClick(
    event: RowDoubleClickedEvent<BomGridRow>
  ): void {

    const row = event.data;

    if (!row?.isGroup) return;

    if (this.expandedKeys.has(row.key)) {

      this.expandedKeys.delete(row.key);

    } else {

      this.expandedKeys.add(row.key);

    }

    this.refreshGrid();

  }

  // ========================================
  // EXPAND ALL
  // ========================================

  expandAllBom(): void {

    const visit = (

      items: ProductGroupCostItemDto[],

      parent: string

    ): void => {

      items.forEach((item, index) => {

        const key = `${parent}/${index}`;

        if (item.items?.length) {

          this.expandedKeys.add(key);

          visit(item.items, key);

        }

      });

    };

    visit(this.items ?? [], 'root');

    this.refreshGrid();

  }

  // ========================================
  // COLLAPSE ALL
  // ========================================

  collapseAllBom(): void {

    this.expandedKeys.clear();

    this.refreshGrid();

  }

  closeModal(): void {

    this.closed.emit();

  }

  @HostListener('document:keydown.escape')
  onEscape(): void {

    this.closeModal();

  }
}
