import { Component, ElementRef, EventEmitter, HostListener, Input, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GiderDagitimiService } from '../../../../../libs/core/api/gider-dagitimi.service';

@Component({
  selector: 'app-result-table',
  standalone: false,
  templateUrl: './result-table.component.html',
  styleUrl: './result-table.component.scss',
})
export class ResultTableComponent {
  @Input() items: any[] = [];
  @ViewChildren('editInput') editInputs!: QueryList<ElementRef<HTMLInputElement>>;
  @Output() rowSaved = new EventEmitter<void>();
  actions: any[] = [
    // {
    //   label: 'Geri Dön',
    //   icon: 'bi bi-arrow-left',
    //   variant: 'default',
    //   command: () => this.back()
    // },
    {
      label: "Filtrele",
      icon: 'bi bi-file-earmark-excel',
      variant: '',
      command: () => this.exportExcel()
    },
    // {
    //   label: 'Kaydet',
    //   icon: 'bi bi-file-earmark-pdf',
    //   variant: 'danger',
    //   command: () => this.exportPdf()
    // },
    // {
    //   label: 'Revizyon Oluştur',
    //   icon: 'bi bi-files',
    //   variant: 'default',
    //   command: () => this.createRevision()
    // },
    // {
    //   label: 'Kaydet ',
    //   icon: 'bi bi-check-lg',
    //   variant: 'primary',
    //   command: () => this.addStokItem()
    // }
  ];

  
  constructor(private giderDagitimService: GiderDagitimiService) {}

  exportExcel() { }
  exportPdf() { }
  addStokItem() { }

  formatMoney(value: number | null | undefined): string {

    value = value ?? 0;


    return value.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' ₺';

  }

  getTotalAmount(): number {

    if (!this.items?.length)
      return 0;

    return this.items.reduce(
      (sum, item) => sum + item.dagitilacakGider,
      0
    );
  }

  getTotalCiroOrani(): number {

    if (!this.items?.length)
      return 0;

    return this.items.reduce(
      (sum, item) => sum + item.ciroOrani,
      0
    );
  }

  editingCell: {
    row: number;
    field: string;
  } | null = null;
  private originalValues: any = {};
  startEdit(row: number, field: string, event: MouseEvent) {

    event.stopPropagation();

    this.editingCell = {
      row,
      field
    };
    // İlk kez bu satıra giriliyorsa değerleri sakla
    if (Object.keys(this.originalValues).length === 0) {

      this.originalValues = {

        id:this.items[row].id,
        satisAdedi: this.items[row].satisAdedi,

        birimSatisFiyati: this.items[row].birimSatisFiyati,

        calisanSayisi: this.items[row].calisanSayisi

      };

    }
    setTimeout(() => {

      this.editInputs.last?.nativeElement.focus();

      this.editInputs.last?.nativeElement.select();

    });

  }

  async stopEdit() {

    if (!this.editingCell)
      return;

    const row = this.editingCell.row;

    if (this.hasRowChanged(row)) {

      await this.saveRow(row);

    }

    this.originalValues = {};

    this.editingCell = null;

  }

  @HostListener('document:click')
  closeEditor() {

    this.stopEdit();

  }


  hasRowChanged(row: number): boolean {

    const item = this.items[row];


    return item.satisAdedi !== this.originalValues.satisAdedi||

     item.birimSatisFiyati !== this.originalValues.birimSatisFiyati  ||

     item.calisanSayisi !== this.originalValues.calisanSayisi ;

  }


  async saveRow(row: number) {

    const item = this.items[row];



    await this.giderDagitimService.update({
      id: item.id,
      satisAdedi: item.satisAdedi,
      birimSatisFiyati: item.birimSatisFiyati,
      calisanSayisi: item.calisanSayisi
    });


    this.rowSaved.emit();

  }
}
