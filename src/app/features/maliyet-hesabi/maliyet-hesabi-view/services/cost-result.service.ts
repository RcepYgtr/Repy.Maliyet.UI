import { Injectable, inject } from '@angular/core';

import {

    ProductRow,
    ProductTreeNode,
    SortField,
    DynamicColumn

} from '../../../../../libs/core/models/maliyet.model';

import { CostFormService } from './cost-form.service';
import { DoorCostService } from './door-cost.service';

@Injectable()
export class CostResultService {

    private readonly formService = inject(CostFormService);

    private readonly doorService = inject(DoorCostService);

    rows: ProductRow[] = [];

    private allCalculatedRows: ProductRow[] = [];

    selectedRow: ProductRow | null = null;

    sortField: SortField = 'code';

    sortDirection: 1 | -1 = 1;

    // ========================================
    // SET CALCULATED ROWS
    // ========================================

    setRows(rows: ProductRow[]): void {

        this.allCalculatedRows = [...rows];

        if (this.formService.selectedGroup === 'Kapı') {

            this.doorService.expandAll(rows);

        } else {

            this.doorService.collapseAll();

        }

        this.applyKasnakFilter();

    }

    clear(): void {

        this.rows = [];

        this.allCalculatedRows = [];

        this.selectedRow = null;

        this.doorService.collapseAll();

    }

    resetSort(): void {

        this.sortField = 'code';

        this.sortDirection = 1;

    }

    // ========================================
    // SELECTION
    // ========================================

    selectRow(row: ProductRow): void {

        this.selectedRow = row;

    }

    selectProductNode(node: ProductTreeNode): void {

        this.selectedRow = node.child

            ? this.doorService.toComponentRow(
                node.row,
                node.child,
                node.key
            )

            : node.row;

    }

    isSelectedNode(node: ProductTreeNode): boolean {

        return this.selectedRow?.id === node.key;

    }

    // ========================================
    // VISIBLE PRODUCT TREE
    // ========================================

    get visibleProductRows(): ProductTreeNode[] {

        if (this.formService.selectedGroup === 'Kapı') {

            return this.doorService.buildTree(this.rows);

        }

        return this.rows.map(row => ({

            key: row.id,

            row,

            child: null,

            level: 0,

            expandable: false,

            expanded: false

        }));

    }

    // ========================================
    // SORTING
    // ========================================

    changeSort(field: SortField): void {

        this.sortDirection =
            this.sortField === field &&
            this.sortDirection === 1

                ? -1

                : 1;

        this.sortField = field;

        this.sortRows();

    }

    private sortRows(): void {

        const key = this.sortField;

        const direction = this.sortDirection;

        this.rows = [...this.rows].sort((a, b) => {

            const av = key === 'direction'
                ? a.properties['direction']
                : a[key];

            const bv = key === 'direction'
                ? b.properties['direction']
                : b[key];

            if (
                typeof av === 'number' &&
                typeof bv === 'number'
            ) {

                return (av - bv) * direction;

            }

            return String(av ?? '')
                .localeCompare(String(bv ?? ''), 'tr')
                * direction;

        });

    }

    getDynamicValue(
        row: ProductRow,
        field: DynamicColumn['field']
    ): string {

        return row.properties[field] || '-';

    }

    // ========================================
    // KASNAK TYPE
    // ========================================

    private getKasnakType(
        row: ProductRow
    ): 'Kabin' | 'Ağırlık' | null {

        const text = [

            row.modelTip,

            row.name

        ].filter(Boolean)
            .join(' ')
            .toLocaleLowerCase('tr-TR');

        if (
            text.includes('ağırlık kasnağ') ||
            text.includes('ağırlık kasnak') ||
            text.includes('karşı ağırlık')
        ) {

            return 'Ağırlık';

        }

        if (
            text.includes('kabin kasnağ') ||
            text.includes('kabin kasnak')
        ) {

            return 'Kabin';

        }

        return null;

    }

    applyKasnakFilter(): void {

        const selectedId = this.selectedRow?.id;

        if (this.formService.selectedGroup !== 'Kasnak') {

            this.rows = [...this.allCalculatedRows];

        } else {

            const type = this.formService.form
                .get('kasnakType')?.value;

            this.rows = this.allCalculatedRows.filter(

                row => this.getKasnakType(row) === type

            );

        }

        this.sortRows();

        this.selectedRow =

            this.rows.find(row => row.id === selectedId) ??

            this.rows[0] ??

            null;

    }

}