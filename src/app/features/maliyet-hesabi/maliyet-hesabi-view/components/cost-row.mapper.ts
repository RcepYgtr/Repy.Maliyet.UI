


// Backend'den gelen ProductGroupCostRowDto verisini Angular tarafındaki ProductRow nesnesine dönüştürür.

import { CostPart, ProductGroup, ProductGroupCostItemDto, ProductGroupCostRowDto, ProductRow } from "../../../../../libs/core/models/maliyet.model";



//Toplam İşçilik Maliyeti
function getComponentLaborCost(items: ProductGroupCostItemDto[]): number {

    return items.reduce((sum, item) => {

        const componentName = String(item.componentName ?? '').trim().toLocaleLowerCase('tr-TR');
        const stockName = String(item.stockName ?? '').trim().toLocaleLowerCase('tr-TR');
        const isLabor = componentName === 'işçilik' || stockName.endsWith(' işçilik');


        return sum + (isLabor ? Number(item.total ?? 0) : getComponentLaborCost(item.items ?? []));

    }, 0);



}








export function toProductRow(dto: ProductGroupCostRowDto, selectedGroup: ProductGroup): ProductRow {

    const materialCost = dto.materialCost ?? 0;
    const laborCost = dto.laborCost ?? 0;
    const overheadCost = dto.overheadCost ?? null;

    const totalCost = dto.totalCost ?? (overheadCost == null ? null : materialCost + laborCost + overheadCost);

    const parts: CostPart[] = (dto.items ?? []).map(item => ({

        name: item.componentName || item.stockName,
        value: selectedGroup === 'Kapı'
            ? item.materialCost ??
            (Number(item.total ?? 0) -
                getComponentLaborCost(item.items ?? []))
            : Number(item.total ?? 0),

        kind: 'material' as const

    }));

    if (dto.laborCost != null) {

        parts.push({
            name: 'İşçilik Maliyeti',
            value: laborCost,
            kind: 'labor'
        });

    }

    if (dto.overheadCost != null) {

        parts.push({
            name: 'Genel Gider',
            value: dto.overheadCost,
            kind: 'overhead'
        });

    }

    return {

        id: String(dto.id),

        code: dto.code || String(dto.id),

        name: dto.name,

        modelTip:
            dto.model?.trim() ||
            dto.tip?.trim() ||
            dto.name?.trim() ||
            '-',

        material: materialCost,

        labor: laborCost,

        overhead: overheadCost,

        total: totalCost,

        price: dto.suggestedPrice,

        markupRate: dto.markupRate,

        status: dto.status,

        warnings: dto.warnings ?? [],

        properties: dto.properties ?? {},

        parts,

        bomItems: dto.items ?? []

    };



}

