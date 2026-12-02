import { Fragment, useCallback, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { signupConfig } from "../../../config/signup.js";
import { createContractNumber } from "../../../mocks/contract.js";
import { sendSmsCode, verifySmsCode } from "../../../mocks/smsSigning.js";
import { privacyHref } from "../../../lib/routes.js";
import { DefinitionList, Note, Pill, SummaryCard } from "../components/Bits";
import { DocumentDialog } from "../components/DocumentDialog";
import { CheckField, TextInput } from "../components/Fields";
import { bodySx, colors, innerCardSx, linkSx, secondaryButtonSx, subheadingSx } from "../components/fieldSx";
import { StepShell } from "../components/StepShell";
import { SummaryDocument } from "../components/SummaryDocument";
import { useStepForm } from "../components/useStepForm";
import { fmt, formatDate, formatMoney, formatNumber } from "../format";
import { addressLine, documentLine, errorMessage, fullName, maskPhone } from "../helpers";
import { STEP, useSignup } from "../SignupContext";
import { validateReview } from "../stepValidators";
import { maskIban } from "../validation";

/** Fills {name} style slots in a copy string with React nodes (links, buttons). */
function Template({ text, parts }) {
  return text.split(/(\{\w+\})/).map((piece, index) => {
    const match = /^\{(\w+)\}$/.exec(piece);
    return match && parts[match[1]] ? <Fragment key={index}>{parts[match[1]]}</Fragment> : piece;
  });
}

const dialogLinkSx = {
  ...linkSx,
  p: 0,
  m: 0,
  border: 0,
  bgcolor: "transparent",
  font: "inherit",
  cursor: "pointer",
  verticalAlign: "baseline",
};

/** Step 5. Review everything, read the summary document, accept, and sign with a code. */
export function ReviewStep() {
  const { copy, locale, state, patch, patchDeep, set, edit, next, selectedTariff, estimateFor, power } = useSignup();
  const c = copy.review;
  const { details, home, payment, review } = state;
  const supply = home.supply;
  const [codeWrong, setCodeWrong] = useState(false);
  const [sending, setSending] = useState(false);
  const [signing, setSigning] = useState(false);
  /** How many times Continue had been pressed when the code was sent. An empty code box is only flagged after the next press. */
  const [sentAt, setSentAt] = useState(0);
  const [dialog, setDialog] = useState(null); // "summary" | "terms" | "conditions" | null

  const form = useStepForm(validateReview(state, { codeWrong }));
  const text = (id) => errorMessage(copy, form.shown(id));
  const unlocked = review.docRead;
  const tariffCopy = selectedTariff ? copy.tariffs[selectedTariff.id] : null;
  const estimate = selectedTariff ? estimateFor(selectedTariff) : null;
  const phone = maskPhone(details.phone);

  const markRead = useCallback(() => patch("review", { docRead: true }), [patch]);
  const setConsent = (key) => (checked) => patchDeep("review", "consents", { [key]: checked });

  const sendCode = async () => {
    setSending(true);
    setSentAt(form.attempts);
    await sendSmsCode(details.phone);
    setSending(false);
    setCodeWrong(false);
    patch("review", { smsSent: true, code: "" });
  };

  const submit = async () => {
    if (!form.attempt()) return;
    setSigning(true);
    const ok = await verifySmsCode(review.code);
    setSigning(false);
    if (!ok) {
      setCodeWrong(true);
      form.attempt();
      return;
    }
    set("contractNumber", createContractNumber());
    next();
  };

  const editSection = (step, title) => ({
    onEdit: () => edit(step),
    editLabel: copy.nav.edit,
    editAriaLabel: fmt(copy.nav.editLabel, { section: title.toLowerCase() }),
    title,
  });

  const linkButton = (key, label) => (
    <Box component="button" type="button" onClick={() => setDialog(key)} sx={dialogLinkSx}>
      {label}
    </Box>
  );

  return (
    <StepShell
      title={c.title}
      lead={c.lead}
      fox="review"
      form={form}
      onContinue={submit}
      continueLabel={signing ? c.signing : c.sign}
      busy={signing}
      continueDisabled={signing}
    >
      <Stack sx={{ gap: 2.5 }}>
        <Note>{copy.noCalls}</Note>

        <SummaryCard {...editSection(STEP.home, c.cards.supply)}>
          <DefinitionList
            rows={[
              [c.fields.cups, supply?.cups, "cups"],
              [c.fields.distributor, supply?.distributor, "distributor"],
              [c.fields.address, supply?.address ? addressLine(supply.address, copy, locale) : null],
              [c.fields.power, fmt(c.powerValue, { kw: formatNumber(power.kw, locale) }), "power"],
              [c.fields.bono, home.bono ? c.bonoYes : c.bonoNo, "bono"],
            ]}
          />
        </SummaryCard>

        <SummaryCard {...editSection(STEP.price, c.cards.tariff)}>
          <Typography component="p" sx={{ ...subheadingSx, fontSize: "1.25rem" }}>
            {tariffCopy?.name}
          </Typography>
          {estimate && (
            <>
              <Typography sx={{ m: 0, mt: 0.5, color: colors.text, fontSize: "1.0625rem" }}>
                {fmt(c.estimate, { amount: formatMoney(estimate.total, locale) })}
              </Typography>
              <Typography sx={{ ...bodySx, mt: 0.5, fontSize: "0.875rem" }}>
                {fmt(c.estimateWith, {
                  kw: formatNumber(power.kw, locale),
                  usage: copy.price.usage[state.usage].label.toLowerCase(),
                })}
              </Typography>
            </>
          )}
        </SummaryCard>

        <SummaryCard {...editSection(STEP.details, c.cards.holder)}>
          <DefinitionList
            rows={[
              [c.fields.name, fullName(details)],
              [c.fields.document, documentLine(details, copy)],
              [c.fields.birth, formatDate(details.birth, locale)],
              [c.fields.phone, details.phone.trim()],
              [c.fields.email, details.email.trim()],
              [c.fields.holder, details.isHolder ? c.holderYes : c.holderNo, "holder"],
            ]}
          />
        </SummaryCard>
        <SummaryCard {...editSection(STEP.payment, c.cards.payment)}>
          <DefinitionList
            rows={[
              [c.fields.method, payment.method === "debit" ? c.methodDebit : c.methodTransfer, payment.method === "debit" ? "sepa" : null],
              payment.method === "debit" ? [c.fields.iban, maskIban(payment.iban)] : null,
            ].filter(Boolean)}
          />
        </SummaryCard>

        {/* Summary document */}
        <Box data-field="docRead" component="section" aria-labelledby="doc-title" sx={innerCardSx}>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1, flexWrap: "wrap", mb: 1 }}>
            <Typography id="doc-title" component="h2" sx={subheadingSx}>
              {c.docTitle}
            </Typography>
            <Pill tone={unlocked ? "mint" : "lilac"}>{unlocked ? c.docDone : c.docPending}</Pill>
          </Stack>
          <Typography sx={{ ...bodySx, fontSize: "0.9375rem", mb: 1.5 }}>{c.docLead}</Typography>
          <Button
            type="button"
            variant="outlined"
            onClick={() => setDialog("summary")}
            sx={{ ...secondaryButtonSx, width: { xs: "100%", sm: "auto" } }}
          >
            {unlocked ? c.docReopen : c.docOpen}
          </Button>
          {text("docRead") && (
            <Typography sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>{text("docRead")}</Typography>
          )}
        </Box>

        {/* Consents */}
        <Box component="section" aria-labelledby="consents-title" sx={innerCardSx}>
          <Typography id="consents-title" component="h2" sx={{ ...subheadingSx, mb: 0.5 }}>
            {c.consentsTitle}
          </Typography>
          {!unlocked && <Typography sx={{ ...bodySx, fontSize: "0.9375rem", mb: 1 }}>{c.consentsLocked}</Typography>}
          <Stack sx={{ gap: 0.5 }}>
            <CheckField id="consentAge" checked={review.consents.age} onChange={setConsent("age")} disabled={!unlocked} label={c.consentAge} error={text("consentAge")} />
            <CheckField
              id="consentPrivacy"
              checked={review.consents.privacy}
              onChange={setConsent("privacy")}
              disabled={!unlocked}
              error={text("consentPrivacy")}
              label={
                <Template
                  text={c.consentPrivacy}
                  parts={{
                    link: (
                      <Link href={privacyHref(locale)} target="_blank" rel="noopener noreferrer" sx={linkSx}>
                        {c.consentPrivacyLink}
                      </Link>
                    ),
                  }}
                />
              }
            />
            <CheckField
              id="consentTerms"
              checked={review.consents.terms}
              onChange={setConsent("terms")}
              disabled={!unlocked}
              error={text("consentTerms")}
              label={
                <Template
                  text={c.consentTerms}
                  parts={{
                    terms: linkButton("terms", c.consentTermsLink),
                    conditions: linkButton("conditions", c.consentConditionsLink),
                  }}
                />
              }
            />
            <CheckField
              id="consentWithdrawal"
              checked={review.consents.withdrawal}
              onChange={setConsent("withdrawal")}
              disabled={!unlocked}
              label={c.consentWithdrawal}
              error={text("consentWithdrawal")}
            />
          </Stack>

          <Typography component="h3" sx={{ ...subheadingSx, fontSize: "1rem", mt: 2.5 }}>
            {c.optionalTitle}
          </Typography>
          <Typography sx={{ ...bodySx, fontSize: "0.875rem", mb: 0.5 }}>{c.optionalNote}</Typography>
          <Stack sx={{ gap: 0.5 }}>
            <CheckField id="startEarly" checked={review.consents.startEarly} onChange={setConsent("startEarly")} disabled={!unlocked} label={c.startEarly} />
            <CheckField id="marketing" checked={review.consents.marketing} onChange={setConsent("marketing")} disabled={!unlocked} label={c.marketing} />
          </Stack>
        </Box>

        {/* Sign */}
        <Box component="section" aria-labelledby="sign-title" sx={innerCardSx}>
          <Typography id="sign-title" component="h2" sx={{ ...subheadingSx, mb: 0.75 }}>
            {c.signTitle}
          </Typography>
          <Typography sx={{ ...bodySx, fontSize: "0.9375rem", mb: 1.5 }}>{fmt(c.signLead, { phone })}</Typography>
          <Box data-field="sms">
            <Button
              type="button"
              variant="outlined"
              onClick={sendCode}
              disabled={!unlocked || sending}
              sx={{ ...secondaryButtonSx, width: { xs: "100%", sm: "auto" } }}
            >
              {sending ? c.sendingCode : review.smsSent ? c.resend : c.sendCode}
            </Button>
            {text("sms") && <Typography sx={{ m: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>{text("sms")}</Typography>}
          </Box>
          {review.smsSent && (
            <Stack sx={{ gap: 1.5, mt: 2 }}>
              <Typography role="status" sx={{ m: 0, color: colors.mint, fontSize: "0.9375rem" }}>
                {fmt(c.codeSent, { phone })}
              </Typography>
              <TextInput
                id="code"
                label={c.codeLabel}
                value={review.code}
                onChange={(value) => {
                  setCodeWrong(false);
                  patch("review", { code: value.replace(/\D/g, "").slice(0, 6) });
                }}
                onBlur={() => form.touch("code")}
                error={form.attempts > sentAt || review.code ? text("code") : undefined}
                inputMode="numeric"
                autoComplete="one-time-code"
                htmlInput={{ maxLength: 6 }}
              />
              <Typography sx={{ ...bodySx, fontSize: "0.875rem", color: colors.faint }}>
                {fmt(c.codeHint, { code: signupConfig.demoSmsCode })}
              </Typography>
            </Stack>
          )}
        </Box>
      </Stack>

      <DocumentDialog
        open={dialog === "summary"}
        onClose={() => setDialog(null)}
        title={copy.docs.summary.title}
        draftNote={copy.docs.draftNote}
        requireScroll
        done={review.docRead}
        onReachedEnd={markRead}
        hint={copy.docs.summary.scrollHint}
        doneLabel={copy.docs.summary.read}
        regionLabel={copy.docs.summary.scrollRegion}
        closeLabel={copy.docs.close}
      >
        <SummaryDocument />
      </DocumentDialog>

      <DocumentDialog
        open={dialog === "terms"}
        onClose={() => setDialog(null)}
        title={copy.docs.terms.title}
        draftNote={copy.docs.draftNote}
        closeLabel={copy.docs.close}
      >
        {copy.docs.terms.paragraphs.map((paragraph) => (
          <Typography key={paragraph} sx={{ ...bodySx, color: colors.text, mb: 1.5 }}>
            {paragraph}
          </Typography>
        ))}
      </DocumentDialog>

      <DocumentDialog
        open={dialog === "conditions"}
        onClose={() => setDialog(null)}
        title={copy.docs.conditions.title}
        draftNote={copy.docs.draftNote}
        closeLabel={copy.docs.close}
      >
        {tariffCopy && (
          <Typography sx={{ ...bodySx, color: colors.text, mb: 1.5, fontWeight: 600 }}>
            {fmt(copy.docs.conditions.intro, { tariff: tariffCopy.name })}
          </Typography>
        )}
        {copy.docs.conditions.paragraphs.map((paragraph) => (
          <Typography key={paragraph} sx={{ ...bodySx, color: colors.text, mb: 1.5 }}>
            {paragraph}
          </Typography>
        ))}
      </DocumentDialog>
    </StepShell>
  );
}
