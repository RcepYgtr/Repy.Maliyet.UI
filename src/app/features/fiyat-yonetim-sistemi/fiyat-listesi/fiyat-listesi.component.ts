import { Component } from '@angular/core';



type BulkScope = | 'all' | 'filtered' | 'selected';
type BulkOperation = | 'increase' | 'discount' | 'update';
type ProductStatus = | 'Aktif' | 'Pasif' | 'Taslak' | 'Güncellendi';
export type TermUnit = | 'Day' | 'Month';


export interface TermPrice {

  id: number;

  /**
   * Peşin satırı mı?
   */
  isCash: boolean;

  /**
   * Kullanıcının belirlediği vade değeri.
   *
   * Örnek:
   * 30 Gün  => 30
   * 45 Gün  => 45
   * 2 Ay    => 2
   * 18 Ay   => 18
   */
  termValue: number;

  /**
   * Gün veya Ay
   */
  termUnit: TermUnit;

  /**
   * Peşin fiyat üzerine uygulanacak artış oranı.
   */
  rate: number;

  /**
   * Hesaplanmış satış fiyatı.
   */
  price: number;
}

export interface PriceProduct {

  id: number;

  stockCode: string;

  name: string;

  description: string;

  type: string;

  category: string;

  standardCost: number;


  /* ========================================================
     İÇ SATIŞ
  ======================================================== */

  cashPrice: number;

  /**
   * Ana tabloda göstermek istediğin
   * standart fiyat kolonları.
   *
   * İleride bunları da tamamen
   * product.terms üzerinden türetebiliriz.
   */
  price3Month: number;

  price6Month: number;

  price12Month: number;

  domesticDiscount: number;


  /* ========================================================
     DIŞ TİCARET
  ======================================================== */

  exportUsdPrice: number;

  exportEurPrice: number;

  exportTryPrice: number;

  exportDiscount: number;


  /* ========================================================
     LIFTGROSS
  ======================================================== */

  liftGrossOnlinePrice: number;

  liftGrossMarketPrice: number;

  liftGrossOnlineDiscount: number;

  liftGrossMarketDiscount: number;


  /* ========================================================
     MARJ
  ======================================================== */

  targetMargin: number;


  /* ========================================================
     UPDATE
  ======================================================== */

  updatedDate: string;

  updatedTime: string;

  updatedBy: string;

  status: ProductStatus;


  /* ========================================================
     VADELER
  ======================================================== */

  terms: TermPrice[];


  /**
  * Maliyetin son değiştiği tarih.
  * API'den ISO tarih gelmesini öneririm.
  */
  costUpdatedAt?: string;

  /**
   * Satış fiyatlarının en son kaydedildiği tarih.
   */
  priceUpdatedAt?: string;

  /**
   * Manuel taslak varsa.
   */
  hasDraftChanges?: boolean;

}

interface KpiCard {

  title: string;

  value: string;

  description: string;

  icon: string;

  change?: string;

}

interface SaveTermRequest {

  isCash: boolean;

  termValue: number;

  termUnit: TermUnit;

  rate: number;

}


interface SaveProductPricingRequest {

  productId: number;


  domestic: {

    discountRate: number;

    cashPrice: number;

    price3Month: number;

    price6Month: number;

    price12Month: number;

  };


  export: {

    discountRate: number;

    usdPrice: number;

    eurPrice: number;

    tryPrice: number;

  };


  liftGross: {

    onlinePrice: number;

    onlineDiscount: number;

    marketPrice: number;

    marketDiscount: number;

  };


  targetMargin: number;

  terms: SaveTermRequest[];

}


/* ==========================================================
   COMPONENT
========================================================== */

@Component({

  selector: 'app-fiyat-listesi',
  standalone: false,
  templateUrl: './fiyat-listesi.component.html',
  styleUrl: './fiyat-listesi.component.scss'

})
export class FiyatListesiComponent {


  /* ========================================================
     HEADER
  ======================================================== */

  globalSearch = '';

  currentUser = {

    initials: 'MK',

    name: 'Mehmet Kaya',

    role: 'Fiyat Yöneticisi'

  };

  exchangeRates = {

    usd: 49,

    eur: 55.6398

  };


  /* ========================================================
     BULK OPERATIONS
  ======================================================== */

  bulkScope: BulkScope = 'all';


  bulkOperation: BulkOperation = 'increase';


  bulkRate = 10;


  rounding = 10;


  applyDomestic = true;


  applyExport = true;


  applyLiftGrossOnline = true;

  applyLiftGrossMarket = true;


  selectedProductIds = new Set<number>();


  /* ========================================================
     FILTER
  ======================================================== */

  tableSearch = '';


  selectedCategory = '';


  selectedType = '';


  selectedStatus = '';


  /* ========================================================
     TREE
  ======================================================== */

  expandedProductIds = new Set<number>();
  //new Set<number>([2]); Başlangıçta 2 yi açık yapıyor

