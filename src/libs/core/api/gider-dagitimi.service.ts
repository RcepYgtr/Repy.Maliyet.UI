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
export class GiderDagitimiService {
    decode: any;
    loggedUserData: any;
    constructor(
        private apiService: ApiClientService,
        private http: HttpClient

    ) { }



    async getAll(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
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


    async getGiderHavuzlari(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
                action: 'gider-havuzlari',
            });

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);
            return response;

        } catch (error: any) {
            if (errorCallBack) errorCallBack(error);
            throw error;
        }
    }
    async getGrupBazliDagitim(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
                action: 'grup-bazli-dagitim',
            });

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);
            return response;

        } catch (error: any) {
            if (errorCallBack) errorCallBack(error);
            throw error;
        }
    }


    async getKpiCards(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
                action: 'kpi-cards',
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





