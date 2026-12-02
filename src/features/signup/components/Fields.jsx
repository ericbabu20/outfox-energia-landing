import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { choiceLabelSx, choiceSx, colors, inputSx, legendSx } from "./fieldSx";
import { InfoTip } from "./InfoTip";

/**
 * Form fields for the signup screens. Every field has a visible label and
 * sits in a wrapper with `data-field={id}`, which is how the error summary
 * finds it to move focus there.
 */

/** Move keyboard focus to a field by the id it was given. */
export function focusField(id) {
  const root = document.querySelector(`[data-field="${id}"]`);
  if (!root) return;
  const target =
    root.querySelector('input:checked:not([aria-hidden="true"])') ??
    root.querySelector(
      '[role="combobox"], input:not([type="hidden"]):not([aria-hidden="true"]):not([disabled]), textarea, button:not([disabled])',
    ) ??
    root;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.focus?.({ preventScroll: true });
  target.scrollIntoView?.({ block: "center", behavior: reduce ? "auto" : "smooth" });
}

export function TextInput({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  help,
  type = "text",
  autoComplete,
  inputMode,
  required = true,
  disabled = false,
  htmlInput,
  info,
}) {
  return (
    <Box data-field={id}>
      <TextField
        id={id}
        name={id}
        label={label}
        value={value}
        type={type}
        autoComplete={autoComplete}
        disabled={disabled}
        fullWidth
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        error={Boolean(error)}
        helperText={error || help || undefined}
        slotProps={{
          htmlInput: { inputMode, "aria-required": required || undefined, ...htmlInput },
          inputLabel: type === "date" ? { shrink: true } : undefined,
          input: info
            ? { endAdornment: <InputAdornment position="end"><InfoTip tip={info} /></InputAdornment> }
            : undefined,
        }}
        sx={inputSx}
      />
    </Box>
  );
}

export function SelectInput({ id, label, value, onChange, onBlur, options, error, help, required = true }) {
  return (
    <Box data-field={id}>
      <TextField
        select
        id={id}
        name={id}
        label={label}
        value={value}
        fullWidth
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        error={Boolean(error)}
        helperText={error || help || undefined}
        slotProps={{ htmlInput: { "aria-required": required || undefined } }}
        sx={inputSx}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}

export function CheckField({ id, checked, onChange, label, error, disabled = false }) {
  return (
    <Box data-field={id}>
      <FormControl error={Boolean(error)} component="div" sx={{ width: "100%" }}>
        <FormControlLabel
          sx={choiceLabelSx}
          disabled={disabled}
          control={
            <Checkbox
              id={id}
              checked={checked}
              onChange={(event) => onChange(event.target.checked)}
              sx={choiceSx}
              slotProps={{ input: { "aria-describedby": error ? `${id}-error` : undefined } }}
            />
          }
          label={label}
        />
        {error && (
          <FormHelperText id={`${id}-error`} sx={{ ml: "34px", mt: 0, color: colors.error, fontSize: "0.875rem" }}>
            {error}
          </FormHelperText>
        )}
      </FormControl>
    </Box>
  );
}

/** A group of radio buttons with a visible legend. `options`: [{ value, label, help? }]. */
const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

/** `hideLegend`: keep the legend for screen readers when a heading above already says the same thing. */
export function RadioField({ id, legend, value, onChange, options, error, row = false, help, hideLegend = false, info }) {
  return (
    <Box data-field={id}>
      <FormControl component="fieldset" error={Boolean(error)} sx={{ width: "100%" }}>
        <FormLabel component="legend" sx={hideLegend ? { ...legendSx, ...visuallyHidden } : legendSx}>
          {legend}
          {info && !hideLegend && <InfoTip tip={info} />}
        </FormLabel>
        {help && (
          <FormHelperText id={`${id}-help`} sx={{ ml: 0, mt: 0, mb: 0.5, color: colors.muted, fontSize: "0.875rem" }}>
            {help}
          </FormHelperText>
        )}
        <RadioGroup
          row={row}
          name={id}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={error ? `${id}-error` : help ? `${id}-help` : undefined}
        >
          {options.map((option) => (
            <Box key={option.value} sx={{ mb: option.help ? 0.5 : 0 }}>
              <FormControlLabel
                value={option.value}
                control={<Radio sx={choiceSx} />}
                label={option.label}
                sx={choiceLabelSx}
              />
              {option.help && (
                <Box sx={{ ml: "34px", mt: "-4px", color: colors.muted, fontSize: "0.875rem", lineHeight: 1.45 }}>
                  {option.help}
                </Box>
              )}
            </Box>
          ))}
        </RadioGroup>
        {error && (
          <FormHelperText id={`${id}-error`} sx={{ ml: 0, color: colors.error, fontSize: "0.875rem" }}>
            {error}
          </FormHelperText>
        )}
      </FormControl>
    </Box>
  );
}
