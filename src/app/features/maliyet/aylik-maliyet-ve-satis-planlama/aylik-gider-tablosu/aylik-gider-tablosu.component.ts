import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  QueryList,
  ViewChildren
} from '@angular/core';

import {
  GiderDagitimiService
} from '../../../../../libs/core/api/gider-dagitimi.service';


// ======================================================
// GENEL GİDER MODEL
// ======================================================

export interface GenelGiderItem {

  id: number;

  ad: string;

  tutar: number;

}


// ======================================================
// ENERJİ GİDER MODEL
// ======================================================

export interface EnerjiGiderItem {

  id: number;

  kod?: string;

  ad: string;

  tutar: number;

  fabrikaTuru?: number | null;

}


// ======================================================
// EDIT TYPE
// ======================================================

type GiderEditType =
  'genel'
  |
  'enerji';


// ======================================================
// COMPONENT
// ======================================================

@Component({
  selector: 'app-aylik-gider-tablosu',
  standalone: false,
  templateUrl: './aylik-gider-tablosu.component.html',
  styleUrl: './aylik-gider-tablosu.component.scss'
})
export class AylikGiderTablosuComponent {


  // ====================================================
  // INPUT
  // ====================================================

  @Input()
  genelGiderler: GenelGiderItem[] =
    [];


  @Input()
  enerjiGiderleri: EnerjiGiderItem[] =
    [];


  // ====================================================
  // OUTPUT
  // ====================================================

  @Output()
  closed =
    new EventEmitter<void>();


  @Output()
  giderUpdated =
    new EventEmitter<void>();


  // ====================================================
  // INPUT REF
  // ====================================================

  @ViewChildren('editInput')
  editInputs!:
    QueryList<ElementRef<HTMLInputElement>>;


  // ====================================================
  // MODAL
  // ====================================================

  isModalOpen =
    false;


  // ====================================================
  // ARAMA
  // ====================================================

  searchText =
    '';


  // ====================================================
  // EDIT STATE
  // ====================================================

  editingCell: {

    type: GiderEditType;

    row: number;

  } | null =
    null;


  private originalValue:
    number | null =
    null;


  private isSaving =
    false;


  // ====================================================
  // CONSTRUCTOR
  // ====================================================

  constructor(
    private giderDagitimService:
      GiderDagitimiService
  ) {
  }


  // ====================================================
  // MODAL AÇ
  // ====================================================

  public openModal(): void {

    this.isModalOpen =
      true;

  }


  // ====================================================
  // MODAL KAPAT
  // ====================================================

  public closeModal(): void {

    if (
      this.isSaving
    ) {

      return;

    }


    this.editingCell =
      null;


    this.originalValue =
      null;


    this.isModalOpen =
      false;


    this.closed.emit();

  }


  // ====================================================
  // EDIT KONTROL
  // ====================================================

  isEditing(
    type: GiderEditType,
    row: number
  ): boolean {

    return (
      this.editingCell?.type === type
      &&
      this.editingCell?.row === row
    );

  }


  // ====================================================
  // EDIT BAŞLAT
  // ====================================================

  startEdit(
    type: GiderEditType,
    row: number,
    event: MouseEvent
  ): void {

    event.stopPropagation();


    const item =
      this.getItem(
        type,
        row
      );


    if (!item) {

      return;

    }


    this.editingCell =
    {
      type,
      row
    };


    this.originalValue =
      Number(
        item.tutar ?? 0
      );


    setTimeout(
      () => {

        const input =
          this.editInputs
            ?.last
            ?.nativeElement;


        if (!input) {

          return;

        }


        input.focus();

        input.select();

      },
      0
    );

  }


  // ====================================================
  // EDIT BİTİR
  // ====================================================

  async stopEdit():
    Promise<void> {

    if (
      !this.editingCell
      ||
      this.isSaving
    ) {

      return;

    }


    const edit =
      this.editingCell;


    const item =
      this.getItem(
        edit.type,
        edit.row
      );


    /*
     * Edit'i önce kapatıyoruz.
     *
     * Enter sonrası blur tetiklenirse
     * ikinci update gitmesin.
     */
    this.editingCell =
      null;


    if (!item) {

      this.originalValue =
        null;

      return;

    }


    const eskiTutar =
      Number(
        this.originalValue ?? 0
      );


    const yeniTutar =
      Number(
        item.tutar ?? 0
      );


    // Geçersiz değer
    if (
      !Number.isFinite(
        yeniTutar
      )
      ||
      yeniTutar < 0
    ) {

      item.tutar =
        eskiTutar;


      this.originalValue =
        null;

      return;

    }


    // Değişiklik yoksa API çağırma
    if (
      yeniTutar === eskiTutar
    ) {

      this.originalValue =
        null;

      return;

    }


    this.isSaving =
      true;


    try {

      await this.saveRow(
        edit.type,
        item
      );


      /*
       * Parent yeniden hesaplama
       * endpointini çağırabilir.
       */
      this.giderUpdated.emit();

    }
    catch (error) {

      /*
       * API hata verirse
       * eski tutarı geri yükle.
       */
      item.tutar =
        eskiTutar;


      console.error(
        'Gider güncellenemedi:',
        error
      );

    }
    finally {

      this.isSaving =
        false;


      this.originalValue =
        null;

    }

  }


