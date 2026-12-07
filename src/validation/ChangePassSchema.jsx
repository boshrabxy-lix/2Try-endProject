import { t } from "i18next";
import * as yup from "yup";


export const changePasswordSchema = yup.object({
  current: yup.string().required(t("Current password is required")),

  newPassword: yup
    .string().required(t("New password is required")).min(6, t("Password must be at least 6 characters"))
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]+$/,
      t("Password must contain an uppercase letter, a lowercase letter, a number, and a special character")
    )
    .notOneOf(
      [yup.ref(t("current"))],
      t("New password must be different from current password")
    ),
  confirm: yup.string().required(t("Please confirm your new password")).oneOf([yup.ref("newPassword")], t("Passwords do not match")),
});