  selectedProduct?: PriceProduct;


  /* ========================================================
     SNAPSHOTS
  ======================================================== */

  productSnapshots = new Map<number, PriceProduct>();


  /* ========================================================
     KPI
  ======================================================== */

  get kpiCards():
    KpiCard[] {

    return [

      {
        title: 'Toplam Ürün',
        value: this.products.length.toString(),
        description: 'Fiyatı tanımlı ürün',
        icon: 'bi bi-box',
        change: '+12'
      },

      {
        title: 'Aktif Fiyat',
        value:
          this.products
            .filter(
              x =>
                x.status ===
                'Aktif'
            )
            .length
            .toString(),

        description: 'Aktif fiyatlanan ürün',
        icon: 'bi bi-database',
        change: '+8'
      },

      {
        title: 'Ortalama Kâr Marjı',
        value:
          '%' +
          this.average(

            this.products.map(

              x =>
                this.getDomesticMargin(
                  x
                )

            )

          )
            .toFixed(1)
            .replace('.', ','),

        description: 'Tüm ürünlerde',
        icon: 'bi bi-percent',
        change: '+2,1'
      },

      {
        title: 'Dış Ticaret Oranı',
        value: '%24,8',
        description: 'USD bazlı ürün',
        icon: 'bi bi-globe2',
        change: '+1,8'
      },

      {
        title: 'LiftGross Ürün',
        value: this.products.filter(x => x.liftGrossOnlinePrice > 0 || x.liftGrossMarketPrice > 0).length.toString(),
        description: 'Online/Market\'te aktif',
        icon: 'bi bi-shop',
        change: '+6'
      },

      {
        title: 'Fiyatı Güncellenen',
        value: '12',
        description: 'Son 7 günde güncellenen',
        icon: 'bi bi-arrow-repeat',
        change: '+2'
      }

    ];

  }


  /* ========================================================
     CATEGORY
  ======================================================== */

  get categories():
    string[] {

    return [

      ...new Set(this.products.map(x => x.category))

    ];

  }


  /* 
  ========================================================
     TYPES
  ======================================================== 
  */

  get productTypes(): string[] {

    return [...new Set(this.products.map(x => x.type))];

  }


  /* ========================================================
     FILTERED PRODUCTS
  ======================================================== */

  get filteredProducts(): PriceProduct[] {

    const search = this.tableSearch.trim().toLocaleLowerCase('tr-TR');


    return this.products.filter(

      product => {

        const matchesSearch = !search || product.stockCode.toLocaleLowerCase('tr-TR').includes(search) || product.name.toLocaleLowerCase('tr-TR').includes(search)
        const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
        const matchesType = !this.selectedType || product.type === this.selectedType;
        const matchesStatus = !this.selectedStatus || product.status === this.selectedStatus;


        return (matchesSearch && matchesCategory && matchesType && matchesStatus);

      }

    );

  }


  /* ========================================================
     SELECTED COUNT
  ======================================================== */

  get selectedCount(): number { return this.selectedProductIds.size; }


  /* ========================================================
     BULK SCOPE
  ======================================================== */

  setBulkScope(scope: BulkScope): void { this.bulkScope = scope; }


  /* ========================================================
     BULK OPERATION
  ======================================================== */

  setBulkOperation(operation: BulkOperation): void {

    this.bulkOperation =
      operation;

  }


  /* ========================================================
     BULK PREVIEW
  ======================================================== */

  previewBulkOperation(): void {

    const targets = this.getBulkTargetProducts();


  }


  /* ========================================================
     BULK APPLY
  ======================================================== */

  applyBulkOperation(): void {

    const targets = this.getBulkTargetProducts();


    targets.forEach(

      product => {


        if (this.bulkOperation === 'increase') {

          this.applyPercentage(
            product,
            this.bulkRate
          );

        }


        if (this.bulkOperation === 'discount') {

          this.applyPercentage(
            product,
            -this.bulkRate
          );

        }

      }

    );


  }


  /* ========================================================
     GET BULK TARGETS
  ======================================================== */

  private getBulkTargetProducts(): PriceProduct[] {

    switch (this.bulkScope) {

      case 'selected':

        return this.products.filter(product => this.selectedProductIds.has(product.id));


      case 'filtered':

        return this.filteredProducts;


      default:

        return this.products;

    }

  }


  /* ========================================================
     APPLY %
  ======================================================== */

