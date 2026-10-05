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


    // ---------------------------
    // UPDATE
    // ---------------------------
    async update(update: any, successCallBack?: () => void, errorCallback?: (errorMessage: HttpErrorResponse) => void) {

        const observable = await this.apiService.put({
            controller: "GiderDagitimis",
            action: "update",

        }, update)
        const promiseData = firstValueFrom(observable);
        promiseData.then(successCallBack).catch(errorCallback);
        return await promiseData;
    }

    // ---------------------------
    // UPDATE
    // ---------------------------
    async updateGenelGider(update: any, successCallBack?: () => void, errorCallback?: (errorMessage: HttpErrorResponse) => void) {

        const observable = await this.apiService.put({
            controller: "GiderDagitimis",
            action: "update-genel-gider",

        }, update)
        const promiseData = firstValueFrom(observable);
        promiseData.then(successCallBack).catch(errorCallback);
        return await promiseData;
    }

    // ---------------------------
    // UPDATE
    // ---------------------------
    async updateEnerjiGider(update: any, successCallBack?: () => void, errorCallback?: (errorMessage: HttpErrorResponse) => void) {

        const observable = await this.apiService.put({
            controller: "GiderDagitimis",
            action: "update-enerji-gider",

        }, update)
        const promiseData = firstValueFrom(observable);
        promiseData.then(successCallBack).catch(errorCallback);
        return await promiseData;
    }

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

    async getAllGiderler(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
                action: 'get-all-giderler',
            });

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);
            return response;

        } catch (error: any) {
            if (errorCallBack) errorCallBack(error);
            throw error;
        }
    }

    async getGiderKpiCard(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {

            const observable: Observable<any[]> = this.apiService.get({
                controller: 'GiderDagitimis',
                action: 'get-gider-kpi-card',
            });

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);
            return response;

        } catch (error: any) {
            if (errorCallBack) errorCallBack(error);
            throw error;
        }
    }

    async getGiderDagilimlari(
        body: any,
        successCallBack?: (res: any) => void,
        errorCallBack?: (error: HttpErrorResponse) => void) {

        try {

            const observable = this.apiService.post({
                controller: 'GiderDagitimis',
                action: 'get-gider-dagilimlari'
            }, body);

            const response = await firstValueFrom(observable);

            if (successCallBack)
                successCallBack(response);

            return response;

        }
        catch (error: any) {

            if (errorCallBack)
                errorCallBack(error);

            throw error;
        }

    }










    // ---------------------------
    // PLAN VE KARLILIK
    // ---------------------------
    async getPlanVeKarlilik(body: any, successCallBack?: (res: any) => void, errorCallBack?: (error: HttpErrorResponse) => void
    ) {
        try {

            const observable = this.apiService.post({
                controller: 'GiderDagitimis',
                action: 'plan-ve-karlilik'
            }, body);

            const response = await firstValueFrom(observable);

            if (successCallBack) {
                successCallBack(response);
            }

            return response;

        } catch (error: any) {

            if (errorCallBack) {
                errorCallBack(error);
            }

            throw error;
        }
    }







}





