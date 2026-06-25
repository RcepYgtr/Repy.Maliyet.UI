

import { ColDef } from 'ag-grid-community';


export const POLIURETAN_TAMPON_BOM_LIST_COLUMNS: ColDef[] = [
    { width: 300, field: 'name', headerName: 'Hidrolik Tampon Tipi',},
    
];


function formatDate(value: any) {
    if (!value) return '';
    return value.toString().split('T')[0];
}
