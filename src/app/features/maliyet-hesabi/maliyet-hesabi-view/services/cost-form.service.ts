import { Injectable, inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

import {
    ProductGroup,
    DimensionOption,
    DynamicColumn
} from '../../../../../libs/core/models/maliyet.model';

import * as config from '../components/cost-parameter.config';

@Injectable()
export class CostFormService {

    private readonly fb = inject(FormBuilder);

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

    readonly form: FormGroup = this.createForm();

    // ========================================
    // FORM CREATE
    // ========================================

    private createForm(): FormGroup {

        return this.fb.group({

            group: ['Kabin'],

            capacity: [800],

            rail: [1100],

            dimensionId: ['1400 x 1400 x 2380'],

            doorWidth: [900],

            doorHeight: [2100],

            kuyuDerinligi: [null],

            kuyuGenisligi: [null],

            kasnakKonumu: ['Altta'],

            makineDairesiVarMi: ['VAR'],

            kasnakCap: [240],

            kasnakSayisi: ['TEK'],

            floorCount: [10],

            doorDimension: ['900 x 2100'],

            kasnakType: ['Kabin']

        });

    }

    // ========================================
    // PRODUCT GROUP
    // ========================================

    get selectedGroup(): ProductGroup {

        return this.form.get('group')?.value as ProductGroup;

    }

    get activeColumns(): DynamicColumn[] {

        return this.groupColumns[this.selectedGroup] ?? [];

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

    get showRail(): boolean {

        return [
            'Kabin',
            'Süspansiyon',
            'Makine Şasesi',
            'Ağırlık Şasesi'
        ].includes(this.selectedGroup);

    }

    get showDimensions(): boolean {

        return this.selectedGroup === 'Kabin';

    }

    get showDoorFields(): boolean {

        return this.selectedGroup === 'Kapı';

    }

    get showFloorCount(): boolean {

        return this.selectedGroup === 'Buton';

    }

    get showKasnakType(): boolean {

        return this.selectedGroup === 'Kasnak';

    }

    get showKasnakCapi(): boolean {

        return this.selectedGroup === 'Ağırlık Şasesi';

    }

    get showKasnakSayisi(): boolean {

        return this.selectedGroup === 'Ağırlık Şasesi';

    }

    get showKasnakKonum(): boolean {

        return this.selectedGroup === 'Süspansiyon';

    }

    get showMakineDairesi(): boolean {

        return this.selectedGroup === 'Süspansiyon';

    }

    // ========================================
    // DIMENSIONS
    // ========================================

    get filteredDimensions(): DimensionOption[] {

        const capacity = Number(
            this.form.get('capacity')?.value
        );

        return this.dimensions.filter(
            d => d.capacity === capacity
        );

    }

    get selectedDimension(): DimensionOption | undefined {

        const dimensionId =
            this.form.get('dimensionId')?.value;

        return this.filteredDimensions.find(
            d => d.id === dimensionId
        );

    }

    onGroupChange(): void {

        if (!this.selectedDimension) {

            this.setFirstDimension();

        }

    }

    onCapacityChange(): void {

        this.setFirstDimension();

    }

    private setFirstDimension(): void {

        this.form.patchValue({

            dimensionId:
                this.filteredDimensions[0]?.id ?? ''

        }, {
            emitEvent: false
        });

    }

    getRawValue() {

        return this.form.getRawValue();

    }

}