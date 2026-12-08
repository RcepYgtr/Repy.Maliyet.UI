// // Uygulamanın merkezi yönetim servisidir.
// // - Form yönetimi.
// // - API istekleri.
// // - Ürün seçimi.
// // - Kapı bileşenleri.
// // - Maliyet hesaplaması.
// // - Süspansiyon ve Fren seçimleri.
// // - Modal yönetimi.












import { Injectable, inject } from '@angular/core';

import {

    ProductRow,
    ProductTreeNode,
    ProductGroupCostItemDto,
    DynamicColumn,
    SortField,
    IncludedType

} from '../../../../../libs/core/models/maliyet.model';

import { CostFormService } from '../services/cost-form.service';
import { CostRequestService } from '../services/cost-request.service';
import { CostCalculationService } from '../services/cost-calculation.service';
import { CostResultService } from '../services/cost-result.service';
import { DoorCostService } from '../services/door-cost.service';
import { BomModalService } from '../services/bom-modal.service';
import { IncludedTypeService } from '../services/included-type.service';
import { CostAnalysisService } from '../services/cost-analysis.service';
import { CostExportService } from '../services/cost-export.service';

@Injectable()
export class MaliyetHesabiFacade {

    // ========================================
    // SERVICES
    // ========================================

    readonly formService = inject(CostFormService);

    readonly calculationService = inject(CostCalculationService);

    readonly results = inject(CostResultService);

    readonly door = inject(DoorCostService);

    readonly bom = inject(BomModalService);

    readonly included = inject(IncludedTypeService);

    readonly analysis = inject(CostAnalysisService);

    readonly exporter = inject(CostExportService);

    // ========================================
    // CONFIGURATION
    // ========================================

    get groups() { return this.formService.groups; }

    get capacities() { return this.formService.capacities; }

    get dimensions() { return this.formService.dimensions; }

    get floorCounts() { return this.formService.floorCounts; }

    get kasnakKonums() { return this.formService.kasnakKonums; }

    get doorDimensions() { return this.formService.doorDimensions; }

    get groupColumns() { return this.formService.groupColumns; }

    get kasnakTypes() { return this.formService.kasnakTypes; }

    get kasnakCaps() { return this.formService.kasnakCaps; }

    get kasnakSayilari() { return this.formService.kasnakSayilari; }

    get makineDaires() { return this.formService.makineDaires; }

    get defaultMarkupRate() { return this.door.defaultMarkupRate; }

    // ========================================
    // FORM
    // ========================================

    get form() { return this.formService.form; }

    get selectedGroup() { return this.formService.selectedGroup; }

    get activeColumns() { return this.formService.activeColumns; }

    get filteredDimensions() { return this.formService.filteredDimensions; }

    get showCapacity() { return this.formService.showCapacity; }

    get showRail() { return this.formService.showRail; }

    get showDimensions() { return this.formService.showDimensions; }

    get showDoorFields() { return this.formService.showDoorFields; }

    get showFloorCount() { return this.formService.showFloorCount; }

    get showKasnakType() { return this.formService.showKasnakType; }

    get showKasnakCapi() { return this.formService.showKasnakCapi; }

    get showKasnakSayisi() { return this.formService.showKasnakSayisi; }

    get showKasnakKonum() { return this.formService.showKasnakKonum; }

    get showMakineDairesi() { return this.formService.showMakineDairesi; }

    // ========================================
    // FORM EVENTS
    // ========================================

    onGroupChange(): void {

        this.included.closeIncludedTypeModal();

        this.calculationService.reset();

        this.results.resetSort();

        this.formService.onGroupChange();

        void this.calculate();

    }

    onCapacityChange(): void {

        this.formService.onCapacityChange();

        void this.calculate();

    }

    onFilterChange(): void {

        this.calculationService.scheduleCalculate();

    }

    onKapiOlcusuChange(): void {

        void this.calculate();

    }

    onKasnakTypeChange(): void {

        this.results.applyKasnakFilter();

    }

    // ========================================
    // CALCULATION
    // ========================================

    get loading() { return this.calculationService.loading; }

    get lastMessage() { return this.calculationService.lastMessage; }

    get hasCalculated() { return this.calculationService.hasCalculated; }

    calculate(): Promise<void> {

        return this.calculationService.calculate();

    }

    // ========================================
    // PRODUCT RESULTS
    // ========================================

    get rows() { return this.results.rows; }

    get selectedRow() { return this.results.selectedRow; }

    get visibleProductRows() {

        return this.results.visibleProductRows;

    }

    get sortField() { return this.results.sortField; }

    get sortDirection() { return this.results.sortDirection; }

    selectRow(row: ProductRow): void {

        this.results.selectRow(row);

    }

    selectProductNode(node: ProductTreeNode): void {

        this.results.selectProductNode(node);

    }

    isSelectedNode(node: ProductTreeNode): boolean {

        return this.results.isSelectedNode(node);

    }

    isSelected(row: ProductRow): boolean {

        return this.selectedRow?.id === row.id;

    }

    changeSort(field: SortField): void {

        this.results.changeSort(field);

    }

    getDynamicValue(

        row: ProductRow,

        field: DynamicColumn['field']

    ): string {

        return this.results.getDynamicValue(row, field);

    }

