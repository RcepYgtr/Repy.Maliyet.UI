import { Injectable, inject } from '@angular/core';

import { CostResultService } from './cost-result.service';

import { CostFormService } from './cost-form.service';

@Injectable()
export class CostExportService {

    private readonly resultService = inject(CostResultService);

    private readonly formService = inject(CostFormService);

    exportCsv(): void {

        const columns = this.formService.activeColumns;

        const headers = [

            'Kod',

            'Model / Tip',

            ...columns.map(c => c.title),

            'Malzeme',

            'İşçilik',

            'Genel Gider',

            'Toplam',

            'Satış Fiyatı',

            'Beklenen Kâr',

            'Durum'

        ];

        const data = this.resultService.rows.map(row => [

            row.code,

            row.modelTip,

            ...columns.map(c =>
                this.resultService.getDynamicValue(row, c.field)
            ),

            row.material,

            row.labor,

            row.overhead,

            row.total,

            row.price,

            row.price != null && row.total != null

                ? row.price - row.total

                : '',

            row.status

        ]);

        const csv = [headers, ...data]

            .map(line =>

                line.map(value => {

                    let text = String(value ?? '');

                    if (
                        typeof value === 'string' &&
                        /^[\s]*[=+\-@]/.test(text)
                    ) {

                        text = "'" + text;

                    }

                    return `"${text.replace(/"/g, '""')}"`;

                }).join(';')

            ).join('\r\n');

        const blob = new Blob(

            ['\uFEFF' + csv],

            { type: 'text/csv;charset=utf-8' }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = url;

        link.download = 'maliyet-analizi.csv';

        link.click();

        URL.revokeObjectURL(url);

    }

    printReport(): void {

        window.print();

    }

}