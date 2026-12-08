import {
    Injectable,
    inject,
    OnDestroy
} from '@angular/core';

import { firstValueFrom } from 'rxjs';

import { SuspansiyonTypeService } from
    '../../../../../libs/core/api/suspansiyon/suspansiyon-type.service';

import { ApiClientService } from
    '../../../../../libs/core/api/_api-client.service';

import {
    IncludedType,
    IncludedTypeOption
} from '../../../../../libs/core/models/maliyet.model';

@Injectable()
export class IncludedTypeService implements OnDestroy {

    private readonly suspansiyonService =
        inject(SuspansiyonTypeService);

    private readonly apiClient =
        inject(ApiClientService);

    includeSuspansiyon = false;

    includeFren = false;

    selectedSuspansiyonTypeId: number | null = null;

    selectedFrenTypeId: number | null = null;

    suspansiyonTypes: IncludedTypeOption[] = [];

    frenTypes: IncludedTypeOption[] = [];

    includedTypeModalVisible = false;

    includedTypeModalKind: IncludedType | null = null;

    pendingIncludedTypeId: number | null = null;

    includedTypeSearch = '';

    includedTypeError = '';

    loadingIncludedTypes = false;

    private sequence = 0;

    private destroyed = false;

    // ========================================
    // GETTERS
    // ========================================

    get includedTypeModalTitle(): string {

        return this.includedTypeModalKind === 'suspansiyon'
            ? 'Süspansiyon Modeli Seç'
            : 'Fren Modeli Seç';

    }

    get selectedSuspansiyonTypeName(): string {

        return this.suspansiyonTypes.find(

            x => x.id === this.selectedSuspansiyonTypeId

        )?.name ?? '';

    }

    get selectedFrenTypeName(): string {

        return this.frenTypes.find(

            x => x.id === this.selectedFrenTypeId

        )?.name ?? '';

    }

    get filteredIncludedTypes(): IncludedTypeOption[] {

        const list =
            this.includedTypeModalKind === 'suspansiyon'
                ? this.suspansiyonTypes
                : this.frenTypes;

        const search = this.includedTypeSearch
            .trim()
            .toLocaleLowerCase('tr-TR');

        return list.filter(item =>

            item.name
                .toLocaleLowerCase('tr-TR')
                .includes(search) ||

            String(item.id).includes(search)

        );

    }

    // ========================================
    // OPEN MODAL
    // ========================================

    async openIncludedTypeModal(
        type: IncludedType
    ): Promise<void> {

        this.sequence++;

        this.loadingIncludedTypes = false;

        this.includedTypeModalKind = type;

        this.includedTypeModalVisible = true;

        this.includedTypeSearch = '';

        this.includedTypeError = '';

        this.pendingIncludedTypeId =
            type === 'suspansiyon'
                ? this.selectedSuspansiyonTypeId
                : this.selectedFrenTypeId;

        const list = type === 'suspansiyon'
            ? this.suspansiyonTypes
            : this.frenTypes;

        if (!list.length) {

            await this.loadIncludedTypes(type);

        }

    }

    // ========================================
    // LOAD TYPES
    // ========================================

    private async loadIncludedTypes(
        type: IncludedType
    ): Promise<void> {

        const sequence = ++this.sequence;

        this.loadingIncludedTypes = true;

        this.includedTypeError = '';

        try {

            const response = type === 'suspansiyon'

                ? await this.suspansiyonService.getAll()

                : await firstValueFrom(

                    this.apiClient.get<any[]>({

                        controller: 'FrenTypes',

                        action: 'get-all'

                    })

                );

            if (
                this.destroyed ||
                sequence !== this.sequence
            ) return;

            const models = this.normalizeTypes(response);

            if (type === 'suspansiyon') {

                this.suspansiyonTypes = models;

            } else {

                this.frenTypes = models;

            }

            if (!models.length) {

                this.includedTypeError =
                    'Kayıtlı model bulunamadı.';

            }

        } catch (error) {

            if (
                this.destroyed ||
                sequence !== this.sequence
            ) return;

            this.includedTypeError =
                'Model listesi yüklenemedi.';

            console.error(error);

        } finally {

            if (sequence === this.sequence) {

                this.loadingIncludedTypes = false;

            }

        }

    }

    private normalizeTypes(
        response: unknown
    ): IncludedTypeOption[] {

        const r = response as any;

        const data = Array.isArray(r)
            ? r
            : r?.items ??
              r?.data?.items ??
              r?.data ??
              [];

        if (!Array.isArray(data)) return [];

        return data.map(item => ({

            id: Number(item.id ?? item.Id),

            name: String(
                item.name ?? item.Name ?? ''
            ).trim()

        })).filter(item =>

            Number.isInteger(item.id) &&
            item.id > 0 &&
            item.name.length > 0

        );

    }

    reloadIncludedTypes(): void {

        if (this.includedTypeModalKind) {

            void this.loadIncludedTypes(
                this.includedTypeModalKind
            );

        }

    }

    // ========================================
    // APPLY SELECTION
    // ========================================

    applyIncludedTypeSelection(): boolean {

        const type = this.includedTypeModalKind;

        const id = this.pendingIncludedTypeId;

        if (!type || id == null) return false;

        const list = type === 'suspansiyon'
            ? this.suspansiyonTypes
            : this.frenTypes;

        if (!list.some(item => item.id === id)) {

            return false;

        }

        if (type === 'suspansiyon') {

            this.selectedSuspansiyonTypeId = id;

            this.includeSuspansiyon = true;

        } else {

            this.selectedFrenTypeId = id;

            this.includeFren = true;

        }

        this.closeIncludedTypeModal();

        return true;

    }

    // ========================================
    // REMOVE INCLUDED COST
    // ========================================

    removeIncludedType(type: IncludedType): void {

        if (type === 'suspansiyon') {

            this.includeSuspansiyon = false;

            this.selectedSuspansiyonTypeId = null;

        } else {

            this.includeFren = false;

            this.selectedFrenTypeId = null;

        }

    }

    // ========================================
    // CLOSE MODAL
    // ========================================

    closeIncludedTypeModal(): void {

        this.sequence++;

        this.includedTypeModalVisible = false;

        this.includedTypeModalKind = null;

        this.pendingIncludedTypeId = null;

        this.loadingIncludedTypes = false;

        this.includedTypeError = '';

    }

    ngOnDestroy(): void {

        this.destroyed = true;

        this.closeIncludedTypeModal();

    }

}