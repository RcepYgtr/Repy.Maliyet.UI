import { Component, ElementRef, HostListener, Input, QueryList, ViewChildren } from '@angular/core';
import { GiderDagitimiService } from '../../../../../libs/core/api/gider-dagitimi.service';

@Component({
  selector: 'app-enerji-gider-table',
  standalone: false,
  templateUrl: './enerji-gider-table.component.html',
  styleUrl: './enerji-gider-table.component.scss',
})
export class EnerjiGiderTableComponent {
  @Input() items: any[] = [];
  @ViewChildren('editInput') editInputs!: QueryList<ElementRef<HTMLInputElement>>;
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

  /**
   *
   */
  constructor(private giderDagitimService: GiderDagitimiService ) {
    
  }


  exportExcel() { }
  exportPdf() { }
  addStokItem() { }

  formatMoney(value: number): string {
    return value.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' ₺';
  }

getTotalAmount(): number {

  if (!this.items?.length)
    return 0;

  return this.items.reduce(
    (sum, item) => sum + Number(item.tutar || 0),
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

        tutar: this.items[row].tutar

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

    return item.tutar !== this.originalValues.tutar && item.id !== this.originalValues.id

  }


  async saveRow(row: number) {

    const item = this.items[row];
    this.giderDagitimService.updateGenelGider(
      {
        id: item.id,
        tutar: item.tutar

      }
    )


  }













}
