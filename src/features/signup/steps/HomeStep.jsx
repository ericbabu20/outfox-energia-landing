import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { signupConfig } from "../../../config/signup.js";
import { provinces, roadTypes } from "../../../config/spain.js";
import { homePreviewHref } from "../../../lib/routes.js";
import { lookUpAddress } from "../../../mocks/addressLookup.js";
import { readBill } from "../../../mocks/billReader.js";
import { lookUpCups } from "../../../mocks/cupsLookup.js";
import { DefinitionList, Note } from "../components/Bits";
import { RadioField, SelectInput, TextInput } from "../components/Fields";
import {
  bodySx,
  choiceSx,
  colors,
  innerCardSx,
  legendSx,
  primaryButtonSx,
  secondaryButtonSx,
  subheadingSx,
  textButtonSx,
} from "../components/fieldSx";
import { StepShell } from "../components/StepShell";
import { useStepForm } from "../components/useStepForm";
import { fmt, formatNumber } from "../format";
import { addressLine, errorMessage } from "../helpers";
import { useSignup } from "../SignupContext";
import { validateHome } from "../stepValidators";
import { normalizeId } from "../validation";

const yesNo = (value) => (value === null ? "" : value ? "yes" : "no");
const addressFieldIds = ["roadName", "number", "postcode", "town", "province"];

