import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Snackbar,
  styled,
  TextField,
} from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import SimpleLoadingDialog from "app/views/contents/dialog/SimpleLoadingDialog";
import { GetBlockchainExchangeRate, UpdateGlobalConfig } from "app/common/api";

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const BlockchainExchangeRate = () => {

  const [rate, setRate] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const response = await GetBlockchainExchangeRate();
      setRate(response);
    })();
  }, []);

  const onSend = async () => {
    setIsLoading(true);
    await UpdateGlobalConfig({
      exchangeRate: rate
    });
    setIsLoading(false);
  };

  function handleClose(_, reason) {
    if (reason === "clickaway") return;
    setOpen(false);
  }

  return (
    <Container>

      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Blockchain", path: "/admin/admins" },
            { name: "Exchange Rate" },
          ]}
        />
      </Box>

      <SimpleCard title="Exchange Rate">
        <Box position="relative" mb={4}>
          <TextField
            label="Add a rate"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            sx={{ width: 300, height: 50 }}
            type="number"
          />
        </Box>

        <Button
          variant="contained"
          color="primary"
          disabled={!rate}
          onClick={onSend}
        >
          Change
        </Button>
      </SimpleCard>

      <Box py={12} />

      <SimpleLoadingDialog open={isLoading} />

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={handleClose}
      >
        <Alert
          variant="filled"
          severity={"success"}
          sx={{ width: "100%" }}
          onClose={handleClose}
        >
          {"Changed Rate Successful!"}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default BlockchainExchangeRate;
