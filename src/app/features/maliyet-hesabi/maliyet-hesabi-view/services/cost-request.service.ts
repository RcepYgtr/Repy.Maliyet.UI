import { Injectable, inject } from '@angular/core';

import {
    CalculateProductGroupCostRequest
} from '../../../../../libs/core/models/maliyet.model';

import { CostFormService } from './cost-form.service';
import { DoorCostService } from './door-cost.service';
import { IncludedTypeService } from './included-type.service';

@Injectable()
export class CostRequestService {

    private readonly formService = inject(CostFormService);

    private readonly doorService = inject(DoorCostService);

    private readonly includedService =
        inject(IncludedTypeService);

    errorMessage = '';

    // ========================================
    // BUILD REQUEST
    // ========================================

    buildRequest(): CalculateProductGroupCostRequest | null {

        this.errorMessage = '';

        const raw = this.formService.getRawValue();

        const group = this.formService.selectedGroup;

        // KAPI

        if (group === 'Kapı') {

            const request = this.doorService.buildRequest(
                raw.doorDimension
            );

            if (!request) {

                this.errorMessage =
                    'Geçerli kapı ölçüsü seçiniz.';

            }

            return request;

        }

        // BUTON

        if (group === 'Buton') {

            return this.buildButtonRequest(
                raw.floorCount
            );

        }

        // DİĞER ÜRÜNLER

        return this.buildCommonRequest();

    }

    // ========================================
    // BUTTON REQUEST
    // ========================================

    private buildButtonRequest(
        value: unknown
    ): CalculateProductGroupCostRequest | null {

        const floorCount = this.optionalNumber(value);

        if (floorCount == null || floorCount <= 0) {

            this.errorMessage =
                'Geçerli kat sayısı seçiniz.';

            return null;

        }

        return {

            productGroup: 'Buton',

            floorCount

        };

    }

    // ========================================
    // COMMON REQUEST
    // ========================================

    private buildCommonRequest():
        CalculateProductGroupCostRequest | null {

        const raw = this.formService.getRawValue();

        const group = this.formService.selectedGroup;

        const dimension = this.formService.selectedDimension;

        const capacity = this.optionalNumber(raw.capacity);

        const rail = this.optionalNumber(raw.rail);

        if (
            this.formService.showCapacity &&
            (capacity == null || capacity <= 0)
        ) {

            this.errorMessage =
                'Geçerli kapasite seçiniz.';

            return null;

        }

        if (group === 'Kabin' && !dimension) {

            this.errorMessage =
                'Geçerli kabin ölçüsü seçiniz.';

            return null;

        }

        if (
            this.formService.showRail &&
            (rail == null || rail <= 0)
        ) {

            this.errorMessage =
                'Geçerli ray arası giriniz.';

            return null;

        }

        const isKabin = group === 'Kabin';

        return {

            productGroup: group,

            capacity,

            rayArasi: rail,

            width:
                isKabin ? dimension?.width ?? null : null,

            depth:
                isKabin ? dimension?.depth ?? null : null,

            height:
                isKabin ? dimension?.height ?? null : null,

            doorWidth:
                this.optionalNumber(raw.doorWidth) ?? 900,

            doorHeight:
                this.optionalNumber(raw.doorHeight) ?? 2100,

            kuyuDerinligi:
                this.optionalNumber(raw.kuyuDerinligi),

            kuyuGenisligi:
                this.optionalNumber(raw.kuyuGenisligi),

            kasnakKonumu:
                String(raw.kasnakKonumu ?? '')
                    .toLocaleLowerCase('tr-TR') === 'altta'
                    ? null
                    : this.optionalText(raw.kasnakKonumu),

            makineDairesiVarMi:
                this.optionalText(raw.makineDairesiVarMi),

            kasnakCap:
                this.optionalNumber(raw.kasnakCap),

            kasnakSayisi:
                this.optionalText(raw.kasnakSayisi),

            includeSuspansiyon:
                isKabin && this.includedService.includeSuspansiyon,

            includeFren:
                isKabin && this.includedService.includeFren,

            suspansiyonTypeId:

                isKabin && this.includedService.includeSuspansiyon

                    ? this.includedService.selectedSuspansiyonTypeId

                    : null,

            frenTypeId:

                isKabin && this.includedService.includeFren

                    ? this.includedService.selectedFrenTypeId

                    : null

        };

    }

    // ========================================
    // VALUE HELPERS
    // ========================================

    private optionalNumber(value: unknown): number | null {

        if (
            value === undefined ||
            value === null ||
            value === ''
        ) {

            return null;

        }

        const number = Number(value);

        return Number.isFinite(number)
            ? number
            : null;

    }

    private optionalText(value: unknown): string | null {

        const text = String(value ?? '').trim();

        return text || null;

    }

}