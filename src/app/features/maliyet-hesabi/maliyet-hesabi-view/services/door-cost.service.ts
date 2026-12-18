
import { Injectable } from '@angular/core';

import {
    CalculateProductGroupCostRequest,
    DoorRuleParameters,
    ProductGroupCostItemDto,
    ProductRow,
    ProductTreeNode
} from '../../../../../libs/core/models/maliyet.model';

@Injectable()
export class DoorCostService {

    readonly defaultMarkupRate = 0.30;

    readonly expandedDoorIds = new Set<string>();

    // ========================================
    // DOOR REQUEST
    // ========================================

    buildRequest(
        doorDimension: string,
        parameters: DoorRuleParameters
    ): CalculateProductGroupCostRequest | null {

        const parts = String(doorDimension ?? '')
            .trim()
            .split(/\s*[x×]\s*/i)
            .map(Number);

        if (
            parts.length !== 2 ||
            parts.some(n => !Number.isFinite(n) || n <= 0)
        ) {

            return null;

        }

        return {

            productGroup: 'Kapı',

            doorCategory: 'Floor',

            // KAPI ÖLÇÜLERİ

            doorWidth: parts[0],

            doorHeight: parts[1],

            // KURAL PARAMETRELERİ

            panelSayisi: parameters.panelSayisi,

            yon: parameters.yon,

            kaplama: parameters.kaplama,

            kapiTipi: parameters.kapiTipi,

            fotoselVarmi: parameters.fotoselVarmi,

            // MAKİNE MALİYETİ

            machineCostPerHour:
                parameters.machineCostPerHour

        };

    }

    // ========================================
    // COMPONENT NAME
    // ========================================

    getComponentName(
        item: ProductGroupCostItemDto
    ): string {

        return item.componentName ||
            item.stockName ||
            'Bileşen';

    }

    // ========================================
    // SALES PRICE
    // ========================================

    getComponentPrice(
        parent: ProductRow,
        component: ProductGroupCostItemDto
    ): number | null {

        if (component.total == null) return null;

        const markupRate =
            parent.markupRate ?? this.defaultMarkupRate;

        return Number(component.total) *
            (1 + markupRate);

    }

    // ========================================
    // PROFIT
    // ========================================

    getComponentProfit(
        parent: ProductRow,
        component: ProductGroupCostItemDto
    ): number | null {

        const price = this.getComponentPrice(
            parent,
            component
        );

        if (price == null || component.total == null) {

            return null;

        }

        return price - Number(component.total);

    }

    // ========================================
    // COMPONENT TO PRODUCT ROW
    // ========================================

    toComponentRow(

        parent: ProductRow,

        component: ProductGroupCostItemDto,

        key: string

    ): ProductRow {

        const material = Number(
            component.materialCost ?? 0
        );

        const labor = Number(
            component.laborCost ?? 0
        );

        const total = Number(
            component.total ?? material + labor
        );

        const name = this.getComponentName(component);

        return {

            ...parent,

            id: key,

            name,

            modelTip: name,

            material,

            labor,

            overhead: 0,

            total,

            price: this.getComponentPrice(
                parent,
                component
            ),

            parts: [

                {
                    name: 'Malzeme Maliyeti',
                    value: material,
                    kind: 'material'
                },

                {
                    name: 'İşçilik Maliyeti',
                    value: labor,
                    kind: 'labor'
                }

            ],

            bomItems: component.items ?? []

        };

    }

    // ========================================
    // TREE MANAGEMENT
    // ========================================

    expandAll(rows: ProductRow[]): void {

        this.expandedDoorIds.clear();

        rows.forEach(row => {

            if (row.bomItems?.length) {

                this.expandedDoorIds.add(row.id);

            }

        });

    }

    collapseAll(): void {

        this.expandedDoorIds.clear();

    }

    toggleDoor(
        row: ProductRow,
        event?: Event
    ): void {

        event?.stopPropagation();

        if (this.expandedDoorIds.has(row.id)) {

            this.expandedDoorIds.delete(row.id);

        } else {

            this.expandedDoorIds.add(row.id);

        }

    }

    // ========================================
    // VISIBLE TREE ROWS
    // ========================================

    buildTree(rows: ProductRow[]): ProductTreeNode[] {

        const result: ProductTreeNode[] = [];

        for (const row of rows) {

            const expanded =
                this.expandedDoorIds.has(row.id);

            result.push({

                key: row.id,

                row,

                child: null,

                level: 0,

                expandable: !!row.bomItems?.length,

                expanded

            });

            if (expanded) {

                (row.bomItems ?? []).forEach(
                    (child, index) => {

                        result.push({

                            key: `${row.id}/component/${index}`,

                            row,

                            child,

                            level: 1,

                            expandable: false,

                            expanded: false

                        });

                    }
                );

            }

        }

        return result;

    }

}
