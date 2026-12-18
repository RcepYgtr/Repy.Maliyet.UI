export type ProductGroup = 'Kabin' | 'Kapı' | 'Buton' | 'Süspansiyon' | 'Kasnak' | 'Makine Şasesi' | 'Motor' | 'Poliüretan Tampon' | 'Tekerlekli Paten' | 'Regülatör' | 'Ağırlık Şasesi' | 'Fren';
export type CostStatus = 'Hesaplandı' | 'Hesaplanıyor' | 'Eksik Veri';
export type SortField = 'code' | 'modelTip' | 'material' | 'labor' | 'overhead' | 'total' | 'price' | 'status' | 'direction';

export interface DimensionOption { id: string; capacity: number; width: number; depth: number; height: number; }
export interface DynamicColumn { field: 'direction'; title: string; }

export interface CalculateProductGroupCostRequest {
  productGroup: ProductGroup;
  doorCategory?: 'Floor' | 'Cabin' | null;
  capacity?: number | null;
  rayArasi?: number | null;
  width?: number | null;
  depth?: number | null;
  height?: number | null;
  doorWidth?: number | null;
  doorHeight?: number | null;
  floorCount?: number | null;
  brand?: string | null;
  series?: string | null;
  kasnakKonumu?: string | null;
  makineDairesiVarMi?: string | null;
  kasnakCap?: number | null;
  kuyuDerinligi?: number | null;
  kuyuGenisligi?: number | null;
  includeSuspansiyon?: boolean;
  includeFren?: boolean;
  suspansiyonTypeId?: number | null;
  frenTypeId?: number | null;
  kasnakSayisi?: string | null;
  panelSayisi?: string | null;

  yon?: string | null;

  kaplama?: string | null;

  kapiTipi?: string | null;

  fotoselVarmi?: string | null;

  machineCostPerHour?: number;
}

export interface ProductGroupCostItemDto {
  componentName: string;
  stockName: string;
  unitCode: string;
  quantity: number;
  amount: number;
  unitCost: number;
  total: number;
  isGroup?: boolean;
  items?: ProductGroupCostItemDto[];
  en?: string | number | null;
  boy?: string | number | null;
  length?: string | number | null;
  thickness?: number | null;
  stockGroupName?: string | null;
  materialCost?: number;
  laborCost?: number;

}

export interface ProductGroupCostRowDto {
  id: string;
  code: string;
  name: string;
  tip: string;
  model: string | null;
  materialCost: number;
  laborCost: number;
  overheadCost: number | null;
  totalCost: number | null;
  suggestedPrice: number | null;
  markupRate: number;
  status: CostStatus;
  warnings: string[];
  properties: Record<string, string>;
  items: ProductGroupCostItemDto[];
}

export interface CalculateProductGroupCostResponse {
  productGroup: string;
  productCount: number;
  items: ProductGroupCostRowDto[];
}

export interface CostPart { name: string; value: number; kind: 'material' | 'labor' | 'overhead'; }


export interface ProductRow {
  id: string;
  code: string;
  name: string; // Backend uyumluluğu için saklanır; tabloda gösterilmez.
  modelTip: string; // Tek görsel kolon.
  material: number;
  labor: number;
  overhead: number | null;
  total: number | null;
  price: number | null;
  markupRate: number;
  status: CostStatus;
  warnings: string[];
  properties: Record<string, string>;
  parts: CostPart[];
  bomItems: ProductGroupCostItemDto[];
}

export interface DoorRuleParameters {

    panelSayisi: string | null;

    yon: string | null;

    kaplama: string | null;

    kapiTipi: string | null;

    fotoselVarmi: string | null;

    machineCostPerHour: number;

}

export interface ProductTreeNode {

  key: string;
  row: ProductRow;
  child: ProductGroupCostItemDto | null;
  level: number;
  expandable: boolean;
  expanded: boolean;

}

export interface IncludedTypeOption {

  id: number;
  name: string;

}

export type IncludedType = 'suspansiyon' | 'fren';

export type BomGridRow = ProductGroupCostItemDto & {

  key: string;

  level: number;

  isGroup: boolean;

  isChild: boolean;

  expanded: boolean;

  foreignCost?: number | null;

  currencyType?: string | null;

  density?: number | null;

};
