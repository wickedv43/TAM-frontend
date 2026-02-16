export type LabelProps = {
  label?: string
  id?: string
}

export const Label = ({ label, id }: LabelProps) => {
  return label ? (
    <label
      className="px-3 text-xs leading-3.75 text-(--color-text-secondary) uppercase"
      htmlFor={id}
    >
      {label}
    </label>
  ) : null
}
