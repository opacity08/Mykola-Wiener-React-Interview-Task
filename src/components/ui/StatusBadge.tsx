import styled from "@emotion/styled";

type Props = {
  tone?: "neutral" | "success" | "warning";
};

export const StatusBadge = styled("span")<Props>`
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 700;

  ${({ tone, theme }) => {
    // theme it is MUI theme (Emotion integrated with MUI)
    const palette = theme.palette;

    switch (tone) {
      case "success":
        return `
          color: ${palette.success.contrastText};
          background: ${palette.success.main};
        `;
      case "warning":
        return `
          color: ${palette.warning.contrastText};
          background: ${palette.warning.main};
        `;
      default:
        return `
          color: ${palette.text.primary};
          background: ${palette.action.hover};
        `;
    }
  }}
`;
