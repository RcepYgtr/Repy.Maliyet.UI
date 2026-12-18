
import {
    Injectable,
    inject,
    effect,
    untracked
} from '@angular/core';
import {
    FormBuilder,
    FormGroup
} from '@angular/forms';

import {
    ProductGroup,
    DimensionOption,
    DynamicColumn
} from '../../../../../libs/core/models/maliyet.model';

import * as config from '../components/cost-parameter.config';

import { AuthService } from
    '../../../../../libs/core/auth/auth.service';

@Injectable()
export class CostFormService {

    private readonly fb = inject(FormBuilder);

    private readonly authService = inject(AuthService);

    // ========================================
    // YETKİ TANIMLARI
    // ========================================

    // Her durumda ürün grubu değiştirebilir.
    private readonly unrestrictedRoles: string[] = [
        'Admin'
    ];

    // Ürün grubu değiştiremez.
    private readonly restrictedRoles: string[] = [
        'Satış',
        'Satış/Pazarlama'
    ];

    // Kullanıcı adına göre kısıtlama.
    private readonly restrictedUsers: string[] = [
        'Satış Personeli'
    ];

    // ========================================
    // CONFIG
    // ========================================

    readonly groups = config.groups;

    readonly capacities = config.capacities;

    readonly dimensions = config.dimensions;

    readonly floorCounts = config.floorCounts;

    readonly kasnakKonums = config.kasnakKonums;

    readonly doorDimensions = config.doorDimensions;

    readonly groupColumns = config.groupColumns;

    readonly kasnakTypes = config.kasnakTypes;

    readonly kasnakCaps = config.kasnakCaps;

    readonly kasnakSayilari = config.kasnakSayilari;

    readonly makineDaires = config.makineDaires;

    // ========================================
    // FORM
    // ========================================

    readonly form: FormGroup = this.createForm();

    // ========================================
    // CONSTRUCTOR
    // ========================================

constructor() {

    this.onGroupChange();

    effect(() => {

        // Kullanıcı değişikliklerini otomatik takip et.
        const user = this.authService.user();

        untracked(() => {

            const control = this.form.get('group');

            // Kullanıcı bilgileri henüz yüklenmediyse
            // geçici olarak seçim yapılmasını engelle.
            if (!user) {

                control?.disable({
                    emitEvent: false
                });

                return;

            }

            // Kullanıcı adını mevcut modelden al.
            const username =
                'userName' in user &&
                typeof user.userName === 'string'
                    ? user.userName
                    : 'username' in user &&
                      typeof user.username === 'string'
                        ? user.username
                        : null;

            // Kullanıcı bilgileri değiştiğinde
            // yetkileri yeniden uygula.
            this.applyGroupPermission(username);

        });

    });

}

    // ========================================
    // FORM CREATE
    // ========================================

    private createForm(): FormGroup {

        return this.fb.group({

            // ÜRÜN GRUBU

            group: ['Kabin'],

            // KABİN PARAMETRELERİ

            capacity: [800],

            rail: [1100],

            dimensionId: ['1400 x 1400 x 2380'],

            doorWidth: [900],

            doorHeight: [2000],

            kuyuDerinligi: [null],

            kuyuGenisligi: [null],

            // SÜSPANSİYON / KASNAK

            kasnakKonumu: ['Altta'],

            makineDairesiVarMi: ['VAR'],

            kasnakCap: [240],

            kasnakSayisi: ['TEK'],

            kasnakType: ['Kabin'],

            // BUTON

            floorCount: [10],

            // KAPI PARAMETRELERİ

            doorDimension: ['900 x 2000'],

            panelSayisi: ['2 Panel'],

            yon: ['Teleskobik'],

            kaplama: ['Satine Paslanmaz'],

            kapiTipi: ['en81-20'],

            fotoselVarmi: ['YOK'],

            machineCostPerHour: [2000]

        });

    }

    // ========================================
    // ROLE CONTROL
    // ========================================

    canView(allowedRoles: string[]): boolean {

        return allowedRoles.some(
            role => this.authService.hasRole(role)
        );

    }

    // ========================================
    // ADMIN CONTROL
    // ========================================

    get isAdmin(): boolean {

        return this.canView(
            this.unrestrictedRoles
        );

    }

    // ========================================
    // SALES ROLE CONTROL
    // ========================================

    get isSalesUser(): boolean {

        return this.canView(
            this.restrictedRoles
        );

    }

    // ========================================
    // USERNAME CONTROL
    // ========================================

    private isRestrictedUsername(
        username?: string | null
    ): boolean {

        const normalizedUsername =
            this.normalizeText(username);

        if (!normalizedUsername) {

            return false;

        }

        return this.restrictedUsers.some(

            user =>
                this.normalizeText(user) ===
                normalizedUsername

        );

    }

