import { memo } from "react";
import { Stack, Typography } from "@mui/material";


const HeaderBar = memo(({ height = 56 }) => (
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ minHeight: height }}>
        <Typography variant="h6">Сопоставление счетов и платежей</Typography>
    </Stack>
));


export default HeaderBar;