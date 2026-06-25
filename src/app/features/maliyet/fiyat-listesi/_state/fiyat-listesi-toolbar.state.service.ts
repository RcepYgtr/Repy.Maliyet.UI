import { Injectable } from "@angular/core";
import { Subject } from "rxjs";
import { FiyatListesiToolbarState } from "./fiyat-listesi-toolbar.state";
import { TabService } from "../../../../../libs/shared/ui/tabs/tab.service";

@Injectable({ providedIn: 'root' })
export class FiyatListesiToolbarStateService {

    constructor(private tabService: TabService) { }

    ctx: FiyatListesiToolbarState = {
        pagination: {
            page: 1,
            pageSize: 100,
            totalPages: 1,
            totalCount: 0
        },
        tabActions: {},
        headerActions: {},
    };


  private refreshSource = new Subject<void>();
  refresh$ = this.refreshSource.asObservable();

  triggerRefresh() {
    this.refreshSource.next();
  }
}

