import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { ApiClientService } from './_api-client.service';
import { Paginate } from './models/Paginate';
import { CreateImalatFormuExcelQueryResponse, GrafikResult, ProjeType } from '../../domain/siparis-genel/siparis-genel-models';
import { environment } from '../../../environment';


export interface FiyatListesiQuery {
    page?: number;
    pageSize?: number;
    search?: string;
    projeType?: number;
}

@Injectable({
    providedIn: 'root'
})
export class FiyatListesiService {
    decode: any;
    loggedUserData: any;
    constructor(
        private apiService: ApiClientService,
        private http: HttpClient

    ) { }



    // async getAll(query: FiyatListesiQuery = {}, successCallBack?: (res: Paginate<any>) => void, errorCallBack?: (error: HttpErrorResponse) => void): Promise<Paginate<any>> {

    //     try {
    //         const params: string[] = [
    //             `Page=${query.page ?? 1}`,
    //             `PageSize=${query.pageSize ?? 100}`
    //         ];

    //         if (query.search) {
    //             params.push(`Search=${encodeURIComponent(query.search)}`);
    //         }
    //         if (query.projeType !== undefined) {
    //             params.push(`ProjeType=${query.projeType}`);
    //         }
    //         return await firstValueFrom(
    //             this.apiService.get<Paginate<any>>({
    //                 controller: 'FiyatListesis',
    //                 action: 'get-all',
    //                 queryString: params.join('&')
    //             })
    //         );

    //     } catch (error: any) {
    //         if (errorCallBack)
    //             errorCallBack(error);
    //         throw error;
    //     }
    // }

  async getAll(
    successCallBack?: (res: any[]) => void,
    errorCallBack?: (error: HttpErrorResponse) => void
  ) {
    try {

      const observable: Observable<any[]> = this.apiService.get({
        controller: 'ProductCosts',
        action: 'get-all',
      });

      const response = await firstValueFrom(observable);

      if (successCallBack) successCallBack(response);
      return response;

    } catch (error: any) {
      if (errorCallBack) errorCallBack(error);
      throw error;
    }
  }


   
  async getDashboard(
    successCallBack?: (res: any[]) => void,
    errorCallBack?: (error: HttpErrorResponse) => void
  ) {
    try {

      const observable: Observable<any[]> = this.apiService.get({
        controller: 'ProductCosts',
        action: 'dashboard',
      });

      const response = await firstValueFrom(observable);

      if (successCallBack) successCallBack(response);
      return response;

    } catch (error: any) {
      if (errorCallBack) errorCallBack(error);
      throw error;
    }
  }


  async getSalesList(
    successCallBack?: (res: any[]) => void,
    errorCallBack?: (error: HttpErrorResponse) => void
  ) {
    try {

      const observable: Observable<any[]> = this.apiService.get({
        controller: 'ProductCosts',
        action: 'product-sales-list',
      });

      const response = await firstValueFrom(observable);

      if (successCallBack) successCallBack(response);
      return response;

    } catch (error: any) {
      if (errorCallBack) errorCallBack(error);
      throw error;
    }
  }

  async getKpiCards(
    successCallBack?: (res: any[]) => void,
    errorCallBack?: (error: HttpErrorResponse) => void
  ) {
    try {

      const observable: Observable<any[]> = this.apiService.get({
        controller: 'ProductCosts',
        action: 'kapi-cards',
      });

      const response = await firstValueFrom(observable);

      if (successCallBack) successCallBack(response);
      return response;

    } catch (error: any) {
      if (errorCallBack) errorCallBack(error);
      throw error;
    }
  }

}