    // ========================================
    // DOOR
    // ========================================

    get expandedDoorIds() { return this.door.expandedDoorIds; }

    toggleDoor(row: ProductRow, event?: Event): void {

        this.door.toggleDoor(row, event);

    }

    doorRowTrackBy(_: number, node: ProductTreeNode): string {

        return node.key;

    }

    getDoorComponentName(item: ProductGroupCostItemDto): string {

        return this.door.getComponentName(item);

    }

    getDoorComponentPrice(

        parent: ProductRow,

        component: ProductGroupCostItemDto

    ): number | null {

        return this.door.getComponentPrice(parent, component);

    }

    getDoorComponentProfit(

        parent: ProductRow,

        component: ProductGroupCostItemDto

    ): number | null {

        return this.door.getComponentProfit(parent, component);

    }

    // ========================================
    // BOM MODAL
    // ========================================

    get bomVisible() { return this.bom.bomVisible; }

    get activeBomItems() { return this.bom.activeBomItems; }

    get activeBomTitle() { return this.bom.activeBomTitle; }

    get bomModalTotal() { return this.bom.bomModalTotal; }

    openBom(row: ProductRow, event?: Event): void {

        this.bom.openBom(row, event);

    }

    openDoorComponent(

        row: ProductRow,

        component: ProductGroupCostItemDto,

        event?: Event

    ): void {

        this.bom.openDoorComponent(row, component, event);

    }

    closeBom(): void {

        this.bom.closeBom();

    }

    // ========================================
    // ANALYSIS
    // ========================================

    get saleProfit() { return this.analysis.saleProfit; }

    get highestPart() { return this.analysis.highestPart; }

    get selectedParts() { return this.analysis.selectedParts; }

    get donutStyle() { return this.analysis.donutStyle; }

    getRowProfit(row: ProductRow): number | null {

        return this.analysis.getRowProfit(row);

    }

    money(value: number | null | undefined): string {

        return this.analysis.money(value);

    }

    pct(

        value: number | null | undefined,

        total: number | null | undefined

    ): string {

        return this.analysis.pct(value, total);

    }

    fraction(

        value: number | null | undefined,

        total: number | null | undefined

    ): number {

        return this.analysis.fraction(value, total);

    }

    // ========================================
    // INCLUDED TYPE
    // ========================================

    get includeSuspansiyon() {

        return this.included.includeSuspansiyon;

    }

    get includeFren() {

        return this.included.includeFren;

    }

    get selectedSuspansiyonTypeId() {

        return this.included.selectedSuspansiyonTypeId;

    }

    get selectedFrenTypeId() {

        return this.included.selectedFrenTypeId;

    }

    get suspansiyonTypes() { return this.included.suspansiyonTypes; }

    get frenTypes() { return this.included.frenTypes; }

    get selectedSuspansiyonTypeName() {

        return this.included.selectedSuspansiyonTypeName;

    }

    get selectedFrenTypeName() {

        return this.included.selectedFrenTypeName;

    }

    get includedTypeModalVisible() {

        return this.included.includedTypeModalVisible;

    }

    get includedTypeModalKind() {

        return this.included.includedTypeModalKind;

    }

    get includedTypeModalTitle() {

        return this.included.includedTypeModalTitle;

    }

    get filteredIncludedTypes() {

        return this.included.filteredIncludedTypes;

    }

    get includedTypeError() {

        return this.included.includedTypeError;

    }

    get loadingIncludedTypes() {

        return this.included.loadingIncludedTypes;

    }

    get pendingIncludedTypeId() {

        return this.included.pendingIncludedTypeId;

    }

    set pendingIncludedTypeId(value: number | null) {

        this.included.pendingIncludedTypeId = value;

    }

    get includedTypeSearch() {

        return this.included.includedTypeSearch;

    }

    set includedTypeSearch(value: string) {

        this.included.includedTypeSearch = value;

    }

    openIncludedTypeModal(type: IncludedType): Promise<void> {

        return this.included.openIncludedTypeModal(type);

    }

    closeIncludedTypeModal(): void {

        this.included.closeIncludedTypeModal();

    }

    reloadIncludedTypes(): void {

        this.included.reloadIncludedTypes();

    }

    onIncludedCostsChange(

        type: IncludedType,

        checked: boolean

    ): void {

        if (checked) {

            void this.included.openIncludedTypeModal(type);

            return;

        }

        this.included.removeIncludedType(type);

        void this.calculate();

    }

    applyIncludedTypeSelection(): void {

        const applied =
            this.included.applyIncludedTypeSelection();

        if (applied) {

            void this.calculate();

        }

    }

    // ========================================
    // EXPORT
    // ========================================

    exportCsv(): void {

        this.exporter.exportCsv();

    }

    printReport(): void {

        this.exporter.printReport();

    }

}

// ========================================
// COMMON PROVIDERS
// ========================================

export const MALIYET_HESABI_PROVIDERS = [

    MaliyetHesabiFacade,

    CostFormService,

    CostRequestService,

    CostCalculationService,

    CostResultService,

    DoorCostService,

    BomModalService,

    IncludedTypeService,

    CostAnalysisService,

    CostExportService

];