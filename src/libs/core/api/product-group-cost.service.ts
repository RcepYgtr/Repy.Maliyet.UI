import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from './_api-client.service';
import { CalculateProductGroupCostRequest, CalculateProductGroupCostResponse } from '../models/maliyet.model';



@Injectable({ providedIn: 'root' })
export class ProductGroupCostService {
    constructor(private readonly apiService: ApiClientService) { }

  async calculate(body: CalculateProductGroupCostRequest, successCallBack?: (res: CalculateProductGroupCostResponse) => void, errorCallback?: (error: HttpErrorResponse) => void): Promise<CalculateProductGroupCostResponse> {
    try {
      const observable = this.apiService.post(
        { controller: 'ProductCost', action: 'calculate-group' }, body
      );
      const response = await firstValueFrom(observable) as CalculateProductGroupCostResponse;
      successCallBack?.(response);
      return response;
    } catch (error) {
      const httpError = error as HttpErrorResponse;
      console.error('Maliyet API Hatası:', httpError);
      errorCallback?.(httpError);
      throw error;
    }
  }
}



