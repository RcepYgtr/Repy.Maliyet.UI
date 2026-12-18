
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

    // ========================================
    // DEFAULT INCLUDED COSTS
    // ========================================

    includeSuspansiyon = true;

    includeFren = true;

    selectedSuspansiyonTypeId: number | null = null;

    selectedFrenTypeId: number | null = null;

    suspansiyonTypes: IncludedTypeOption[] = [];

    frenTypes: IncludedTypeOption[] = [];

    // ========================================
    // MODAL STATE
    // ========================================

    includedTypeModalVisible = false;

    includedTypeModalKind: IncludedType | null = null;

    pendingIncludedTypeId: number | null = null;

    includedTypeSearch = '';

    includedTypeError = '';

    loadingIncludedTypes = false;

    // ========================================
    // DEFAULT LOADING STATE
    // ========================================

    loadingDefaultSuspansiyon = false;

    loadingDefaultFren = false;

    readonly defaultSuspansiyonReady: Promise<void>;

    readonly defaultFrenReady: Promise<void>;

    private sequence = 0;

    private destroyed = false;

    // ========================================
    // CONSTRUCTOR
    // ========================================

    constructor() {

        this.defaultSuspansiyonReady =
            this.initializeDefaultSuspansiyon();

        this.defaultFrenReady =
            this.initializeDefaultFren();

    }

    // ========================================
    // DEFAULT SÜSPANSİYON
    // ========================================

    private async initializeDefaultSuspansiyon():
        Promise<void> {

        this.loadingDefaultSuspansiyon = true;

        try {

            const response =
                await this.suspansiyonService.getAll();

            if (this.destroyed) return;

            this.suspansiyonTypes =
                this.normalizeTypes(response);

            if (
                !this.includeSuspansiyon ||
                this.selectedSuspansiyonTypeId !== null
            ) {

                return;

            }

            // ÇAPRAZ MODELİNİ VARSAYILAN SEÇ

            const defaultType =
                this.suspansiyonTypes.find(
                    item =>
                        this.normalizeText(item.name) ===
                        this.normalizeText('Çapraz')
                ) ?? this.suspansiyonTypes[0];

            if (!defaultType) {

                this.includedTypeError =
                    'Süspansiyon modeli bulunamadı.';

                return;

            }

            this.selectedSuspansiyonTypeId =
                defaultType.id;

            // Modal açıksa seçili modeli güncelle.

            if (
                this.includedTypeModalVisible &&
                this.includedTypeModalKind === 'suspansiyon' &&
                this.pendingIncludedTypeId === null
            ) {

                this.pendingIncludedTypeId =
                    defaultType.id;

            }

            console.log(
                'VARSAYILAN SÜSPANSİYON:',
                {
                    id: defaultType.id,
                    name: defaultType.name,
                    included: this.includeSuspansiyon
                }
            );

        } catch (error) {

            if (this.destroyed) return;

            this.includedTypeError =
                'Süspansiyon modelleri yüklenemedi.';

            console.error(
                'Süspansiyon API hatası:',
                error
            );

        } finally {

            this.loadingDefaultSuspansiyon = false;

        }

    }

    // ========================================
    // DEFAULT FREN
    // ========================================

    private async initializeDefaultFren():
        Promise<void> {

        this.loadingDefaultFren = true;

        try {

            const response = await firstValueFrom(

                this.apiClient.get<any[]>({

                    controller: 'FrenTypes',

                    action: 'get-all'

                })

            );

            if (this.destroyed) return;

            this.frenTypes =
                this.normalizeTypes(response);

            if (
                !this.includeFren ||
                this.selectedFrenTypeId !== null
            ) {

                return;

            }

            // VARSAYILAN FREN MODELİNİ SEÇ

            const defaultType =
                this.frenTypes[0];

            if (!defaultType) {

                this.includedTypeError =
                    'Fren modeli bulunamadı.';

                return;

            }

            this.selectedFrenTypeId =
                defaultType.id;

            // Modal açıksa seçili modeli güncelle.

            if (
                this.includedTypeModalVisible &&
                this.includedTypeModalKind === 'fren' &&
                this.pendingIncludedTypeId === null
            ) {

                this.pendingIncludedTypeId =
                    defaultType.id;

            }

            console.log(
                'VARSAYILAN FREN:',
                {
                    id: defaultType.id,
                    name: defaultType.name,
                    included: this.includeFren
                }
            );

        } catch (error) {

            if (this.destroyed) return;

            this.includedTypeError =
                'Fren modelleri yüklenemedi.';

            console.error(
                'Fren API hatası:',
                error
            );

        } finally {

            this.loadingDefaultFren = false;

        }

    }

    // ========================================
    // WAIT DEFAULT SÜSPANSİYON
    // ========================================

    async waitForDefaultSuspansiyon():
        Promise<void> {

        await this.defaultSuspansiyonReady;

    }

    // ========================================
    // WAIT DEFAULT FREN
    // ========================================

    async waitForDefaultFren():
        Promise<void> {

        await this.defaultFrenReady;

    }

    // ========================================
    // WAIT ALL INCLUDED TYPES
    // ========================================

    async waitForDefaultIncludedTypes():
        Promise<void> {

        const tasks: Promise<void>[] = [];

        if (this.includeSuspansiyon) {

            tasks.push(
                this.defaultSuspansiyonReady
            );

        }

        if (this.includeFren) {

            tasks.push(
                this.defaultFrenReady
            );

        }

        await Promise.all(tasks);

        if (this.destroyed) return;

        console.log(
            'DAHİL EDİLEN MALİYETLER:',
            {
                includeSuspansiyon:
                    this.includeSuspansiyon,

                suspansiyonTypeId:
                    this.selectedSuspansiyonTypeId,

                suspansiyonTypeName:
                    this.selectedSuspansiyonTypeName,

                includeFren:
                    this.includeFren,

                frenTypeId:
                    this.selectedFrenTypeId,

                frenTypeName:
                    this.selectedFrenTypeName
            }
        );

    }

    // ========================================
    // LOADING CONTROL
    // ========================================

    get loadingDefaultIncludedTypes(): boolean {

        return (

            this.includeSuspansiyon &&
            this.loadingDefaultSuspansiyon

        ) || (

            this.includeFren &&
            this.loadingDefaultFren

        );

    }

    // ========================================
    // MODAL TITLE
    // ========================================

    get includedTypeModalTitle(): string {

        return this.includedTypeModalKind === 'suspansiyon'

            ? 'Süspansiyon Modeli Seç'

            : 'Fren Modeli Seç';

    }

    // ========================================
    // SELECTED SÜSPANSİYON NAME
    // ========================================

    get selectedSuspansiyonTypeName(): string {

        return this.suspansiyonTypes.find(

            item =>
                item.id ===
                this.selectedSuspansiyonTypeId

        )?.name ?? '';

    }

    // ========================================
    // SELECTED FREN NAME
    // ========================================

    get selectedFrenTypeName(): string {

        return this.frenTypes.find(

            item =>
                item.id ===
                this.selectedFrenTypeId

        )?.name ?? '';

    }

    // ========================================
    // FILTER INCLUDED TYPES
    // ========================================

    get filteredIncludedTypes():
        IncludedTypeOption[] {

        const list =
            this.includedTypeModalKind === 'suspansiyon'

                ? this.suspansiyonTypes

                : this.frenTypes;

        const search =
            this.normalizeText(
                this.includedTypeSearch
            );

        return list.filter(item =>

            this.normalizeText(item.name)
                .includes(search) ||

            String(item.id)
                .includes(search)

        );

    }

    // ========================================
    // OPEN MODAL
    // ========================================

    async openIncludedTypeModal(
        type: IncludedType
    ): Promise<void> {

        if (this.destroyed) return;

        const sequence = ++this.sequence;

        this.loadingIncludedTypes = false;

        this.includedTypeModalKind = type;

        this.includedTypeModalVisible = true;

        this.includedTypeSearch = '';

        this.includedTypeError = '';

        this.pendingIncludedTypeId =

            type === 'suspansiyon'

                ? this.selectedSuspansiyonTypeId

                : this.selectedFrenTypeId;

        // Varsayılan yükleme devam ediyorsa bekle.

        const loadingDefault =

            type === 'suspansiyon'

                ? this.loadingDefaultSuspansiyon

                : this.loadingDefaultFren;

        if (loadingDefault) {

            this.loadingIncludedTypes = true;

            await (

                type === 'suspansiyon'

                    ? this.defaultSuspansiyonReady

                    : this.defaultFrenReady

            );

            if (
                this.destroyed ||
                sequence !== this.sequence
            ) {

                return;

            }

            this.loadingIncludedTypes = false;

        }

        const list =

            type === 'suspansiyon'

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

        if (this.destroyed) return;

        const sequence = ++this.sequence;

        this.loadingIncludedTypes = true;

        this.includedTypeError = '';

        try {

            const response =

                type === 'suspansiyon'

                    ? await this.suspansiyonService
                        .getAll()

                    : await firstValueFrom(

                        this.apiClient.get<any[]>({

                            controller: 'FrenTypes',

                            action: 'get-all'

                        })

                    );

            if (
                this.destroyed ||
                sequence !== this.sequence
            ) {

                return;

            }

            const models =
                this.normalizeTypes(response);

            if (type === 'suspansiyon') {

                this.suspansiyonTypes = models;

            } else {

                this.frenTypes = models;

            }

            if (!models.length) {

                this.includedTypeError =
                    'Kayıtlı model bulunamadı.';

                return;

            }

            // Mevcut seçim listede bulunmuyorsa temizle.

            if (
                this.pendingIncludedTypeId !== null &&
                !models.some(
                    item =>
                        item.id ===
                        this.pendingIncludedTypeId
                )
            ) {

                this.pendingIncludedTypeId = null;

            }

        } catch (error) {

            if (
                this.destroyed ||
                sequence !== this.sequence
            ) {

                return;

            }

            this.includedTypeError =
                'Model listesi yüklenemedi.';

            console.error(
                'Model yükleme hatası:',
                error
            );

        } finally {

            if (sequence === this.sequence) {

                this.loadingIncludedTypes = false;

            }

        }

    }

    // ========================================
    // NORMALIZE API RESPONSE
    // ========================================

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

        if (!Array.isArray(data)) {

            return [];

        }

        return data.map(item => ({

            id: Number(
                item.id ?? item.Id
            ),

            name: String(
                item.name ??
                item.Name ??
                ''
            ).trim()

        })).filter(item =>

            Number.isInteger(item.id) &&

            item.id > 0 &&

            item.name.length > 0

        );

    }

    // ========================================
    // TEXT NORMALIZATION
    // ========================================

    private normalizeText(
        value?: string | null
    ): string {

        return String(value ?? '')
            .trim()
            .normalize('NFC')
            .toLocaleLowerCase('tr-TR');

    }

    // ========================================
    // RELOAD INCLUDED TYPES
    // ========================================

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

        const type =
            this.includedTypeModalKind;

        const id =
            this.pendingIncludedTypeId;

        if (
            this.destroyed ||
            !type ||
            id === null
        ) {

            return false;

        }

        const list =

            type === 'suspansiyon'

                ? this.suspansiyonTypes

                : this.frenTypes;

        if (!list.some(item => item.id === id)) {

            this.includedTypeError =
                'Geçerli bir model seçiniz.';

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

    removeIncludedType(
        type: IncludedType
    ): void {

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

        this.includedTypeSearch = '';

        this.loadingIncludedTypes = false;

        this.includedTypeError = '';

    }

    // ========================================
    // DESTROY
    // ========================================

    ngOnDestroy(): void {

        this.destroyed = true;

        this.closeIncludedTypeModal();

    }

}
