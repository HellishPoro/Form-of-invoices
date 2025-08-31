import { memo } from "react";
import { Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";


const columns = [
    { field: "number", headerName: "№", width: 80 },
    { field: "kind", headerName: "Тип (обучение/пошлина)", width: 200 },
    { field: "fio", headerName: "ФИО экзаменуемого", width: 220 },
    { field: "qualification", headerName: "Квалификация (10 символов)", width: 210 },
    { field: "amount", headerName: "Сумма", type: "number", width: 120, valueFormatter: (v) => new Intl.NumberFormat("ru-RU").format(v) },
    { field: "customer", headerName: "Заказчик (до 150 символов)", width: 240 },
    { field: "customerInn", headerName: "Заказчик ИНН", width: 150 },
    { field: "contractor", headerName: "Исполнитель (до 150 символов)", width: 240 },
    { field: "contractorInn", headerName: "Исполнитель ИНН", width: 150 },
    { field: "purpose", headerName: "Назначение платежа (до 500 символов)", width: 360 },
];


const gridCommonProps = {
    density: "compact",
    pageSizeOptions: [10],
    initialState: { pagination: { paginationModel: { pageSize: 10, page: 0 } } },
    rowHeight: 32,
    columnHeaderHeight: 36,
};


const InvoicesGrid = memo(({ rows, onSelect, height }) => (
    <Paper variant="outlined" sx={{ height, borderRadius: 2, overflow: "hidden" }}>
        <DataGrid
        rows={rows}
        columns={columns}
        {...gridCommonProps}
        onRowClick={(p) => onSelect(p.row)}
        sx={{ height: "100%" }}
        />
    </Paper>
));


export default InvoicesGrid;