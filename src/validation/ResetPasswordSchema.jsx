import { t } from "i18next";
import * as yup from "yup";

export const ResetPasswordSchema = yup.object({
  code: yup.string().required(t("Code is required")).trim().matches(/^[0-9]{4}$/, t("Code must contain a 4 Digit")),
  newPassword: yup.string().required(t("New password is required")).min(6, t("Password must be at least 6 characters"))
    .matches(/[a-z]/, "Passwords must have at least one lowercase ('a'-'z').")
    .matches(/[A-Z]/, "Passwords must have at least one uppercase ('A'-'Z').")
    .matches(/\d/, "Passwords must have at least one digit ('0'-'9').")
    .matches(
      /[^a-zA-Z0-9]/,
      "Passwords must have at least one non alphanumeric character."
    ),
     confirmPassword: yup
      .string()
      .required(t("Please confirm your new password"))
      .oneOf([yup.ref("newPassword")], t("Passwords must match")),
});