import { t } from "i18next";
import * as yup from "yup";

export const ChangeEmailSchema = yup.object({
    currentEmail: yup.string().email(t("Current email must be a valid email")).trim().required(t("Current email is required")),
    newEmail: yup.string().email(t("New email must be a valid email")).trim().required(t("New email is required"))
        .notOneOf([yup.ref("currentEmail")], t("New email must be different from current email")),
});