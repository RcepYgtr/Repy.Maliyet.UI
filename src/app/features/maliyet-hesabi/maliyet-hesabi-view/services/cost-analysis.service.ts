import { Injectable, inject } from '@angular/core';

import {
    ProductRow,
    CostPart
} from '../../../../../libs/core/models/maliyet.model';

import { CostResultService } from './cost-result.service';

@Injectable()
export class CostAnalysisService {

    private readonly resultService =
        inject(CostResultService);

    private readonly currency = new Intl.NumberFormat(

        'tr-TR',

        {
            style: 'currency',
            currency: 'TRY',
            maximumFractionDigits: 2
        }

    );

    // ========================================
    // MONEY FORMATTER
    // ========================================

    money(
        value: number | null | undefined
    ): string {

        return value == null

            ? 'Hesaplanmadı'

            : this.currency.format(value);

    }

    // ========================================
    // PROFIT
    // ========================================

    getRowProfit(row: ProductRow): number | null {

        if (
            row.price == null ||
            row.total == null
        ) {

            return null;

        }

        return row.price - row.total;

    }

    get saleProfit(): number | null {

        const row = this.resultService.selectedRow;

        return row ? this.getRowProfit(row) : null;

    }

    // ========================================
    // PERCENTAGE
    // ========================================

    fraction(

        value: number | null | undefined,

        total: number | null | undefined

    ): number {

        if (
            value == null ||
            total == null ||
            total <= 0
        ) {

            return 0;

        }

        return value * 100 / total;

    }

    pct(

        value: number | null | undefined,

        total: number | null | undefined

    ): string {

        if (
            value == null ||
            total == null ||
            total <= 0
        ) {

            return '—';

        }

        return this.fraction(value, total)
            .toLocaleString('tr-TR', {

                minimumFractionDigits: 1,

                maximumFractionDigits: 1

            });

    }

    // ========================================
    // COST PARTS
    // ========================================

    get selectedParts(): CostPart[] {

        return this.resultService.selectedRow?.parts ?? [];

    }

    get highestPart(): CostPart | null {

        const parts = this.selectedParts;

        if (!parts.length) return null;

        return parts.reduce(

            (max, current) =>
                current.value > max.value ? current : max

        );

    }

    // ========================================
    // DONUT GRAPHIC
    // ========================================

    get donutStyle(): string {

        const row = this.resultService.selectedRow;

        if (
            !row ||
            row.total == null ||
            row.total <= 0 ||
            row.overhead == null
        ) {

            return 'conic-gradient(#e9eef6 0 100%)';

        }

        const material = this.fraction(
            row.material,
            row.total
        );

        const labor = this.fraction(
            row.labor,
            row.total
        );

        const overhead = this.fraction(
            row.overhead,
            row.total
        );

        const materialEnd = material;

        const laborEnd = material + labor;

        const overheadEnd = Math.min(
            100,
            material + labor + overhead
        );

        return `conic-gradient(

            #147aff 0 ${materialEnd}%,

            #ff8735 ${materialEnd}% ${laborEnd}%,

            #8953f4 ${laborEnd}% ${overheadEnd}%,

            #e9eef6 ${overheadEnd}% 100%

        )`;

    }

}