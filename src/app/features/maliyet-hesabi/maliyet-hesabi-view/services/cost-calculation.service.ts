import {

    Injectable,
    inject,
    OnDestroy

} from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';

import { ProductGroupCostService } from
    '../../../../../libs/core/api/product-group-cost.service';

import { CostRequestService } from './cost-request.service';

import { CostResultService } from './cost-result.service';

import { BomModalService } from './bom-modal.service';

import { toProductRow } from '../components/cost-row.mapper';

@Injectable()
export class CostCalculationService implements OnDestroy {

    private readonly api = inject(ProductGroupCostService);

    private readonly requestService = inject(CostRequestService);

    private readonly resultService = inject(CostResultService);

    private readonly bomService = inject(BomModalService);

    loading = false;

    lastMessage = '';

    hasCalculated = false;

    private destroyed = false;

    private requestSequence = 0;

    private timer: ReturnType<typeof setTimeout> | null = null;

    // ========================================
    // CALCULATE
    // ========================================

    async calculate(): Promise<void> {

        if (this.destroyed) return;

        this.clearTimer();

        const sequence = ++this.requestSequence;

        const request = this.requestService.buildRequest();

        this.resultService.clear();

        this.bomService.closeBom();

        if (!request) {

            this.lastMessage =
                this.requestService.errorMessage;

            this.loading = false;

            this.hasCalculated = true;

            return;

        }

        this.loading = true;

        this.lastMessage = '';

        this.hasCalculated = false;

        try {

            const response = await this.api.calculate(request);

            if (
                this.destroyed ||
                sequence !== this.requestSequence
            ) return;

            if (!Array.isArray(response?.items)) {

                this.lastMessage =
                    'API beklenen veri yapısını döndürmedi.';

                return;

            }

            const rows = response.items.map(dto =>

                toProductRow(dto, request.productGroup)

            );

            this.resultService.setRows(rows);

            if (!this.resultService.rows.length) {

                this.lastMessage =
                    'Bu ürün grubu için sonuç bulunamadı.';

            }

        } catch (error: unknown) {

            if (
                this.destroyed ||
                sequence !== this.requestSequence
            ) return;

            const httpError = error as HttpErrorResponse;

            this.lastMessage =

                httpError.error?.message ??

                httpError.error?.title ??

                'Maliyet hesaplaması başarısız.';

            console.error('Maliyet API hatası:', error);

        } finally {

            if (
                !this.destroyed &&
                sequence === this.requestSequence
            ) {

                this.loading = false;

                this.hasCalculated = true;

            }

        }

    }

    // ========================================
    // DEBOUNCED CALCULATE
    // ========================================

    scheduleCalculate(delay = 300): void {

        if (this.destroyed) return;

        this.clearTimer();

        this.requestSequence++;

        this.loading = true;

        this.resultService.clear();

        this.bomService.closeBom();

        this.timer = setTimeout(() => {

            this.timer = null;

            void this.calculate();

        }, delay);

    }

    private clearTimer(): void {

        if (this.timer !== null) {

            clearTimeout(this.timer);

            this.timer = null;

        }

    }

    reset(): void {

        this.clearTimer();

        this.requestSequence++;

        this.loading = false;

        this.hasCalculated = false;

        this.lastMessage = '';

        this.resultService.clear();

        this.bomService.closeBom();

    }

    ngOnDestroy(): void {

        this.destroyed = true;

        this.clearTimer();

        this.requestSequence++;

    }

}