  private applyPercentage(product: PriceProduct, rate: number): void {

    const multiplier = 1 + rate / 100;


    /* ==========================
       DOMESTIC
    ========================== */

    if (this.applyDomestic) {

      product.cashPrice = this.roundPrice(product.cashPrice * multiplier);


      /*
       * Ana tablodaki
       * standart 3/6/12 kolonları.
       */

      product.price3Month = this.roundPrice(product.price3Month * multiplier);


      product.price6Month = this.roundPrice(product.price6Month * multiplier);


      product.price12Month = this.roundPrice(product.price12Month * multiplier);


      /*
       * Esnek vadeler:
       * Peşin fiyat değiştiği için
       * bütün vadeleri oranlarından
       * tekrar hesaplıyoruz.
       */

      this.recalculateAllTerms(product);

    }


    /* ==========================
       EXPORT
    ========================== */

    if (this.applyExport) {
      product.exportUsdPrice = this.roundDecimal(product.exportUsdPrice * multiplier);
      product.exportEurPrice = this.roundDecimal(product.exportEurPrice * multiplier);
      product.exportTryPrice = this.roundPrice(product.exportTryPrice * multiplier);
    }


    /* ==========================
       LIFTGROSS ONLINE
    ========================== */

    if (this.applyLiftGrossOnline) {

      product.liftGrossOnlinePrice = this.roundPrice(product.liftGrossOnlinePrice * multiplier);

    }


    /* ==========================
       LIFTGROSS MARKET
    ========================== */

    if (
      this.applyLiftGrossMarket
    ) {

      product
        .liftGrossMarketPrice =
        this.roundPrice(

          product
            .liftGrossMarketPrice *
          multiplier

        );

    }

  }


  /* ========================================================
     ROUND PRICE
  ======================================================== */

  private roundPrice(
    value: number
  ): number {

    if (
      !this.rounding
    ) {

      return Math.round(
        value
      );

    }


    return (

      Math.round(

        value /
        this.rounding

      ) *

      this.rounding

    );

  }


  /* ========================================================
     ROUND DECIMAL
  ======================================================== */

  private roundDecimal(
    value: number
  ): number {

    return (

      Math.round(
        value * 100
      ) /

      100

    );

  }


  /* ========================================================
     TREE
  ======================================================== */

  toggleTree(product: PriceProduct, event?: MouseEvent): void {

    event?.stopPropagation();


    if (this.expandedProductIds.has(product.id)) {

      this.expandedProductIds.delete(product.id);
      return;

    }


    this.expandedProductIds.add(product.id);


    this.selectedProduct = product;


    /*
     * Tree açıldığı anda
     * orijinal durumunu tut.
     */

    this.productSnapshots.set(product.id, structuredClone(product));

  }


  /* ========================================================
     EXPANDED?
  ======================================================== */

  isExpanded(
    product: PriceProduct
  ): boolean {

    return this
      .expandedProductIds
      .has(
        product.id
      );

  }


  /* ========================================================
     SELECT PRODUCT
  ======================================================== */

  selectProduct(
    product: PriceProduct
  ): void {

    this.selectedProduct =
      product;

  }


  /* ========================================================
     PRODUCT SELECTION
  ======================================================== */

  toggleProductSelection(
    product: PriceProduct,
    event?: Event
  ): void {

    event?.stopPropagation();


    if (

      this
        .selectedProductIds
        .has(
          product.id
        )

    ) {

      this
        .selectedProductIds
        .delete(
          product.id
        );

    } else {

      this
        .selectedProductIds
        .add(
          product.id
        );

    }

  }


  isSelected(
    product: PriceProduct
  ): boolean {

    return this
      .selectedProductIds
      .has(
        product.id
      );

  }


  /* ========================================================
     TOGGLE ALL
  ======================================================== */

  toggleAllVisible():
    void {

    const allSelected =

      this
        .filteredProducts
        .every(

          product =>

            this
              .selectedProductIds
              .has(
                product.id
              )

        );


    if (
      allSelected
    ) {

      this
        .filteredProducts
        .forEach(

          product =>

            this
              .selectedProductIds
              .delete(
                product.id
              )

        );

    } else {

      this
        .filteredProducts
        .forEach(

          product =>

            this
              .selectedProductIds
              .add(
                product.id
              )

        );

    }

  }


  /* ========================================================
     TERMS - ADD
  ======================================================== */

  addTerm(
    product: PriceProduct
  ): void {

    /*
     * Artık +3 ay mantığı YOK.
     *
     * Kullanıcı istediği vade değerini
     * ve birimini kendisi girer.
     */

    product.terms.push({

      id:
        Date.now(),

      isCash:
        false,

      /*
       * Varsayılan sadece başlangıç için.
       * Kullanıcı bunu değiştirecek.
       */
      termValue:
        1,

      termUnit:
        'Month',

      rate:
        0,

      price:
        product.cashPrice

    });

  }


  /* ========================================================
     TERMS - REMOVE
  ======================================================== */

  removeTerm(
    product: PriceProduct,
    termId: number
  ): void {

    const term =
      product.terms.find(

        x =>
          x.id ===
          termId

      );


    /*
     * Peşin silinemez.
     */
    if (
      term?.isCash
    ) {

      return;

    }


    product.terms =
      product.terms.filter(

        x =>
          x.id !==
          termId

      );

  }


