import { useMemo, useRef, useState, useCallback } from "react";
import { Box, Container, Snackbar } from "@mui/material";
import PaymentsGrid from "./components/PaymentsGrid.jsx";
import InvoicesGrid from "./components/InvoicesGrid.jsx";
import PairPanel from "./components/PairPanel.jsx";
import HeaderBar from "./components/HeaderBar.jsx";
import { makeInvoicesFromPayments, makePayments } from "./utils/mockData.js";


export default function App() {
const rootRef = useRef(null);
const [payments] = useState(makePayments());
const invoices = useMemo(() => makeInvoicesFromPayments(payments), [payments]);


const [selectedPayment, setSelectedPayment] = useState(null);
const [selectedInvoice, setSelectedInvoice] = useState(null);
const [accComment, setAccComment] = useState("");
const [snack, setSnack] = useState({ open: false, message: "" });


const canLink = Boolean(selectedPayment && selectedInvoice);


const handleLink = useCallback(() => {
    if (!canLink) return;
    setSnack({ open: true, message: `Связано: платёж №${selectedPayment.number} ⇄ счёт №${selectedInvoice.number}` });
}, [canLink, selectedPayment, selectedInvoice]);

return (
<Container maxWidth={false} sx={{ height: '100dvh', overflow: 'hidden', py: 1 }} ref={rootRef}>
    <Box sx={{ display: 'grid', gridTemplateRows: '56px 1fr', rowGap: 1, height: '100%' }}>
        <HeaderBar />
            <Box sx={{ display: 'grid', gridTemplateColumns: { md: '2fr 2fr 1fr' }, gap: 1, height: '100%', minHeight: 0 }}>
                <Box sx={{ minWidth: 0, height: '100%' }}>
                    <PaymentsGrid rows={payments} onSelect={setSelectedPayment} height="100%" />
                </Box>
                <Box sx={{ minWidth: 0, height: '100%' }}>
                    <InvoicesGrid rows={invoices} onSelect={setSelectedInvoice} height="100%" />
                </Box>
                <Box sx={{ minWidth: 300, height: '100%' }}>
                    <PairPanel
                    selectedPayment={selectedPayment}
                    selectedInvoice={selectedInvoice}
                    accComment={accComment}
                    setAccComment={setAccComment}
                    canLink={canLink}
                    onLink={handleLink}
                    height="100%"
                    />
                </Box>
            </Box>
        </Box>
    <Snackbar open={snack.open} autoHideDuration={2500} onClose={() => setSnack({ open: false, message: '' })} message={snack.message} />
</Container>
);
}