    // ========================================
    // PRODUCT GROUP PERMISSION
    // ========================================

applyGroupPermission(
    username?: string | null
): void {

    const control = this.form.get('group');

    if (!control) return;

    const isAdmin = this.authService.hasRole('Admin');

    const isRestrictedRole = this.restrictedRoles.some(
        role => this.authService.hasRole(role)
    );

    const normalizedUsername =
        this.normalizeText(username);

    const isRestrictedUser =
        normalizedUsername.length > 0 &&
        this.restrictedUsers.some(
            user =>
                this.normalizeText(user) ===
                normalizedUsername
        );

    // Admin her zaman önceliklidir.
    const isRestricted =
        !isAdmin &&
        (isRestrictedRole || isRestrictedUser);

    if (isRestricted) {

        if (control.value !== 'Kabin') {

            control.setValue('Kabin', {
                emitEvent: false
            });

        }

        if (control.enabled) {

            control.disable({
                emitEvent: false
            });

        }

        this.onGroupChange();

    } else {

        if (control.disabled) {

            control.enable({
                emitEvent: false
            });

        }

    }

    console.log('YETKİ GÜNCELLENDİ', {

        username,

        isAdmin,

        isRestrictedRole,

        isRestrictedUser,

        disabled: control.disabled

    });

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
    // PRODUCT GROUP DISABLED
    // ========================================

    get isGroupDisabled(): boolean {

        return this.form.get('group')?.disabled
            ?? false;

    }

    // ========================================
    // SELECTED PRODUCT GROUP
    // ========================================

    get selectedGroup(): ProductGroup {

        return (
            this.form.get('group')?.value
            ?? 'Kabin'
        ) as ProductGroup;

    }

    // ========================================
    // ACTIVE COLUMNS
    // ========================================

    get activeColumns(): DynamicColumn[] {

        return this.groupColumns[
            this.selectedGroup
        ] ?? [];

    }

    // ========================================
    // PRODUCT GROUP HELPERS
    // ========================================

    get isKabin(): boolean {

        return this.selectedGroup === 'Kabin';

    }

    get isDoor(): boolean {

        return this.selectedGroup === 'Kapı';

    }

    // ========================================
    // DYNAMIC FIELD VISIBILITY
    // ========================================

    get showCapacity(): boolean {

        return [
            'Kabin',
            'Süspansiyon',
            'Ağırlık Şasesi'
        ].includes(this.selectedGroup);

    }

    // ========================================
    // RAY ARASI
    // ========================================

    get showRail(): boolean {

        return [
            'Süspansiyon',
            'Makine Şasesi',
            'Ağırlık Şasesi'
        ].includes(this.selectedGroup);

    }

    // ========================================
    // KABİN ÖLÇÜLERİ
    // ========================================

    get showDimensions(): boolean {

        return this.isKabin;

    }

    // ========================================
    // KAPI ÖLÇÜLERİ
    // ========================================

    get showDoorFields(): boolean {

        return this.isDoor;

    }

    // ========================================
    // KAPI KURAL PARAMETRELERİ
    // ========================================

    get showDoorRuleFields(): boolean {

        return this.isDoor;

    }

    // ========================================
    // KAT SAYISI
    // ========================================

    get showFloorCount(): boolean {

        return this.selectedGroup === 'Buton';

    }

    // ========================================
    // KASNAK TÜRÜ
    // ========================================

    get showKasnakType(): boolean {

        return this.selectedGroup === 'Kasnak';

    }

    // ========================================
    // KASNAK ÇAPI
    // ========================================

    get showKasnakCapi(): boolean {

        return this.selectedGroup ===
            'Ağırlık Şasesi';

    }

    // ========================================
    // KASNAK SAYISI
    // ========================================

    get showKasnakSayisi(): boolean {

        return this.selectedGroup ===
            'Ağırlık Şasesi';

    }

    // ========================================
    // KASNAK KONUMU
    // ========================================

    get showKasnakKonum(): boolean {

        return this.selectedGroup ===
            'Süspansiyon';

    }

    // ========================================
    // MAKİNE DAİRESİ
    // ========================================

    get showMakineDairesi(): boolean {

        return this.selectedGroup ===
            'Süspansiyon';

    }

    // ========================================
    // FILTERED DIMENSIONS
    // ========================================

    get filteredDimensions(): DimensionOption[] {

        const capacity = Number(
            this.form.get('capacity')?.value
        );

        return this.dimensions.filter(

            dimension =>
                dimension.capacity === capacity

        );

    }

    // ========================================
    // SELECTED DIMENSION
    // ========================================

    get selectedDimension():
        DimensionOption | undefined {

        const dimensionId =
            this.form.get('dimensionId')?.value;

        return this.filteredDimensions.find(

            dimension =>
                dimension.id === dimensionId

        );

    }

    // ========================================
    // GROUP CHANGE
    // ========================================

    onGroupChange(): void {

        if (
            this.isKabin &&
            !this.selectedDimension
        ) {

            this.setFirstDimension();

        }

    }

    // ========================================
    // CAPACITY CHANGE
    // ========================================

    onCapacityChange(): void {

        this.setFirstDimension();

    }

    // ========================================
    // DEFAULT DIMENSION
    // ========================================

    private setFirstDimension(): void {

        const firstDimension =
            this.filteredDimensions[0];

        this.form.patchValue({

            dimensionId:
                firstDimension?.id ?? ''

        }, {

            emitEvent: false

        });

    }

    // ========================================
    // RAW VALUE
    // ========================================

    getRawValue() {

        // Disabled alanlar da okunur.

        return this.form.getRawValue();

    }

}
