import { TableToolbar } from "../../../../../libs/shared/ui/toolbar/toolbar.models";
import { FiyatListesiToolbarState } from "../_state/fiyat-listesi-toolbar.state";



export class FiyatListesiDetailCreateToolbarFactory {

  static grid(ctx: FiyatListesiToolbarState): TableToolbar {
    return {
      left: [
       
        {
          type: 'button',
          key: 'add',
          icon: 'add.svg',
          title: 'Yeni',
          label: 'Stok Ekle',
          action: () => ctx.headerActions?.new?.()
        },
        
      ],
      right: [
       
      ]
    };
  }




}
