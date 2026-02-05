import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Snackbar,
  Stack,
  styled,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Breadcrumb, SimpleCard } from "app/components";
import { GetGlobalConfig, UpdateGlobalConfig } from "app/common/api";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },

  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const DATA = [
  { id: 1, title: "App Versions", key: "appVersions" },
  { id: 2, title: "Handle Stripe Feature in the App", key: "stripeEnabled" },
  { id: 3, title: "Support Request Topics", key: "supportRequestTopics" },
  { id: 4, title: "Guest Config", key: "guestConfig" },
  { id: 5, title: "Top Referrals", key: "topReferrals" },
];

const GlobalConfig = () => {
  const [config, setConfig] = useState();
  const [open, setOpen] = useState("");

  const handleUpdate = async () => {
    try {
      config.supportRequestTopics =
        typeof config.supportRequestTopics === "string"
          ? JSON.parse(config.supportRequestTopics)
          : config.supportRequestTopics;
      config.guestConfig.customers =
        typeof config.guestConfig.customers === "string"
          ? JSON.parse(config.guestConfig.customers)
          : config.guestConfig.customers;
      config.guestConfig.salespersons =
        typeof config.guestConfig.salespersons === "string"
          ? JSON.parse(config.guestConfig.salespersons)
          : config.guestConfig.salespersons;
    } catch (e) {
      setOpen("error");
      return;
    }

    await UpdateGlobalConfig(config);
    setOpen("success");
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen("");
  };

  useEffect(() => {
    (async () => {
      const response = await GetGlobalConfig();
      setConfig(response);
    })();
  }, []);

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Admin", path: "/admin/admins" },
            { name: "Config" },
          ]}
        />
      </Box>

      {config && (
        <Stack spacing={3}>
          <SimpleCard title="Global Configuration">
            {DATA.map((item, index) => (
              <Accordion key={index}>
                <AccordionSummary
                  id={item.id}
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls="panel2a-content"
                >
                  <Typography className="heading" variant="subtitle1">
                    {item.title}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="caption">
                    <ConfigItem
                      itemKey={item.key}
                      config={config}
                      setConfig={setConfig}
                    />
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
            <Button
              variant="contained"
              sx={{ float: "right", marginTop: "20px" }}
              onClick={handleUpdate}
            >
              Update
            </Button>
          </SimpleCard>
        </Stack>
      )}
      <Snackbar
        open={!!open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        onClose={handleClose}
        color="red"
        message="The data is successfully uploaded!"
      >
        <Alert
          variant="filled"
          severity={open}
          sx={{ width: "100%" }}
          onClose={handleClose}
        >
          {open === "success" ? "Successfully Updated" : "Something went wrong"}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default GlobalConfig;

const ConfigItem = ({ itemKey, config, setConfig }) => {
  const [error, setError] = useState("");
  const handleChangeValue = (key) => (event) => {
    if (itemKey === "stripeEnabled") {
      setConfig({
        ...config,
        [itemKey]: !config[itemKey],
      });
      return;
    }
    if (["supportRequestTopics", "guestConfig"].includes(itemKey)) {
      setError("");
      try {
        JSON.parse(event.target.value);
      } catch (e) {
        setError(e.message);
      }
    }
    if (itemKey === "guestConfig") {
      setConfig({
        ...config,
        [itemKey]: { ...config[itemKey], [key]: event.target.value },
      });
    }
    if (itemKey === "supportRequestTopics") {
      setConfig({ ...config, [itemKey]: event.target.value });
    }
    if (itemKey === "topReferrals") {
      setConfig({ ...config, [itemKey]: event.target.value });
    }
    if (itemKey === "appVersions") {
      setConfig({
        ...config,
        [itemKey]: { ...config[itemKey], [key]: event.target.value },
      });
    }
  };
  if (itemKey === "appVersions") {
    const appVersions = config[itemKey];
    return (
      <Box position="relative">
        <TextField
          value={appVersions.mainMobileApp}
          onChange={handleChangeValue("mainMobileApp")}
          sx={{ width: 300, height: 50 }}
          label={<Typography fontSize={12}>Main Mobile App</Typography>}
        />
        <TextField
          value={appVersions.posApp}
          onChange={handleChangeValue("posApp")}
          sx={{ width: 300, height: 50 }}
          label={<Typography fontSize={12}>POS App</Typography>}
        />
      </Box>
    );
  }
  if (itemKey === "stripeEnabled") {
    const stripeEnabled = config[itemKey];
    return <Switch checked={stripeEnabled} onChange={handleChangeValue()} />;
  }
  if (itemKey === "supportRequestTopics") {
    const supportRequestTopics = config[itemKey];
    return (
      <Box position="relative">
        {error && (
          <Typography fontSize={12} color="#f00">
            {error}
          </Typography>
        )}
        <TextField
          value={
            typeof supportRequestTopics === "string"
              ? supportRequestTopics
              : JSON.stringify(supportRequestTopics)
          }
          onChange={handleChangeValue()}
          sx={{ width: 300, height: 50 }}
        />
      </Box>
    );
  }
  if (itemKey === "guestConfig") {
    const guestConfig = config[itemKey];
    return (
      <Box position="relative">
        {error && (
          <Typography fontSize={12} color="#f00">
            {error}
          </Typography>
        )}
        <TextField
          value={
            typeof guestConfig.customers === "string"
              ? guestConfig.customers
              : JSON.stringify(guestConfig.customers)
          }
          onChange={handleChangeValue("customers")}
          sx={{ width: 300, height: 50 }}
          label={<Typography fontSize={12}>Customers</Typography>}
        />
        <TextField
          value={
            typeof guestConfig.salespersons === "string"
              ? guestConfig.salespersons
              : JSON.stringify(guestConfig.salespersons)
          }
          onChange={handleChangeValue("salespersons")}
          sx={{ width: 300, height: 50 }}
          label={<Typography fontSize={12}>Salespersons</Typography>}
        />
      </Box>
    );
  }
  if (itemKey === "topReferrals") {
    const topReferrals = config[itemKey];
    return (
      <Box position="relative">
        {error && (
          <Typography fontSize={12} color="#f00">
            {error}
          </Typography>
        )}
        <TextField
          value={topReferrals}
          onChange={handleChangeValue()}
          sx={{ width: 300, height: 50 }}
        />
      </Box>
    );
  }
  return null;
};
