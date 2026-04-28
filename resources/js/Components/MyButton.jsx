import Button from '@mui/joy/Button';

const variantStyles = {
  solid: {
    backgroundColor: 'var(--primary600)',
    color: 'var(--bg-white)',
    border: 'none',
    '&:hover': {
      backgroundColor: 'var(--primary700)',
    },
  },
  soft: {
    backgroundColor: 'var(--primary500)',
    color: 'var(--bg-white)',
    border: 'none',
    '&:hover': {
      backgroundColor: 'var(--primary600)',
    },
  },
  outlined: {
    backgroundColor: 'transparent',
    color: 'var(--primary500)',
    border: '1.5px solid var(--primary500)',
    '&:hover': {
      backgroundColor: 'var(--primary500)',
      color: 'var(--bg-write)',
    },
  },
};

export default function MyButton({
  nom,
  iconLeft,
  iconRight,
  variant = 'soft',
  sx,
  ...props
}) {
  return (
    <Button
      variant="plain"
      startDecorator={iconLeft}
      endDecorator={iconRight}
      sx={{
        px: 4,
        ...variantStyles[variant],
        ...sx,
      }}
      {...props}
    >
      {nom}
    </Button>
  );
}