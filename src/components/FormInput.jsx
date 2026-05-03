import { TextField } from '@mui/material';

export default function FormInput({ name, label, values, errors, onChange, ...props }) {
  return (
    <TextField
      fullWidth
      name={name}
      label={label}
      value={values[name]}
      onChange={onChange}
      error={Boolean(errors[name])}
      helperText={errors[name]}
      {...props}
    />
  );
}
