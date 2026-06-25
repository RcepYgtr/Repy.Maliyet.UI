import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { ApiClientService } from '../_api-client.service';



@Injectable({
    providedIn: 'root'
})
export class ButonBomService {
    decode: any;
    loggedUserData: any;
    constructor(
        private apiService: ApiClientService,
        private http: HttpClient

    ) { }



    async getAll(successCallBack?: (res: any[]) => void, errorCallBack?: (error: HttpErrorResponse) => void) {
        try {
            const observable: Observable<any[]> = this.apiService.get({
                controller: 'ButonBoms',
                action: 'get-all'
            });

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);
            return response;

        } catch (error: any) {
            if (errorCallBack) errorCallBack(error);
            throw error;
        }
    }


    // ---------------------------
    // CREATE
    // ---------------------------

    async create(body: any, successCallBack?: (res: any) => void, errorCallback?: (error: HttpErrorResponse) => void) {
        try {
            const observable = this.apiService.post(
                {
                    controller: "ButonBoms",
                    action: "create"
                },
                body
            );

            const response = await firstValueFrom(observable);

            if (successCallBack) successCallBack(response);

            return response;
        } catch (error: any) {
            if (errorCallback) errorCallback(error);
            throw error;
        }
    }

    // ---------------------------
    // UPDATE
    // ---------------------------
async update(body: any, successCallBack?: (res: any) => void, errorCallback?: (error: HttpErrorResponse) => void) {
    try {
        const observable = this.apiService.put(
            {
                controller: 'ButonBoms',
                action: 'update'
            },
            body
        );

        const response = await firstValueFrom(observable);

        if (successCallBack) successCallBack(response);

        return response;

    } catch (error: any) {
        if (errorCallback) errorCallback(error);
        throw error;
    }
}
    // ---------------------------
    // DELETE
    // ---------------------------
    async delete(id: number): Promise<any> {
        return await firstValueFrom(
            this.apiService.delete({
                controller: 'ButonBoms',
                action: id.toString()
            })
        );
    }




async getByModel(
    ButonTypeId: number,
    successCallBack?: (res: any[]) => void,
    errorCallBack?: (error: HttpErrorResponse) => void
) {
    try {
        const observable: Observable<any[]> = this.apiService.get({
            controller: 'ButonBoms',
            action: `by-Buton-type/${ButonTypeId}`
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





