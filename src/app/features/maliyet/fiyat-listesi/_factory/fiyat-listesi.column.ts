

import { ColDef } from 'ag-grid-community';


export const FIYAT_LISTESI_COLUMNS: ColDef[] = [
    { width: 100, field: 'module', headerName: 'Ürün Grubu', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, },
    { width: 150, field: 'typeName', headerName: 'Tip / Model', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, },
    { width: 80, field: 'capacity', headerName: 'Kapasite', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, },
    { width: 70, field: 'satisMiktari', headerName: 'Satış Miktarı', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, },
    {
        width: 100, field: 'aylikCiro', headerName: 'Aylık Ciro Tutarı', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },
    {
        width: 80, field: 'grupIciCiroPayi', headerName: 'Grup İçi Ciro Payı (%)', filter: 'agTextColumnFilter', floatingFilter: true,filterParams: {suppressFloatingFilterButton: true},
        valueFormatter: (params) =>
            `${(params.value * 100).toFixed(1)} %`
    },
    {
        width: 100, field: 'materialCost', headerName: 'Malzeme Maliyeti', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },
    {
        width: 100, field: 'iscilikGideri', headerName: 'İşçilik Maliyeti', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },
    {
        width: 100, field: 'toplamGider', headerName: 'Ürüne Düşen Gider', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },
    {
        width: 100, field: 'birimGiderPayi', headerName: 'Birim Gider Tutarı', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },
    {
        width: 100, field: 'satisMaliyeti', headerName: 'Maliyet Bazlı Fiyat', filter: 'agTextColumnFilter', floatingFilter: true, filterParams: { suppressFloatingFilterButton: true }, valueParser: (p: any) => Number(p.newValue) || 0,
        valueFormatter: (p: any) => {
            const value = Number(p.value);

            if (!value) return '-';

            return value.toLocaleString('tr-TR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }) + ' ₺';
        }
    },



];


function formatDate(value: any) {
    if (!value) return '';
    return value.toString().split('T')[0];
}
