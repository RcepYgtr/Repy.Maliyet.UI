import { Injectable, inject } from '@angular/core';

import {

    ProductRow,
    ProductGroupCostItemDto

} from '../../../../../libs/core/models/maliyet.model';

import { DoorCostService } from './door-cost.service';

import { CostResultService } from './cost-result.service';

@Injectable()
export class BomModalService {

    private readonly doorService = inject(DoorCostService);

    private readonly resultService = inject(CostResultService);

    bomVisible = false;

    activeBomItems: ProductGroupCostItemDto[] = [];

    activeBomTitle = '';

    bomModalTotal: number | null = null;

    // ========================================
    // NORMAL PRODUCT BOM
    // ========================================

    openBom(row: ProductRow, event?: Event): void {

        event?.stopPropagation();

        this.resultService.selectRow(row);
        this.activeBomTitle = row.modelTip;

        this.activeBomItems = row.bomItems ?? [];

        this.bomModalTotal = row.material;

        this.bomVisible = true;

    }

    // ========================================
    // DOOR COMPONENT BOM
    // ========================================

    openDoorComponent(

        row: ProductRow,

        component: ProductGroupCostItemDto,

        event?: Event

    ): void {

        event?.stopPropagation();

        const index = row.bomItems.indexOf(component);

        const key = `${row.id}/component/${index}`;

        const selectedRow =
            this.doorService.toComponentRow(

                row,

                component,

                key

            );

        this.resultService.selectRow(selectedRow);

        this.activeBomTitle =
            this.doorService.getComponentName(component);

        this.activeBomItems = component.items ?? [];

        this.bomModalTotal = selectedRow.material;

        this.bomVisible = true;

    }

    // ========================================
    // CLOSE MODAL
    // ========================================

    closeBom(): void {

        this.bomVisible = false;

        this.activeBomItems = [];

        this.activeBomTitle = '';

        this.bomModalTotal = null;

    }

}