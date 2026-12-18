
import { Injectable, inject } from '@angular/core';

import {
    CalculateProductGroupCostRequest,
    DoorRuleParameters
} from '../../../../../libs/core/models/maliyet.model';

import { CostFormService } from './cost-form.service';
import { DoorCostService } from './door-cost.service';
import { IncludedTypeService } from './included-type.service';

@Injectable()
export class CostRequestService {

    private readonly formService = inject(CostFormService);

    private readonly doorService = inject(DoorCostService);

    private readonly includedService = inject(IncludedTypeService);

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

            return this.buildDoorRequest();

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
    // DOOR REQUEST
    // ========================================

    private buildDoorRequest():
        CalculateProductGroupCostRequest | null {

        const raw = this.formService.getRawValue();

        const machineCostPerHour =
            this.optionalNumber(raw.machineCostPerHour);

        if (
            machineCostPerHour == null ||
            machineCostPerHour < 0
        ) {

            this.errorMessage =
                'Geçerli saatlik makine maliyeti giriniz.';

            return null;

        }

        const parameters: DoorRuleParameters = {

            panelSayisi:
                this.optionalText(raw.panelSayisi),

            yon:
                this.optionalText(raw.yon),

            kaplama:
                this.optionalText(raw.kaplama),

            kapiTipi:
                this.optionalText(raw.kapiTipi),

            fotoselVarmi:
                this.optionalText(raw.fotoselVarmi),

            machineCostPerHour

        };

        const request = this.doorService.buildRequest(
            String(raw.doorDimension ?? ''),
            parameters
        );

        if (!request) {

            this.errorMessage =
                'Geçerli kapı ölçüsü seçiniz.';

            return null;

        }

        return request;

    }

    // ========================================
    // BUTTON REQUEST
    // ========================================

    private buildButtonRequest(
        value: unknown
    ): CalculateProductGroupCostRequest | null {

        const floorCount = this.optionalNumber(value);

        if (
            floorCount == null ||
            !Number.isInteger(floorCount) ||
            floorCount <= 0
        ) {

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

        const dimension =
            this.formService.selectedDimension;

        const capacity =
            this.optionalNumber(raw.capacity);

        const rail =
            this.optionalNumber(raw.rail);

        const isKabin = group === 'Kabin';

        // ========================================
        // KAPASİTE KONTROLÜ
        // ========================================

        if (
            this.formService.showCapacity &&
            (capacity == null || capacity <= 0)
        ) {

            this.errorMessage =
                'Geçerli kapasite seçiniz.';

            return null;

        }

        // ========================================
        // KABİN ÖLÇÜ KONTROLÜ
        // ========================================

        if (isKabin && !dimension) {

            this.errorMessage =
                'Geçerli kabin ölçüsü seçiniz.';

            return null;

        }

        // ========================================
        // RAY ARASI KONTROLÜ
        // ========================================

        if (
            this.formService.showRail &&
            (rail == null || rail <= 0)
        ) {

            this.errorMessage =
                'Geçerli ray arası giriniz.';

            return null;

        }

        // ========================================
        // DAHİL EDİLECEK MALİYETLER
        // ========================================

        const includeSuspansiyon =
            isKabin &&
            this.includedService.includeSuspansiyon;

        const includeFren =
            isKabin &&
            this.includedService.includeFren;

        const suspansiyonTypeId =
            includeSuspansiyon

                ? this.optionalNumber(
                    this.includedService
                        .selectedSuspansiyonTypeId
                )

                : null;

        const frenTypeId =
            includeFren

                ? this.optionalNumber(
                    this.includedService
                        .selectedFrenTypeId
                )

                : null;

        // ========================================
        // SÜSPANSİYON MODEL KONTROLÜ
        // ========================================

        if (
            includeSuspansiyon &&
            !this.isValidId(suspansiyonTypeId)
        ) {

            this.errorMessage =
                this.includedService.loadingIncludedTypes

                    ? 'Süspansiyon modeli yükleniyor.'

                    : 'Geçerli süspansiyon modeli seçiniz.';

            return null;

        }

        // ========================================
        // FREN MODEL KONTROLÜ
        // ========================================

        if (
            includeFren &&
            !this.isValidId(frenTypeId)
        ) {

            this.errorMessage =
                this.includedService.loadingIncludedTypes

                    ? 'Fren modeli yükleniyor.'

                    : 'Geçerli fren modeli seçiniz.';

            return null;

        }

        // ========================================
        // REQUEST OLUŞTUR
        // ========================================

        const request: CalculateProductGroupCostRequest = {

            productGroup: group,

            capacity,

            rayArasi: rail,

            width:
                isKabin
                    ? dimension?.width ?? null
                    : null,

            depth:
                isKabin
                    ? dimension?.depth ?? null
                    : null,

            height:
                isKabin
                    ? dimension?.height ?? null
                    : null,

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
                    .trim()
                    .toLocaleLowerCase('tr-TR') === 'altta'

                    ? null

                    : this.optionalText(raw.kasnakKonumu),

            makineDairesiVarMi:
                this.optionalText(raw.makineDairesiVarMi),

            kasnakCap:
                this.optionalNumber(raw.kasnakCap),

            kasnakSayisi:
                this.optionalText(raw.kasnakSayisi),

            // ========================================
            // SÜSPANSİYON
            // ========================================

            includeSuspansiyon,

            suspansiyonTypeId,

            // ========================================
            // FREN
            // ========================================

            includeFren,

            frenTypeId

        };

        return request;

    }

    // ========================================
    // ID VALIDATION
    // ========================================

    private isValidId(
        value: number | null
    ): boolean {

        return value !== null &&
            Number.isInteger(value) &&
            value > 0;

    }

    // ========================================
    // NUMBER HELPER
    // ========================================

    private optionalNumber(
        value: unknown
    ): number | null {

        if (
            value === undefined ||
            value === null ||
            (
                typeof value === 'string' &&
                value.trim() === ''
            )
        ) {

            return null;

        }

        if (
            typeof value !== 'number' &&
            typeof value !== 'string'
        ) {

            return null;

        }

        const number = Number(value);

        return Number.isFinite(number)

            ? number

            : null;

    }

    // ========================================
    // TEXT HELPER
    // ========================================

    private optionalText(
        value: unknown
    ): string | null {

        const text = String(value ?? '').trim();

        return text || null;

    }

}