  /* ========================================================
     TERM PRICE
  ======================================================== */

  updateTermPrice(
    product: PriceProduct,
    term: TermPrice
  ): void {

    /*
     * Peşin satırı her zaman
     * cashPrice'a eşittir.
     */

    if (
      term.isCash
    ) {

      term.rate =
        0;

      term.price =
        product.cashPrice;

      return;

    }


    /*
     * Negatif oran engellenebilir.
     */

    if (
      term.rate < 0
    ) {

      term.rate =
        0;

    }


    term.price =
      this.roundPrice(

        product.cashPrice *

        (
          1 +
          term.rate / 100
        )

      );

  }


  /* ========================================================
     RECALCULATE ALL TERMS
  ======================================================== */

  recalculateAllTerms(
    product: PriceProduct
  ): void {

    product.terms.forEach(

      term =>

        this.updateTermPrice(
          product,
          term
        )

    );

  }


  /* ========================================================
     CASH PRICE CHANGE
  ======================================================== */

  onCashPriceChanged(
    product: PriceProduct
  ): void {

    if (
      product.cashPrice < 0
    ) {

      product.cashPrice =
        0;

    }


    this.recalculateAllTerms(
      product
    );

  }


  /* ========================================================
     TERM VALUE CHANGE
  ======================================================== */

  onTermValueChanged(
    term: TermPrice
  ): void {

    if (
      term.isCash
    ) {

      term.termValue =
        0;

      return;

    }


    if (
      term.termValue < 1
    ) {

      term.termValue =
        1;

    }

  }


  /* ========================================================
     TERM UNIT CHANGE
  ======================================================== */

  onTermUnitChanged(
    term: TermPrice
  ): void {

    if (
      term.isCash
    ) {

      return;

    }


    /*
     * Burada istersen Gün -> Ay
     * geçişlerinde başka validasyon
     * yapabilirsin.
     */

  }


  /* ========================================================
     TERM LABEL
  ======================================================== */

  getTermLabel(
    term: TermPrice
  ): string {

    if (
      term.isCash
    ) {

      return 'Peşin';

    }


    if (
      term.termUnit ===
      'Day'
    ) {

      return `${term.termValue} Gün`;

    }


    return `${term.termValue} Ay`;

  }


  /* ========================================================
     SORT VALUE
  ======================================================== */

  getTermSortValue(
    term: TermPrice
  ): number {

    if (
      term.isCash
    ) {

      return 0;

    }


    /*
     * Sadece sıralama için
     * 1 ay ≈ 30 gün kabul ediyoruz.
     *
     * Gerçek vade tarihi hesabında
     * bunu kullanmamalısın.
     */

    if (
      term.termUnit ===
      'Day'
    ) {

      return term.termValue;

    }


    return (
      term.termValue *
      30
    );

  }


  /* ========================================================
     SORTED TERMS
  ======================================================== */

  getSortedTerms(
    product: PriceProduct
  ): TermPrice[] {

    return [

      ...product.terms

    ].sort(

      (
        a,
        b
      ) =>

        this.getTermSortValue(
          a
        ) -

        this.getTermSortValue(
          b
        )

    );

  }


  /* ========================================================
     DISCOUNTED PRICE
  ======================================================== */

  getDiscountedPrice(
    price: number,
    discount: number
  ): number {

    return (

      price *

      (
        1 -
        discount / 100
      )

    );

  }


  /* ========================================================
     MARGIN
  ======================================================== */

  calculateMargin(
    cost: number,
    salePrice: number
  ): number {

    if (
      !salePrice ||
      salePrice <= 0
    ) {

      return 0;

    }


    return (

      (
        salePrice -
        cost
      ) /

      salePrice

    ) * 100;

  }


  /* ========================================================
     DOMESTIC NET
  ======================================================== */

  getDomesticNet(
    product: PriceProduct
  ): number {

    return this
      .getDiscountedPrice(

        product.cashPrice,

        product.domesticDiscount

      );

  }


  /* ========================================================
     DOMESTIC MARGIN
  ======================================================== */

  getDomesticMargin(
    product: PriceProduct
  ): number {

    return this.calculateMargin(

      product.standardCost,

      this.getDomesticNet(
        product
      )

    );

  }


  /* ========================================================
     LIFTGROSS ONLINE NET
  ======================================================== */

  getLiftGrossOnlineNet(
    product: PriceProduct
  ): number {

    return this
      .getDiscountedPrice(

        product
          .liftGrossOnlinePrice,

        product
          .liftGrossOnlineDiscount

      );

  }


  /* ========================================================
     LIFTGROSS MARKET NET
  ======================================================== */

  getLiftGrossMarketNet(
    product: PriceProduct
  ): number {

    return this
      .getDiscountedPrice(

        product
          .liftGrossMarketPrice,

        product
          .liftGrossMarketDiscount

      );

  }


