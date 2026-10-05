import { Injectable } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { LookupCacheService } from '../../shared/ui/lookup/lookup-cache.service';

@Injectable({ providedIn: 'root' })
export class CoreInitializerService {

  constructor(
    private auth: AuthService,
    private lookupCache: LookupCacheService
  ) {}

  async init(): Promise<void> {
 const isAuth = await this.auth.check();

  if (!isAuth) return; // 🔥 login yok → hiçbir şey yapma


    // 📦 LOOKUP PRELOAD
    await Promise.all([
      //this.lookupCache.load('SIPARIS_DURUM_DB', 'Lookups/siparis-durum'),
      //this.lookupCache.load('ROLES', 'Roles/get-all'),
      this.lookupCache.load('UNITS', 'Lookups/get-all-unit'),
      this.lookupCache.load('CAPACITIES', 'Lookups/get-all-dimension'),
      this.lookupCache.load('KABIN_TYPES', 'Lookups/get-all-kabin'),
      this.lookupCache.load('SUSPANSIYON_TYPES', 'Lookups/get-all-suspansiyon'),
      this.lookupCache.load('MAKINESASESI_TYPES', 'Lookups/get-all-makine-sasesi'),
      this.lookupCache.load('AGIRLIKSASESI_TYPES', 'Lookups/get-all-agirlik-sasesi'),
      this.lookupCache.load('MOTOR_TYPES', 'Lookups/get-all-motor'),
      this.lookupCache.load('FREN_TYPES', 'Lookups/get-all-fren'),
      this.lookupCache.load('REGULATOR_TYPES', 'Lookups/get-all-regulator'),
      this.lookupCache.load('HIDROLIK_TAMPON_TYPES', 'Lookups/get-all-hidrolik-tampon'),
      this.lookupCache.load('POLIURETAN_TAMPON_TYPES', 'Lookups/get-all-poliuretan-tampon'),
      this.lookupCache.load('TEKERLEKLI_PATEN_TYPES', 'Lookups/get-all-tekerlekli-paten'),
      this.lookupCache.load('BUTON_TYPES', 'Lookups/get-all-buton'),
      this.lookupCache.load('KASNAK_TYPES', 'Lookups/get-all-kasnak'),
      this.lookupCache.load('RAY_MASTARI_TYPES', 'Lookups/get-all-ray-mastari'),




      
    ]);

  }
}