  // ====================================================
  // DIŞARI TIKLAYINCA KAYDET
  // ====================================================

  @HostListener('document:click')
  closeEditor(): void {

    void this.stopEdit();

  }


  // ====================================================
  // ITEM GETİR
  // ====================================================

  private getItem(
    type: GiderEditType,
    row: number
  ):
    GenelGiderItem
    |
    EnerjiGiderItem
    |
    undefined {

    if (
      type === 'genel'
    ) {

      return this.genelGiderler[
        row
      ];

    }


    return this.enerjiGiderleri[
      row
    ];

  }


  // ====================================================
  // ROW SAVE
  // ====================================================

  private async saveRow(
    type: GiderEditType,
    item:
      GenelGiderItem
      |
      EnerjiGiderItem
  ): Promise<void> {

    // ==================================================
    // GENEL GİDER
    // ==================================================

    if (
      type === 'genel'
    ) {

      await this
        .giderDagitimService
        .updateGenelGider(
          {
            id:
              item.id,

            tutar:
              Number(
                item.tutar ?? 0
              )
          }
        );


      return;

    }


    // ==================================================
    // ENERJİ GİDER
    // ==================================================

    await this
      .giderDagitimService
      .updateEnerjiGider(
        {
          id:
            item.id,

          tutar:
            Number(
              item.tutar ?? 0
            )
        }
      );

  }


  // ====================================================
  // GENEL GİDER TOPLAM
  // ====================================================

  getTotalGenelGiderAmount():
    number {

    return (
      this.genelGiderler
      ??
      []
    )
      .reduce(
        (
          total,
          item
        ) =>
          total
          +
          Number(
            item.tutar ?? 0
          ),
        0
      );

  }


  // ====================================================
  // ENERJİ GİDER TOPLAM
  // ====================================================

  getTotalEnerjiGiderAmount():
    number {

    return (
      this.enerjiGiderleri
      ??
      []
    )
      .reduce(
        (
          total,
          item
        ) =>
          total
          +
          Number(
            item.tutar ?? 0
          ),
        0
      );

  }


  // ====================================================
  // TÜM GİDER TOPLAM
  // ====================================================

  getTotalGiderAmount():
    number {

    return (
      this.getTotalGenelGiderAmount()
      +
      this.getTotalEnerjiGiderAmount()
    );

  }


  // ====================================================
  // ARAMA
  // ====================================================

  get filteredGenelGiderler():
    GenelGiderItem[] {

    const search =
      this.searchText
        ?.toLocaleLowerCase(
          'tr-TR'
        )
        ?.trim();


    if (!search) {

      return this.genelGiderler;

    }


    return this.genelGiderler
      .filter(
        item =>
          item.ad
            ?.toLocaleLowerCase(
              'tr-TR'
            )
            .includes(
              search
            )
      );

  }


  get filteredEnerjiGiderleri():
    EnerjiGiderItem[] {

    const search =
      this.searchText
        ?.toLocaleLowerCase(
          'tr-TR'
        )
        ?.trim();


    if (!search) {

      return this.enerjiGiderleri;

    }


    return this.enerjiGiderleri
      .filter(
        item => {

          const ad =
            item.ad
              ?.toLocaleLowerCase(
                'tr-TR'
              )
              ??
              '';


          const kod =
            item.kod
              ?.toLocaleLowerCase(
                'tr-TR'
              )
              ??
              '';


          return (
            ad.includes(
              search
            )
            ||
            kod.includes(
              search
            )
          );

        }
      );

  }


  // ====================================================
  // ARAMA TEMİZLE
  // ====================================================

  clearSearch(): void {

    this.searchText =
      '';

  }


  // ====================================================
  // PARA FORMAT
  // ====================================================

  formatMoney(
    value:
      number
      |
      null
      |
      undefined
  ): string {

    const numericValue =
      Number(
        value ?? 0
      );


    if (
      !Number.isFinite(
        numericValue
      )
    ) {

      return '0,00 ₺';

    }


    return numericValue
      .toLocaleString(
        'tr-TR',
        {
          minimumFractionDigits:
            2,

          maximumFractionDigits:
            2
        }
      )
      +
      ' ₺';

  }

}