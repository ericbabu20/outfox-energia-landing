import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { privacyHref } from "../../../lib/routes.js";
import { Note } from "../components/Bits";
import { RadioField, SelectInput, TextInput } from "../components/Fields";
import { colors, linkSx } from "../components/fieldSx";
import { StepShell } from "../components/StepShell";
import { useStepForm } from "../components/useStepForm";
import { errorMessage } from "../helpers";
import { useSignup } from "../SignupContext";
import { validateDetails } from "../stepValidators";

/** Step 3. Who is signing, and whether they hold the current contract. */
export function DetailsStep() {
  const { copy, locale, state, patch, next } = useSignup();
  const c = copy.details;
  const details = state.details;
  const form = useStepForm(validateDetails(state));
  const set = (key) => (value) => patch("details", { [key]: value });
  const field = (id) => ({
    id,
    value: details[id],
    onChange: set(id),
    onBlur: () => form.touch(id),
    error: errorMessage(copy, form.shown(id)),
  });

  const docOptions = Object.entries(c.docTypes).map(([value, label]) => ({ value, label }));

  return (
    <StepShell
      title={c.title}
      lead={c.lead}
      fox="details"
      form={form}
      onContinue={() => {
        if (form.attempt()) next();
      }}
    >
      <Stack sx={{ gap: 2.5 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) minmax(0, 2fr)" }, gap: 2.5, alignItems: "start" }}>
          <SelectInput
            id="docType"
            label={c.docType}
            value={details.docType}
            onChange={(value) => {
              patch("details", { docType: value });
              form.touch("docNumber");
            }}
            options={docOptions}
          />
          <TextInput
            {...field("docNumber")}
            label={c.docNumber}
            help={c.docHelp[details.docType]}
            autoComplete="off"
            htmlInput={{ autoCapitalize: "characters", spellCheck: false }}
          />
        </Box>

        <TextInput {...field("name")} label={c.name} autoComplete="given-name" />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }, gap: 2.5, alignItems: "start" }}>
          <TextInput {...field("surname1")} label={c.surname1} autoComplete="family-name" />
          <TextInput {...field("surname2")} label={c.surname2} required={false} autoComplete="off" />
        </Box>

        <TextInput {...field("birth")} label={c.birth} type="date" help={c.birthHelp} autoComplete="bday" />

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" }, gap: 2.5, alignItems: "start" }}>
          <TextInput {...field("phone")} label={c.phone} type="tel" inputMode="tel" help={c.phoneHelp} autoComplete="tel-national" />
          <TextInput {...field("email")} label={c.email} type="email" inputMode="email" help={c.emailHelp} autoComplete="email" />
        </Box>

        <Stack sx={{ gap: 1.5 }}>
          <RadioField
            id="isHolder"
            legend={c.holderLegend}
            info="holder"
            row
            value={details.isHolder === null ? "" : details.isHolder ? "yes" : "no"}
            onChange={(value) => patch("details", { isHolder: value === "yes" })}
            options={[
              { value: "yes", label: copy.nav.yes },
              { value: "no", label: copy.nav.no },
            ]}
            error={errorMessage(copy, form.shown("isHolder"))}
          />
          {details.isHolder === false && <Note>{c.holderNo}</Note>}
        </Stack>

        <Typography sx={{ m: 0, color: colors.muted, fontSize: "0.9375rem", lineHeight: 1.5 }}>
          {c.privacyNote}{" "}
          <Link href={privacyHref(locale)} target="_blank" rel="noopener noreferrer" sx={linkSx}>
            {c.privacyLink}
          </Link>
          .
        </Typography>
      </Stack>
    </StepShell>
  );
}
