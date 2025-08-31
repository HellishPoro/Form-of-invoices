import { memo } from "react";
import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import LinkIcon from "@mui/icons-material/Link";


const PairPanel = memo(({ selectedPayment, selectedInvoice, accComment, setAccComment, canLink, onLink, height }) => (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, height, overflow: "hidden" }}>
        <Stack spacing={1} sx={{ height: "100%" }}>
            <Typography variant="subtitle1">Сопоставление</Typography>
            <Box>
                <Typography variant="caption">Платёж</Typography>
                <Typography variant="body2">{selectedPayment ? `№${selectedPayment.number} · ${new Intl.NumberFormat("ru-RU").format(selectedPayment.amount)} ₽` : "Не выбран"}</Typography>
            </Box>
            <Box>
                <Typography variant="caption">Счёт</Typography>
                <Typography variant="body2">{selectedInvoice ? `№${selectedInvoice.number} · ${new Intl.NumberFormat("ru-RU").format(selectedInvoice.amount)} ₽` : "Не выбран"}</Typography>
            </Box>
            <TextField
            label="Комментарий бухгалтера"
            multiline
            minRows={3}
            value={accComment}
            onChange={(e) => setAccComment(e.target.value.slice(0, 300))}
            helperText={`${accComment.length}/300`}
            size="small"
            />
            <Button variant="contained" size="small" startIcon={<LinkIcon />} disabled={!canLink} onClick={onLink}>Связать</Button>
        </Stack>
    </Paper>
));


export default PairPanel;