/** Step 1. Which home: bill, CUPS or address. Then the bono social question. */
export function HomeStep() {
  const { copy, locale, state, patch, patchDeep, set, setMethod, billRead, next } = useSignup();
  const c = copy.home;
  const home = state.home;
  const errors = validateHome(state);
  const form = useStepForm(errors);
  const fileInput = useRef(null);
  const foundHeading = useRef(null);
  const billStatus = useRef(home.billStatus);
  billStatus.current = home.billStatus;
  const [fileError, setFileError] = useState(null);
  const [searching, setSearching] = useState(false);
  const size = signupConfig.billMaxSizeMb;
  const text = (id) => errorMessage(copy, form.shown(id));

  // When the "is this right?" card appears, move focus to it so screen readers read it out.
  useEffect(() => {
    if (home.supply) foundHeading.current?.focus();
  }, [home.supply]);

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const typeOk = signupConfig.billAcceptTypes.includes(file.type) || /\.(pdf|jpe?g|png)$/i.test(file.name);
    if (!typeOk) return setFileError("fileType");
    if (file.size > size * 1024 * 1024) return setFileError("fileSize");
    setFileError(null);
    patch("home", { billStatus: "reading" });
    const data = await readBill(file);
    // The customer may have picked another option while we were "reading".
    if (billStatus.current === "reading") billRead(data);
  };

  const searchCups = async () => {
    form.touch("cups");
    if (errors.cups && errors.cups !== "cupsLookupRequired") return;
    setSearching(true);
    const info = await lookUpCups(home.cups);
    setSearching(false);
    patch("home", { supply: { source: "cups", cups: normalizeId(home.cups), ...info, address: null } });
  };

  const searchAddress = async () => {
    const bad = addressFieldIds.filter((id) => errors[id]);
    addressFieldIds.forEach(form.touch);
    if (bad.length) return;
    setSearching(true);
    const info = await lookUpAddress(home.address);
    setSearching(false);
    patch("home", { supply: { source: "address", ...info, address: { ...home.address } } });
  };

  const addressField = (id) => ({
    id,
    value: home.address[id],
    onChange: (value) => {
      patchDeep("home", "address", { [id]: value });
      if (home.supply) patch("home", { supply: null });
    },
    onBlur: () => form.touch(id),
    error: text(id),
  });

  const changeBono = (value) => patch("home", value === "yes" ? { bono: true } : { bono: false, bonoAck: false });
  const acceptBonoLoss = () => {
    patch("home", { bonoAck: true });
    form.touch("bonoAck");
  };

  const supply = home.supply;
  const supplyError = text("supply");
  const searchingNote = searching && (
    <Box role="status" sx={{ display: "flex", alignItems: "center", gap: 1.5, color: colors.muted }}>
      <CircularProgress size={20} sx={{ color: colors.lilac }} aria-hidden="true" />
      {c.searching}
    </Box>
  );

  const searchButton = (label, onClick, disabled) => (
    <Box data-field="supply">
      <Button
        type="button"
        variant="outlined"
        onClick={onClick}
        disabled={searching || disabled}
        sx={{ ...secondaryButtonSx, width: { xs: "100%", sm: "auto" } }}
      >
        {searching ? c.searching : label}
      </Button>
      {supplyError && <Typography sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>{supplyError}</Typography>}
    </Box>
  );

  return (
    <StepShell
      title={c.title}
      lead={c.lead}
      fox="home"
      form={form}
      backHref={homePreviewHref(locale)}
      onContinue={() => {
        if (form.attempt()) next();
      }}
    >
      <Stack sx={{ gap: 4 }}>
        {/* How do we identify the home? */}
        <Stack sx={{ gap: 2 }}>
          <Box data-field="supplyMethod">
            <FormControl component="fieldset" error={Boolean(text("supplyMethod"))} sx={{ width: "100%" }}>
              <FormLabel component="legend" sx={legendSx}>
                {c.methodLegend}
              </FormLabel>
              <RadioGroup
                name="supplyMethod"
                value={home.method ?? ""}
                onChange={(event) => setMethod(event.target.value)}
                aria-describedby={text("supplyMethod") ? "supplyMethod-error" : undefined}
                sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" }, gap: 1.5 }}
              >
                {["bill", "cups", "address"].map((id) => {
                  const selected = home.method === id;
                  return (
                    <Box
                      key={id}
                      sx={{
                        ...innerCardSx,
                        p: { xs: "12px 14px", sm: "14px 16px" },
                        border: `2px solid ${selected ? colors.lilac : "rgba(255, 255, 255, 0.16)"}`,
                        bgcolor: selected ? "rgba(192, 132, 252, 0.12)" : innerCardSx.bgcolor,
                      }}
                    >
                      <FormControlLabel
                        value={id}
                        sx={{ m: 0, width: "100%", alignItems: "flex-start" }}
                        control={<Radio sx={{ ...choiceSx, p: "8px", mt: "-2px" }} />}
                        label={
                          <Box sx={{ pt: "4px" }}>
                            <Typography component="span" sx={{ display: "block", color: colors.text, fontSize: "1.0625rem", fontWeight: 600 }}>
                              {c.methods[id].title}
                            </Typography>
                            <Typography component="span" sx={{ display: "block", mt: 0.25, color: colors.muted, fontSize: "0.9375rem", lineHeight: 1.45 }}>
                              {c.methods[id].text}
                            </Typography>
                          </Box>
                        }
                      />
                    </Box>
                  );
                })}
              </RadioGroup>
              {text("supplyMethod") && (
                <Typography id="supplyMethod-error" sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>
                  {text("supplyMethod")}
                </Typography>
              )}
            </FormControl>
          </Box>

          {/* Bill */}
          {home.method === "bill" && (
            <Stack sx={{ gap: 1.5 }}>
              <input ref={fileInput} type="file" accept={signupConfig.billAccept} onChange={onFile} hidden tabIndex={-1} aria-hidden="true" />
              {home.billStatus === "idle" && !supply && (
                <Box sx={{ ...innerCardSx, display: "flex", flexDirection: "column", gap: 1.25 }}>
                  <Typography sx={{ ...bodySx, color: colors.mint, fontSize: "0.9375rem" }}>{c.bill.privacy}</Typography>
                  <Typography sx={{ ...bodySx, fontSize: "0.875rem", color: colors.faint }}>
                    {fmt(c.bill.hint, { size })} {c.bill.prototype}
                  </Typography>
                  {fileError && (
                    <Typography role="alert" sx={{ m: 0, color: colors.error, fontSize: "0.9375rem" }}>
                      {fmt(copy.errors[fileError], { size })}
                    </Typography>
                  )}
                  <Box data-field="supply" sx={{ pt: 0.5 }}>
                    <Button
                      type="button"
                      variant="contained"
                      onClick={() => fileInput.current?.click()}
                      sx={{ ...primaryButtonSx, width: { xs: "100%", sm: "auto" } }}
                    >
                      {c.bill.button}
                    </Button>
                    {supplyError && <Typography sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>{supplyError}</Typography>}
                  </Box>
                </Box>
              )}
              {home.billStatus === "reading" && (
                <Box role="status" aria-live="polite" sx={{ ...innerCardSx, display: "flex", alignItems: "center", gap: 2 }}>
                  <CircularProgress size={28} sx={{ color: colors.lilac }} aria-hidden="true" />
                  <Box>
                    <Typography sx={{ m: 0, color: colors.text, fontWeight: 500 }}>{c.bill.reading}</Typography>
                    <Typography sx={{ ...bodySx, fontSize: "0.9375rem" }}>{c.bill.readingHint}</Typography>
                  </Box>
                </Box>
              )}
            </Stack>
          )}

          {/* CUPS */}
          {home.method === "cups" && (
            <Stack sx={{ gap: 2 }}>
              <TextInput
                id="cups"
                label={c.cups.label}
                value={home.cups}
                onChange={(value) => patch("home", { cups: value, supply: null })}
                onBlur={() => form.touch("cups")}
                error={text("cups")}
                help={c.cups.help}
                info="cups"
                autoComplete="off"
                htmlInput={{ autoCapitalize: "characters", spellCheck: false }}
              />
              <Box>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={searchCups}
                  disabled={searching || Boolean(supply)}
                  sx={{ ...secondaryButtonSx, width: { xs: "100%", sm: "auto" } }}
                >
                  {searching ? c.searching : c.cups.search}
                </Button>
              </Box>
              {searchingNote}
            </Stack>
          )}

          {/* Address */}
          {home.method === "address" && (
            <Stack sx={{ gap: 2.5 }}>
              <Typography component="h2" sx={{ ...subheadingSx, fontSize: "1rem" }}>
                {c.address.title}
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: "0.9375rem" }}>{c.address.note}</Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) minmax(0, 2fr)" }, gap: 2.5, alignItems: "start" }}>
                <SelectInput
                  id="roadType"
                  label={c.address.roadType}
                  value={home.address.roadType}
                  onChange={(value) => {
                    patchDeep("home", "address", { roadType: value });
                    if (home.supply) patch("home", { supply: null });
                  }}
                  options={roadTypes.map((type) => ({ value: type.id, label: locale === "en" ? type.en : type.es }))}
                />
                <TextInput {...addressField("roadName")} label={c.address.roadName} autoComplete="address-line1" />
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))" },
                  gap: 2,
                  alignItems: "start",
                }}
              >
                <Box sx={{ gridColumn: { xs: "1 / -1", sm: "auto" } }}>
                  <TextInput {...addressField("number")} label={c.address.number} autoComplete="off" />
                </Box>
                <TextInput {...addressField("floor")} label={c.address.floor} required={false} autoComplete="off" />
                <TextInput {...addressField("door")} label={c.address.door} required={false} autoComplete="off" />
              </Box>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }, gap: 2.5, alignItems: "start" }}>
                <TextInput
                  {...addressField("postcode")}
                  label={c.address.postcode}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  htmlInput={{ maxLength: 5 }}
                />
                <TextInput {...addressField("town")} label={c.address.town} autoComplete="address-level2" />
              </Box>
              <SelectInput
                {...addressField("province")}
                label={c.address.province}
                options={provinces.map((province) => ({ value: province.code, label: province.name }))}
              />
              {searchButton(c.address.search, searchAddress, Boolean(supply))}
              {searchingNote}
            </Stack>
          )}

          {/* What we found */}
          {supply && (
            <Box role="status" sx={innerCardSx}>
              <Typography
                component="h2"
                ref={foundHeading}
                tabIndex={-1}
                sx={{
                  ...subheadingSx,
                  fontSize: "1.0625rem",
                  mb: 1.25,
                  color: colors.mint,
                  "&:focus": { outline: "none" },
                  "&:focus-visible": { outline: `2px solid ${colors.lilac}`, outlineOffset: 4 },
                }}
              >
                {supply.source === "bill" ? c.bill.foundTitle : c.found}
              </Typography>
              <DefinitionList
                rows={[
                  [c.fields.cups, supply.cups, "cups"],
                  [c.fields.distributor, supply.distributor ?? c.distributorUnknown, "distributor"],
                  [c.fields.accessTariff, supply.accessTariff, "accessTariff"],
                  [c.fields.currentPower, `${formatNumber(supply.currentPowerKw, locale)} kW`, "power"],
                  [c.fields.address, supply.address ? addressLine(supply.address, copy, locale) : null],
                  [c.fields.usage, supply.kwhPerMonth ? fmt(c.usageValue, { kwh: formatNumber(supply.kwhPerMonth, locale, 0) }) : null],
                ]}
              />
              <Typography sx={{ ...bodySx, mt: 1.25, fontSize: "0.875rem", color: colors.faint }}>{c.sample}</Typography>
              {supply.source === "bill" && (
                <Button type="button" onClick={() => setMethod(null)} sx={{ ...textButtonSx, mt: 0.5, ml: -1.5 }}>
                  {c.bill.wrong}
                </Button>
              )}
            </Box>
          )}
        </Stack>

        {/* Bono social */}
        <Stack sx={{ gap: 1.5 }}>
          <RadioField
            id="bono"
            legend={c.bonoLegend}
            info="bono"
            row
            value={yesNo(home.bono)}
            onChange={changeBono}
            options={[
              { value: "yes", label: copy.nav.yes },
              { value: "no", label: copy.nav.no },
            ]}
            error={text("bono")}
          />
          {home.bono === true && (
            <Box data-field="bonoAck">
              <Note tone="warning" title={c.bonoWarningTitle} role="alert">
                <Typography sx={{ m: 0, color: colors.text, fontSize: "0.9375rem", lineHeight: 1.5 }}>{c.bonoWarning}</Typography>
                {home.bonoAck ? (
                  <Typography role="status" sx={{ m: 0, mt: 1.5, color: colors.warning, fontWeight: 600, fontSize: "0.9375rem" }}>
                    {c.bonoAcked}
                  </Typography>
                ) : (
                  <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 1.5, mt: 1.5 }}>
                    <Button type="button" variant="outlined" onClick={() => set("exited", true)} sx={secondaryButtonSx}>
                      {c.bonoKeep}
                    </Button>
                    <Button type="button" variant="contained" onClick={acceptBonoLoss} sx={primaryButtonSx}>
                      {c.bonoContinue}
                    </Button>
                  </Stack>
                )}
              </Note>
              {text("bonoAck") && (
                <Typography sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.875rem" }}>{text("bonoAck")}</Typography>
              )}
            </Box>
          )}
        </Stack>
      </Stack>
    </StepShell>
  );
}