  /* ========================================================
     ONLINE MARGIN
  ======================================================== */

  getLiftGrossOnlineMargin(
    product: PriceProduct
  ): number {

    return this.calculateMargin(

      product.standardCost,

      this.getLiftGrossOnlineNet(
        product
      )

    );

  }


  /* ========================================================
     MARKET MARGIN
  ======================================================== */

  getLiftGrossMarketMargin(
    product: PriceProduct
  ): number {

    return this.calculateMargin(

      product.standardCost,

      this.getLiftGrossMarketNet(
        product
      )

    );

  }


  /* ========================================================
     EXPORT USD MARGIN
  ======================================================== */

  getExportUsdMargin(
    product: PriceProduct
  ): number {

    const tryPrice =

      product.exportUsdPrice *

      this.exchangeRates.usd;


    const net =

      this.getDiscountedPrice(

        tryPrice,

        product.exportDiscount

      );


    return this.calculateMargin(

      product.standardCost,

      net

    );

  }


  /* ========================================================
     MONEY
  ======================================================== */

  money(
    value: number
  ): string {

    return (

      new Intl.NumberFormat(

        'tr-TR',

        {
          maximumFractionDigits:
            0
        }

      ).format(
        value ?? 0
      ) +

      ' TL'

    );

  }


  /* ========================================================
     USD
  ======================================================== */

  usd(
    value: number
  ): string {

    return (

      new Intl.NumberFormat(

        'tr-TR',

        {
          maximumFractionDigits:
            0
        }

      ).format(
        value ?? 0
      ) +

      ' $'

    );

  }


  /* ========================================================
     EUR
  ======================================================== */

  eur(
    value: number
  ): string {

    return (

      new Intl.NumberFormat(

        'tr-TR',

        {
          maximumFractionDigits:
            0
        }

      ).format(
        value ?? 0
      ) +

      ' €'

    );

  }


  /* ========================================================
     %
  ======================================================== */

  percentage(
    value: number
  ): string {

    return (

      '%' +

      (
        value ?? 0
      )
        .toFixed(1)
        .replace(
          '.',
          ','
        )

    );

  }


  /* ========================================================
     AVERAGE
  ======================================================== */

  private average(
    values: number[]
  ): number {

    if (
      !values.length
    ) {

      return 0;

    }


    return (

      values.reduce(

        (
          sum,
          value
        ) =>

          sum +
          value,

        0

      ) /

      values.length

    );

  }


  /* ========================================================
     COPY
  ======================================================== */

  copyProduct(
    product: PriceProduct
  ): void {

    console.log(
      'Ürün kopyalandı',
      product
    );

  }


  /* ========================================================
     HISTORY
  ======================================================== */

  showPriceHistory(
    product: PriceProduct
  ): void {

    console.log(
      'Fiyat geçmişi',
      product
    );

  }


  /* ========================================================
     UNSAVED CHANGES
  ======================================================== */

  hasUnsavedChanges(
    product: PriceProduct
  ): boolean {

    const snapshot =
      this
        .productSnapshots
        .get(
          product.id
        );


    if (
      !snapshot
    ) {

      return false;

    }


    return (

      JSON.stringify(
        snapshot
      ) !==

      JSON.stringify(
        product
      )

    );

  }


  /* ========================================================
     CANCEL
  ======================================================== */

  cancelChanges(
    product: PriceProduct
  ): void {

    const snapshot =
      this
        .productSnapshots
        .get(
          product.id
        );


    if (
      !snapshot
    ) {

      return;

    }


    const index =
      this.products.findIndex(

        x =>
          x.id ===
          product.id

      );


    if (
      index === -1
    ) {

      return;

    }


    const restored =
      structuredClone(
        snapshot
      );


    this.products[
      index
    ] = restored;


    if (

      this.selectedProduct?.id ===
      product.id

    ) {

      this.selectedProduct =
        restored;

    }

  }


  /* ========================================================
     SAVE
  ======================================================== */

