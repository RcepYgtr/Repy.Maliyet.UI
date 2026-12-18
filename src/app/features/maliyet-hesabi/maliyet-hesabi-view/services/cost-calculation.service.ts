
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
import { CostFormService } from './cost-form.service';
import { IncludedTypeService } from './included-type.service';
import { BomModalService } from './bom-modal.service';

import { toProductRow } from '../components/cost-row.mapper';

@Injectable()
export class CostCalculationService implements OnDestroy {

    private readonly api = inject(ProductGroupCostService);

    private readonly requestService = inject(CostRequestService);

    private readonly resultService = inject(CostResultService);

    private readonly bomService = inject(BomModalService);

    private readonly formService = inject(CostFormService);

    private readonly includedService = inject(IncludedTypeService);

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

        this.loading = true;

        this.lastMessage = '';

        this.hasCalculated = false;

        this.resultService.clear();

        this.bomService.closeBom();

        try {

            // ========================================
            // VARSAYILAN SÜSPANSİYON MODELİNİ BEKLE
            // ========================================

            if (this.formService.selectedGroup === 'Kabin') {

                await this.includedService
                    .waitForDefaultIncludedTypes();

            }

            // Bekleme sırasında filtreler değişmiş
            // veya component kapatılmış olabilir.

            if (
                this.destroyed ||
                sequence !== this.requestSequence
            ) return;

            // ========================================
            // REQUEST OLUŞTUR
            // ========================================

            const request =
                this.requestService.buildRequest();

            if (!request) {

                this.lastMessage =
                    this.requestService.errorMessage;

                return;

            }

            // DEBUG

            console.log(
                'Maliyet hesaplama request:',
                request
            );

            // ========================================
            // API HESAPLAMA
            // ========================================

            const response =
                await this.api.calculate(request);

            if (
                this.destroyed ||
                sequence !== this.requestSequence
            ) return;

            // ========================================
            // RESPONSE VALIDATION
            // ========================================

            if (!Array.isArray(response?.items)) {

                this.lastMessage =
                    'API beklenen veri yapısını döndürmedi.';

                return;

            }

            // ========================================
            // MAP ROWS
            // ========================================

            const rows = response.items.map(dto =>

                toProductRow(
                    dto,
                    request.productGroup
                )

            );

            this.resultService.setRows(rows);

            // ========================================
            // RESULT CONTROL
            // ========================================

            if (!this.resultService.rows.length) {

                this.lastMessage =
                    'Bu ürün grubu için sonuç bulunamadı.';

            } else {

                this.lastMessage = '';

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

            console.error(
                'Maliyet API hatası:',
                error
            );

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

        // Önceki hesaplama isteğini geçersiz kıl.

        this.requestSequence++;

        this.loading = true;

        this.hasCalculated = false;

        this.lastMessage = '';

        this.resultService.clear();

        this.bomService.closeBom();

        this.timer = setTimeout(() => {

            this.timer = null;

            void this.calculate();

        }, delay);

    }

    // ========================================
    // CLEAR TIMER
    // ========================================

    private clearTimer(): void {

        if (this.timer !== null) {

            clearTimeout(this.timer);

            this.timer = null;

        }

    }

    // ========================================
    // RESET
    // ========================================

    reset(): void {

        this.clearTimer();

        this.requestSequence++;

        this.loading = false;

        this.hasCalculated = false;

        this.lastMessage = '';

        this.resultService.clear();

        this.bomService.closeBom();

    }

    // ========================================
    // DESTROY
    // ========================================

    ngOnDestroy(): void {

        this.destroyed = true;

        this.clearTimer();

        this.requestSequence++;

    }

}
