import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { legal } from "../../../config/legal.js";
import { signupConfig } from "../../../config/signup.js";
import { Note } from "../components/Bits";
import { CheckField, RadioField, TextInput } from "../components/Fields";
import { bodySx, colors, innerCardSx, subheadingSx } from "../components/fieldSx";
import { InfoTip } from "../components/InfoTip";
import { StepShell } from "../components/StepShell";
import { useStepForm } from "../components/useStepForm";
import { fmt } from "../format";
import { errorMessage } from "../helpers";
import { useSignup } from "../SignupContext";
import { validatePayment } from "../stepValidators";
import { formatIban } from "../validation";

/** Step 4. Direct debit (with the SEPA mandate) or bank transfer. */
export function PaymentStep() {
  const { copy, state, patch, next } = useSignup();
  const c = copy.payment;
  const payment = state.payment;
  const form = useStepForm(validatePayment(state));
  const text = (id) => errorMessage(copy, form.shown(id));
  const company = legal.companyName;

  return (
    <StepShell
      title={c.title}
      lead={c.lead}
      fox="payment"
      form={form}
      onContinue={() => {
        if (form.attempt()) next();
      }}
    >
      <Stack sx={{ gap: 3 }}>
        <RadioField
          id="method"
          legend={c.methodLegend}
          value={payment.method ?? ""}
          onChange={(value) => patch("payment", { method: value })}
          options={[
            { value: "debit", label: c.debit, help: c.debitHelp },
            { value: "transfer", label: c.transfer, help: c.transferHelp },
          ]}
          error={text("method")}
        />

        {payment.method === "debit" && (
          <Stack sx={{ gap: 2.5 }}>
            <TextInput
              id="iban"
              label={c.iban}
              value={payment.iban}
              onChange={(value) => patch("payment", { iban: value })}
              onBlur={() => {
                form.touch("iban");
                patch("payment", { iban: formatIban(payment.iban) });
              }}
              error={text("iban")}
              help={c.ibanHelp}
              autoComplete="off"
              htmlInput={{ autoCapitalize: "characters", spellCheck: false }}
            />
            <CheckField
              id="holderConfirm"
              checked={payment.holderConfirm}
              onChange={(checked) => patch("payment", { holderConfirm: checked })}
              label={c.holderConfirm}
              error={text("holderConfirm")}
            />
            <Box component="section" aria-labelledby="sepa-title" sx={{ ...innerCardSx, display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Typography id="sepa-title" component="h2" sx={{ ...subheadingSx, fontSize: "1rem" }}>
                {c.sepaTitle}
                <InfoTip tip="sepa" />
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: "0.9375rem", color: colors.text }}>{fmt(c.sepaText, { company })}</Typography>
              <Typography sx={{ ...bodySx, fontSize: "0.875rem" }}>
                {fmt(c.sepaCreditor, { company, nif: legal.nif, address: legal.address })}
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: "0.875rem" }}>
                {fmt(c.sepaCreditorId, { id: signupConfig.sepaCreditorId })}
              </Typography>
            </Box>
            <CheckField
              id="sepaAccept"
              checked={payment.sepaAccept}
              onChange={(checked) => patch("payment", { sepaAccept: checked })}
              label={c.sepaAccept}
              error={text("sepaAccept")}
            />
          </Stack>
        )}

        {payment.method === "transfer" && <Note>{c.transferNote}</Note>}

        <Typography sx={{ ...bodySx, fontSize: "0.9375rem", color: colors.mint }}>{c.billsNote}</Typography>
      </Stack>
    </StepShell>
  );
}