  saveChanges(
    product: PriceProduct
  ): void {

    const request:
      SaveProductPricingRequest = {


      /* ========================
         PRODUCT
      ======================== */

      productId:
        product.id,


      /* ========================
         DOMESTIC
      ======================== */

      domestic: {

        discountRate:
          product.domesticDiscount,

        cashPrice:
          product.cashPrice,

        price3Month:
          product.price3Month,

        price6Month:
          product.price6Month,

        price12Month:
          product.price12Month

      },


      /* ========================
         EXPORT
      ======================== */

      export: {

        discountRate:
          product.exportDiscount,

        usdPrice:
          product.exportUsdPrice,

        eurPrice:
          product.exportEurPrice,

        tryPrice:
          product.exportTryPrice

      },


      /* ========================
         LIFTGROSS
      ======================== */

      liftGross: {

        onlinePrice:
          product
            .liftGrossOnlinePrice,

        onlineDiscount:
          product
            .liftGrossOnlineDiscount,

        marketPrice:
          product
            .liftGrossMarketPrice,

        marketDiscount:
          product
            .liftGrossMarketDiscount

      },


      /* ========================
         MARGIN
      ======================== */

      targetMargin:
        product.targetMargin,


      /* ========================
         TERMS
      ======================== */

      terms:

        product.terms.map(

          term => ({

            isCash:
              term.isCash,

            termValue:
              term.termValue,

            termUnit:
              term.termUnit,

            rate:
              term.rate

          })

        )

    };


    console.log(
      'SAVE REQUEST',
      request
    );


    /*
     * API bağlandığında:
     *
     *
     * this.pricingService
     *   .updateProductPricing(request)
     *   .subscribe({
     *
     *     next: () => {
     *
     *       this.afterProductSaved(
     *         product
     *       );
     *
     *     }
     *
     *   });
     */


    /*
     * Fake save
     */
    this.afterProductSaved(
      product
    );

  }


  /* ========================================================
     AFTER SAVE
  ======================================================== */

  private afterProductSaved(
    product: PriceProduct
  ): void {

    const now =
      new Date();


    product.updatedDate =
      now.toLocaleDateString(
        'tr-TR'
      );


    product.updatedTime =
      now.toLocaleTimeString(

        'tr-TR',

        {
          hour:
            '2-digit',

          minute:
            '2-digit'
        }

      );


    product.updatedBy =
      this.currentUser.name;


    /*
     * Yeni durum artık snapshot oluyor.
     */

    this.productSnapshots.set(

      product.id,

      structuredClone(
        product
      )

    );


    console.log(
      'Ürün başarıyla kaydedildi'
    );

  }


  /* ========================================================
     PRODUCTS
  ======================================================== */

