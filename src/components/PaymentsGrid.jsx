import { memo } from "react";
import { Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";


const columns = [
    { field: "number", headerName: "№", width: 80 },
    { field: "createdAt", headerName: "Дата создания", width: 130 },
    { field: "type", headerName: "Тип (электронный/наличный)", width: 190 },
    { field: "amount", headerName: "Сумма", type: "number", width: 120, valueFormatter: (v) => new Intl.NumberFormat("ru-RU").format(v) },
    { field: "customer", headerName: "Заказчик", width: 240 },
    { field: "customerInn", headerName: "Заказчик ИНН", width: 150 },
    { field: "contractor", headerName: "Исполнитель", width: 240 },
    { field: "contractorInn", headerName: "Исполнитель ИНН", width: 150 },
    { field: "fio", headerName: "ФИО экзаменуемого", width: 220 },
    { field: "payComment", headerName: "Комментарий платежа", width: 320 },
    { field: "accComment", headerName: "Комментарий бухгалтера", width: 260 },
];


const gridCommonProps = {
    density: "compact",
    pageSizeOptions: [10],
    initialState: { pagination: { paginationModel: { pageSize: 10, page: 0 } } },
    rowHeight: 32,
    columnHeaderHeight: 36,
};


const PaymentsGrid = memo(({ rows, onSelect, height }) => (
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


export default PaymentsGrid;