  products:
    PriceProduct[] = [


      /* ======================================================
         PRODUCT 1
      ====================================================== */

      {

        id:
          1,

        stockCode:
          'LP-KBN-001',

        name:
          'Kabin Premium',

        description:
          '630 kg - 8 Kişi',

        type:
          'Kabin',

        category:
          'Kabin Sistemleri',

        standardCost:
          145000,


        cashPrice:
          220000,

        price3Month:
          228800,

        price6Month:
          237600,

        price12Month:
          250800,

        domesticDiscount:
          5,


        exportUsdPrice:
          4650,

        exportEurPrice:
          4280,

        exportTryPrice:
          155000,

        exportDiscount:
          3,


        liftGrossOnlinePrice:
          223000,

        liftGrossMarketPrice:
          215000,

        liftGrossOnlineDiscount:
          5,

        liftGrossMarketDiscount:
          7,


        targetMargin:
          28,

        costUpdatedAt:
          '2025-09-28T10:15:00',

        priceUpdatedAt:
          '2021-10-02T08:40:00',

        hasDraftChanges:
          false,


        updatedDate:
          '12.06.2024',

        updatedTime:
          '14:30',

        updatedBy:
          'Mehmet Kaya',

        status:
          'Aktif',


        terms: [

          /* PEŞİN */

          {

            id:
              11,

            isCash:
              true,

            termValue:
              0,

            termUnit:
              'Day',

            rate:
              0,

            price:
              220000

          },


          /* 30 GÜN */

          {

            id:
              12,

            isCash:
              false,

            termValue:
              30,

            termUnit:
              'Day',

            rate:
              2,

            price:
              224400

          },


          /* 45 GÜN */

          {

            id:
              13,

            isCash:
              false,

            termValue:
              45,

            termUnit:
              'Day',

            rate:
              3,

            price:
              226600

          },


          /* 2 AY */

          {

            id:
              14,

            isCash:
              false,

            termValue:
              2,

            termUnit:
              'Month',

            rate:
              4,

            price:
              228800

          },


          /* 6 AY */

          {

            id:
              15,

            isCash:
              false,

            termValue:
              6,

            termUnit:
              'Month',

            rate:
              8,

            price:
              237600

          },


          /* 12 AY */

          {

            id:
              16,

            isCash:
              false,

            termValue:
              12,

            termUnit:
              'Month',

            rate:
              14,

            price:
              250800

          }

        ]

      },


      /* ======================================================
         PRODUCT 2
      ====================================================== */

      {

        id:
          2,

        stockCode:
          'LP-STD-002',

        name:
          'Kabin Standart',

        description:
          '450 kg - 6 Kişi',

        type:
          'Kabin',

        category:
          'Kabin Sistemleri',

        standardCost:
          82000,


        cashPrice:
          110000,

        price3Month:
          121000,

        price6Month:
          132000,

        price12Month:
          154000,

        domesticDiscount:
          8,


        exportUsdPrice:
          3750,

        exportEurPrice:
          3450,

        exportTryPrice:
          125000,

        exportDiscount:
          4,


        liftGrossOnlinePrice:
          175000,

        liftGrossMarketPrice:
          168000,

        liftGrossOnlineDiscount:
          5,

        liftGrossMarketDiscount:
          7,


        targetMargin:
          28,
        costUpdatedAt:
          '2021-09-28T10:15:00',

        priceUpdatedAt:
          '2021-10-02T08:40:00',

        hasDraftChanges:
          false,

        updatedDate:
          '11.06.2024',

        updatedTime:
          '10:22',

        updatedBy:
          'Ayşe Demir',

        status:
          'Aktif',


        terms: [

          {

            id:
              21,

            isCash:
              true,

            termValue:
              0,

            termUnit:
              'Day',

            rate:
              0,

            price:
              110000

          },

          {

            id:
              22,

            isCash:
              false,

            termValue:
              30,

            termUnit:
              'Day',

            rate:
              3,

            price:
              113300

          },

          {

            id:
              23,

            isCash:
              false,

            termValue:
              60,

            termUnit:
              'Day',

            rate:
              5,

            price:
              115500

          },

          {

            id:
              24,

            isCash:
              false,

            termValue:
              3,

            termUnit:
              'Month',

            rate:
              10,

            price:
              121000

          },

          {

            id:
              25,

            isCash:
              false,

            termValue:
              6,

            termUnit:
              'Month',

            rate:
              20,

            price:
              132000

          },

          {

            id:
              26,

            isCash:
              false,

            termValue:
              12,

            termUnit:
              'Month',

            rate:
              40,

            price:
              154000

          }

        ]

      },


      /* ======================================================
         PRODUCT 3
      ====================================================== */

      {

        id:
          3,

        stockCode:
          'LP-KPT-003',

        name:
          'Panoramik Kabin',

        description:
          '2 Panel - Merkezi',

        type:
          'Kabin',

        category:
          'Kabin Sistemleri',

        standardCost:
          52000,


        cashPrice:
          70000,

        price3Month:
          77200,

        price6Month:
          82400,

        price12Month:
          98300,

        domesticDiscount:
          6,


        exportUsdPrice:
          1950,

        exportEurPrice:
          1750,

        exportTryPrice:
          58000,

        exportDiscount:
          2,


        liftGrossOnlinePrice:
          82000,

        liftGrossMarketPrice:
          78000,

        liftGrossOnlineDiscount:
          5,

        liftGrossMarketDiscount:
          6,


        targetMargin:
          27,


        updatedDate:
          '10.06.2024',

        updatedTime:
          '09:45',

        updatedBy:
          'Selin Kara',

        status:
          'Aktif',


        terms: [

          {

            id:
              31,

            isCash:
              true,

            termValue:
              0,

            termUnit:
              'Day',

            rate:
              0,

            price:
              70000

          },

          {

            id:
              32,

            isCash:
              false,

            termValue:
              45,

            termUnit:
              'Day',

            rate:
              3,

            price:
              72100

          },

          {

            id:
              33,

            isCash:
              false,

            termValue:
              3,

            termUnit:
              'Month',

            rate:
              10.3,

            price:
              77200

          }

        ]

      },


      /* ======================================================
         PRODUCT 4
      ====================================================== */

      {

        id:
          4,

        stockCode:
          'LP-UKM-004',

        name:
          'Kumanda Panosu',

        description:
          'Ardışık - Dış Ortam',

        type:
          'Elektrik',

        category:
          'Elektrik',

        standardCost:
          38000,


        cashPrice:
          41000,

        price3Month:
          44800,

        price6Month:
          45600,

        price12Month:
          53200,

        domesticDiscount:
          5,


        exportUsdPrice:
          1200,

        exportEurPrice:
          1100,

        exportTryPrice:
          40000,

        exportDiscount:
          3,


        liftGrossOnlinePrice:
          59000,

        liftGrossMarketPrice:
          56000,

        liftGrossOnlineDiscount:
          4,

        liftGrossMarketDiscount:
          5,


        targetMargin:
          26,


        updatedDate:
          '08.06.2024',

        updatedTime:
          '11:20',

        updatedBy:
          'Mehmet Kaya',

        status:
          'Aktif',


        terms: [

          {

            id:
              41,

            isCash:
              true,

            termValue:
              0,

            termUnit:
              'Day',

            rate:
              0,

            price:
              41000

          }

        ]

      },


      /* ======================================================
         PRODUCT 5
      ====================================================== */

      {

        id:
          5,

        stockCode:
          'LP-MTR-005',

        name:
          'Asansör Motoru',

        description:
          '5.5 kW - Senkron',

        type:
          'Motor',

        category:
          'Mekanik',

        standardCost:
          33000,


        cashPrice:
          42000,

        price3Month:
          43600,

        price6Month:
          47200,

        price12Month:
          58300,

        domesticDiscount:
          5,


        exportUsdPrice:
          1380,

        exportEurPrice:
          1460,

        exportTryPrice:
          18000,

        exportDiscount:
          3,


        liftGrossOnlinePrice:
          43000,

        liftGrossMarketPrice:
          46000,

        liftGrossOnlineDiscount:
          5,

        liftGrossMarketDiscount:
          5,


        targetMargin:
          25,

        costUpdatedAt:
          '2025-09-28T10:15:00',

        priceUpdatedAt:
          '2021-10-02T08:40:00',

        hasDraftChanges:
          false,
        updatedDate:
          '05.06.2024',

        updatedTime:
          '16:55',

        updatedBy:
          'Ayşe Demir',

        status:
          'Aktif',


        terms: [

          {

            id:
              51,

            isCash:
              true,

            termValue:
              0,

            termUnit:
              'Day',

            rate:
              0,

            price:
              42000

          }

        ]

      }

    ];


  /* ========================================================
     CONSTRUCTOR
  ======================================================== */

  constructor() {

    // this.selectedProduct =
    //   this.products[1];


    // this
    //   .selectedProductIds
    //   .add(
    //     this.products[1].id
    //   );


    /*
     * Sayfa ilk açıldığında
     * açık olan ürünün snapshot'ını
     * da oluştur.
     */

    // this.productSnapshots.set(

    //   this.products[0].id,

    //   structuredClone(
    //     this.products[0]
    //   )

    // );


    if (this.products.length > 0) {

      this.selectedProduct =
        this.products[0]; //index veriyoruz

    }

  }


  priceFreshnessDayLimit = 30;
  getPriceFreshness(
    product: PriceProduct
  ): any {

    if (product.hasDraftChanges) {
      return 'draft';
    }

    const costDate =
      new Date(product.costUpdatedAt);

    const priceDate =
      new Date(product.priceUpdatedAt);


    // Maliyet satış fiyatından sonra değişmiş.
    if (costDate > priceDate) {
      return 'needs-update';
    }


    const now =
      new Date();

    const diffMs =
      now.getTime() -
      priceDate.getTime();

    const diffDays =
      diffMs /
      (1000 * 60 * 60 * 24);


    // Örneğin 30 günden eski fiyat.
    if (diffDays > 30) {
      return 'old';
    }


    return 'current';
  }

  getPriceFreshnessLabel(
    product: PriceProduct
  ): string {

    switch (
    this.getPriceFreshness(product)
    ) {

      case 'current':
        return 'Güncel';

      case 'needs-update':
        return 'Güncelleme Gerekli';

      case 'old':
        return 'Eski Fiyat';

      case 'draft':
        return 'Taslak Değişiklik';

      default:
        return '-';
    }
  }
  getPriceFreshnessDescription(
    product: PriceProduct
  ): string {

    switch (
    this.getPriceFreshness(product)
    ) {

      case 'current':

        return 'Satış fiyatı güncel maliyete göre kaydedilmiş.';


      case 'needs-update':

        return 'Ürünün maliyeti satış fiyatından sonra değişti.';


      case 'old':

        return 'Satış fiyatı uzun süredir güncellenmemiş.';


      case 'draft':

        return 'Kaydedilmemiş fiyat değişiklikleri bulunuyor.';


      default:

        return '';
    }
  }








  /* ==========================================================
   PRODUCT ACTIONS
========================================================== */

  createProduct(): void {

    console.log('Yeni ürün ekranı açılacak');

    // Router kullanıyorsan örnek:
    // this.router.navigate(['/fiyat-yonetimi/yeni-urun']);

  }


  /* ==========================================================
     EXCEL IMPORT
  ========================================================== */

  importExcel(
    event: Event
  ): void {

    const input =
      event.target as HTMLInputElement;

    const file =
      input.files?.[0];


    if (!file) {
      return;
    }


    console.log(
      'Excel içe aktar:',
      file
    );


    /*
     * API bağlandığında:
     *
     * const formData =
     *   new FormData();
     *
     * formData.append(
     *   'file',
     *   file
     * );
     *
     * this.priceService
     *   .importExcel(formData)
     *   .subscribe(...);
     */


    // Aynı dosyayı tekrar seçebilsin.
    input.value = '';

  }


  /* ==========================================================
     EXCEL EXPORT
  ========================================================== */

  exportExcel(): void {

    console.log(
      'Excel dışa aktar'
    );


    /*
     * API bağlandığında örnek:
     *
     * this.priceService
     *   .exportExcel()
     *   .subscribe(blob => {
     *
     *     const url =
     *       URL.createObjectURL(blob);
     *
     *     const a =
     *       document.createElement('a');
     *
     *     a.href = url;
     *
     *     a.download =
     *       'urun-fiyat-listesi.xlsx';
     *
     *     a.click();
     *
     *     URL.revokeObjectURL(url);
     *
     *   });
     */

  }

}