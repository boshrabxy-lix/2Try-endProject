import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, TextField, Button, Container, Link, Stack, IconButton, InputAdornment, Alert, Chip, useTheme, } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VpnKeyOutlinedIcon from "@mui/icons-material/VpnKeyOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import RefreshIcon from "@mui/icons-material/Refresh";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import useEmailStore from "../../store/useEmailStore";
import useResetPass from "../../hooks/useResetPass";
import AuthNavbar from "../../components/authNavbar/AuthNavbar";
import Loader from "../../components/loader/Loader";
import { ResetPasswordSchema } from "../../validation/ResetPasswordSchema";
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';


export default function VerifyResetPasswordPage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const navigate = useNavigate();

  const email = useEmailStore((state) => state.email);
  const { mutate: resetPassword, isPending } = useResetPass();
  const [serverErrors, setServerErrors] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [digits, setDigits] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (!email) {
      navigate("/auth/Account/sendcode", { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting }, } = useForm({
    resolver: yupResolver(ResetPasswordSchema),
    mode: "onBlur", defaultValues: { code: "", newPassword: "", confirmPassword: "", },
  });

  const passwordValue = watch("newPassword") || "";

  const checks = [
    { label: "8+ chars / ٨ أحرف", met: passwordValue.length >= 8 },
    {
      label: "Upper & lower / أحرف متنوعة",
      met: /[a-z]/.test(passwordValue) && /[A-Z]/.test(passwordValue),
    },
    { label: "Special symbol / رمز خاص", met: /[^a-zA-Z0-9]/.test(passwordValue) },
  ];

  const score =
    (passwordValue.length >= 8 ? 1 : 0) +
    (/[a-z]/.test(passwordValue) && /[A-Z]/.test(passwordValue) ? 1 : 0) +
    (/\d/.test(passwordValue) ? 1 : 0) +
    (/[^a-zA-Z0-9]/.test(passwordValue) ? 1 : 0);

  const tierLabel = score === 0 ? "Awaiting Entry" : score <= 2 ? "Standard" : score === 3 ? "Strong" : "Vault Grade";

  const formatTimer = (totalSeconds) => {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const maskedEmail = email
    ? email.replace(/^(.{1,4}).*(@.*)$/, (_, first, domain) => `${first}••••${domain}`)
    : "••••@lumina.com";

  const syncDigits = (nextDigits) => {
    setDigits(nextDigits);
    setValue("code", nextDigits.join(""), { shouldValidate: true });
  };

  const handleDigitChange = (index, value) => {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = clean;
    syncDigits(next);
    if (clean && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 4 }, (_, i) => pasted[i] || "");
    syncDigits(next);
    inputsRef.current[Math.min(pasted.length, 3)]?.focus();
  };

  const handleResendCode = () => {
    setSecondsLeft(120);
    setServerErrors([]);
  };

  const onSubmit = ({ code, newPassword }) => {
    setServerErrors([]);
    resetPassword(
      {
        email: email?.trim(),
        code: code?.trim(),
        newPassword,
      },
      {
        onSuccess: () => {
          Swal.fire({
            icon: "success",
            title: t("The Password Reset Successfully"),
            text: t("Go To Login Page"),
            confirmButtonText: t("Okay"),
          }).then(() => {
            navigate("/auth/");
          });
        },
        onError: (err) => {
          const apiErrors = err?.response?.data?.errors;
          const fallbackMessage =
            err?.response?.data?.message || t("Failed to reset password");

          if (apiErrors) {
            const formattedErrors = Array.isArray(apiErrors)
              ? apiErrors
              : Object.values(apiErrors).flat();
            setServerErrors(formattedErrors);
          } else {
            setServerErrors([fallbackMessage]);
          }
        },
      }
    );
  };

  const fieldInputSx = {
    "& .MuiInputBase-root": {
      height: 52,
      borderRadius: "12px",
      backgroundColor: mode === "light" ? "#F4F8FB" : "rgba(255,255,255,0.04)",
      transition: "box-shadow 0.2s ease, border-color 0.2s ease",
      "& fieldset": {
        borderColor: mode === "light" ? "#DCE6EF" : "rgba(255,255,255,0.12)",
      },
      "&:hover fieldset": {
        borderColor: mode === "light" ? "#B8C7D9" : "rgba(255,255,255,0.24)",
      },
      "&.Mui-focused": {
        boxShadow: "0 0 0 3px rgba(139, 92, 246, 0.14)",
      },
      "&.Mui-focused fieldset": {
        borderWidth: "1.5px",
        borderColor: mode === "light" ? "#7C3AED" : "secondary.main",
      },
      "&.Mui-error fieldset": {
        borderWidth: "1.5px",
        borderColor: "#DC2626",
      },
    },
    "& .MuiFormHelperText-root": {
      mx: 0.5,
      mt: 0.6,
      fontSize: "12px",
      fontWeight: 500,
    },
  };

  return (
    <Box component="section" sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <AuthNavbar />
      <Container maxWidth="sm">
        <Box
          sx={{
            p: { xs: 3, sm: 5 }, borderRadius: 4, textAlign: "center", border: "1px solid",
            boxShadow: "0 20px 50px rgba(47, 62, 70, 0.08)", backdropFilter: "blur(12px)",
            backgroundColor: mode === "light" ? "rgba(255, 255, 255, 0.95)" : "background.paper",
            borderColor: mode === "light" ? "rgba(208, 169, 254, 0.25)" : "rgba(255, 255, 255, 0.08)",
          }}
        >
          <Box sx={{
            position: "relative", width: 68, height: 68, mx: "auto", mb: 2.5,
            borderRadius: "50%", p: "2px",
            background: "linear-gradient(135deg, rgba(134, 225, 255, 0.75) 0%, rgba(226, 232, 240, 0.6) 50%, rgba(208, 169, 254, 0.75) 100%)",
            boxShadow: "0 10px 24px rgba(148, 163, 184, 0.14)",
          }}
          >
            <Box sx={{
              width: "100%", height: "100%", borderRadius: "50%", color: mode === "light" ? "primary.dark" : "primary.main",
              backgroundColor: mode === "light" ? "#FBFDFF" : "background.paper",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
            >
              <VerifiedUserIcon fontSize="medium" />
            </Box>
          </Box>

          <Typography variant="caption" sx={{ fontWeight: 500, color: mode === 'light' ? 'secondary.dark' : 'secondary.main', textTransform: "uppercase", display: "block", mb: 1, }}
          >
            KASHOP MAISON · PRIVATE KEY
          </Typography>

          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5, fontSize: { xs: '20px', md: '30px' } }}>
            Verify & Reset Password
          </Typography>

          <Typography
            variant="subtitle1" sx={{ fontWeight: 600, color: mode === "light" ? "primary.dark" : "primary.main", mb: 1, fontSize: { xs: '16px', md: '22px' } }}
          >
            التحقق وإعادة تعيين كلمة المرور
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.5, lineHeight: 1.6 }}>
            A 4-digit private key was sent to{" "}
            <Box component="span" sx={{ fontWeight: 700, color: mode === "light" ? "primary.dark" : "primary.main" }}>
              {maskedEmail}
            </Box>
            . then establish your new credentials.
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3.5, lineHeight: 1.6 }}>
            أدخل رمز التحقق المكون من 4 أرقام المرسل إلى بريدك الإلكتروني، ثم قم بتعيين كلمة المرور الجديدة.
          </Typography>

          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2.5} sx={{ mb: 3, textAlign: "left" }}>
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.85, px: 0.25, }} >
                  <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", }} > VERIFICATION CODE </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600, }}> رمز التحقق </Typography>
                </Box>
                <input type="hidden" {...register("code")} />

                <Stack direction="row" spacing={{ xs: 1.25, sm: 1.75 }} onPaste={handlePaste} sx={{ mb: 1.5, justifyContent: "center" }}
                >
                  {digits.map((digit, idx) => {
                    const isActive = Boolean(digit);
                    return (
                      <TextField
                        key={idx}
                        inputRef={(el) => (inputsRef.current[idx] = el)}
                        value={digit}
                        disabled={isSubmitting || isPending}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                        error={!!errors.code}
                        slotProps={{
                          htmlInput: {
                            maxLength: 1,
                            inputMode: "numeric",
                            "aria-label": `Digit ${idx + 1}`,
                            style: {
                              textAlign: "center", fontSize: 22, fontWeight: 700, padding: "14px 0",
                            },
                          },
                        }}
                        sx={{
                          width: { xs: 54, sm: 62 },
                          "& .MuiInputBase-root": {
                            backgroundColor: isActive ? mode === "light" ? "#cae6f7" : "rgba(255,255,255,0.08)"
                              : mode === "light" ? "#d9eaf885" : "rgba(255, 255, 255, 0.22)",
                            borderRadius: "12px", color: "text.primary",
                            "& fieldset": { border: "none" },
                            "&.Mui-focused": {
                              boxShadow: "0 8px 20px rgba(134, 225, 255, 0.35)",
                            },
                            "&.Mui-focused fieldset": {
                              border: "1.5px solid",
                              borderColor: "primary.main",
                            },
                            "&.Mui-error fieldset": {
                              border: "1.5px solid",
                              borderColor: "error.main",
                            },
                          },
                        }}
                      />
                    );
                  })}
                </Stack>

                {errors.code?.message && (
                  <Typography variant="caption" color="error" sx={{ display: "block", textAlign: "center", mb: 1, fontWeight: 600 }} >
                    • {errors.code.message}
                  </Typography>
                )}

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 0.25 }}>
                  <Button
                    type="button"
                    size="small"
                    onClick={handleResendCode}
                    disabled={isSubmitting || isPending || secondsLeft > 0}
                    startIcon={<RefreshIcon sx={{ fontSize: 14 }} />}
                    sx={{ p: 0, minWidth: "auto", fontSize: "12px", fontWeight: 700, textTransform: "none", color: mode === "light" ? "primary.dark" : "primary.main", }}
                  >
                    Resend Code / إعادة إرسال الرمز
                  </Button>

                  <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary" }}>
                    {formatTimer(secondsLeft)}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.85, px: 0.25, }} >
                  <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", }} >
                    NEW PASSWORD
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>كلمة المرور الجديدة</Typography>
                </Box>

                <TextField
                  fullWidth
                  placeholder="••••••••••••"
                  type={showPassword ? "text" : "password"}
                  {...register("newPassword")}
                  error={!!errors.newPassword}
                  helperText={errors.newPassword?.message}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <VpnKeyOutlinedIcon sx={{ fontSize: 19, }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                            aria-label="toggle password visibility"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={fieldInputSx}
                />
              </Box>

              <Box sx={{
                p: 2, borderRadius: "14px", border: "1px solid",
                borderColor: mode === "light" ? "rgba(208, 169, 254, 0.25)" : "rgba(255, 255, 255, 0.08)",
                backgroundColor: mode === "light" ? "rgba(248, 250, 252, 0.9)" : "rgba(255, 255, 255, 0.03)",
              }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.25 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <VerifiedOutlinedIcon sx={{ fontSize: 16, color: mode === "light" ? "primary.dark" : "primary.main" }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary" }}>
                      Security Tier:{" "}
                      <Box component="span" sx={{ color: "text.primary" }}> {tierLabel} </Box>
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary" }}>
                    {score} / 4
                  </Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, mb: 1.5 }}>
                  {[0, 1, 2, 3].map((segment) => (
                    <Box
                      key={segment}
                      sx={{
                        height: 5,
                        borderRadius: 999,
                        transition: "background-color 0.25s ease",
                        backgroundColor:
                          segment < score
                            ? mode === "light" ? "#0E7490" : "primary.main"
                            : mode === "light" ? "#E2E8F0" : "rgba(255,255,255,0.12)",
                      }}
                    />
                  ))}
                </Box>

                <Stack direction={{ xs: 'column', md: "row" }} flexWrap="wrap" gap={1}>
                  {checks.map((item) => (
                    <Chip
                      key={item.label}
                      size="small"
                      icon={
                        item.met ? (
                          <CheckCircleIcon sx={{ fontSize: "14px " }} />
                        ) : (
                          <RadioButtonUncheckedIcon sx={{ fontSize: "14px !important" }} />
                        )
                      }
                      label={item.label}
                      color={item.met ? "success" : "default"}
                      variant={item.met ? "filled" : "outlined"}
                      sx={{ fontSize: "11px", height: 24 }}
                    />
                  ))}
                </Stack>
              </Box>

              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.85, px: 0.25, }} >
                  <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", }} >
                    CONFIRM NEW PASSWORD
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>تأكيد كلمة المرور الجديدة</Typography>
                </Box>

                <TextField
                  fullWidth
                  placeholder="••••••••••••"
                  type={showConfirm ? "text" : "password"}
                  {...register("confirmPassword")}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlinedIcon sx={{ fontSize: 19, }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirm((prev) => !prev)}
                            edge="end"
                            aria-label="toggle confirm password visibility"
                          >
                            {showConfirm ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={fieldInputSx}
                />
              </Box>

              <Alert
                severity="info"
                icon={<ErrorOutlineOutlinedIcon sx={{ fontSize: 20 }} />}
                sx={{
                  borderRadius: "12px", textAlign: "left", border: "1px solid",

                  borderColor: mode === "light" ? "rgba(208, 169, 254, 0.22)" : "rgba(255, 255, 255, 0.08)",
                  backgroundColor: mode === "light" ? "rgba(244, 248, 251, 0.85)" : "rgba(255, 255, 255, 0.03)",
                  color: mode === "light" ? "primary.dark" : "primary.main",
                  "& .MuiAlert-icon": { color: mode === "light" ? "primary.dark" : "primary.main" },

                }}
              >
                <Typography variant="caption" sx={{ display: "block", fontWeight: 700, color: "text.primary", lineHeight: 1.45 }}>
                  All active sessions on other devices will be securely concluded.
                </Typography>
                <Typography variant="caption" sx={{ display: "block", color: "text.secondary", lineHeight: 1.45 }}>
                  سيتم تسجيل الخروج تلقائياً من جميع الأجهزة النشطة الأخرى لأمانك.
                </Typography>
              </Alert>
            </Stack>

            {serverErrors.length > 0 && (
              <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2, textAlign: "left" }}>
                {serverErrors.map((msg, idx) => (
                  <Typography key={idx} variant="body2" color="error" sx={{ fontSize: "0.85rem" }}>
                    • {msg}
                  </Typography>
                ))}
              </Alert>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={isSubmitting || isPending}
              endIcon={!isSubmitting || isPending && <ArrowForwardIcon className="arrow-icon" sx={{ transition: "transform 0.3s ease" }} />}
              sx={{
                height: 50, borderRadius: 999, fontWeight: 500, letterSpacing: 0.8, color: "#FFFFFF", fontSize: '14px',
                backgroundImage: "linear-gradient(90deg, #5B2B82 0%, #2C5E7A 55%, #0F766E 100%)",
                boxShadow: "0 12px 24px rgba(44, 94, 122, 0.25)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                "&:hover": {
                  boxShadow: "0 16px 30px rgba(91, 43, 130, 0.32)",
                  "& .arrow-icon": { transform: "translateX(5px)" },
                },
                '& > *': {
                  transform: 'scale(0.8)',
                  transformOrigin: 'center center',
                },
                "&.Mui-disabled": {
                  opacity: 0.85,
                  color: "secondary.dark",
                  backgroundImage: (theme) =>
                    `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.secondary.main} 100%)`,
                },
              }}
            >
              {isSubmitting || isPending ? <Loader /> : "VERIFY & UPDATE PASSWORD | تحقق وحدّث كلمة المرور"}
            </Button>
          </Box>

          <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: "center" }}>
            <Link
              component={RouterLink}
              to="/auth"
              underline="none"
              sx={{
                display: "inline-flex", alignItems: "center", gap: 0.75,
                fontSize: "12px", fontWeight: 600, color: "text.secondary",
                "&:hover": { color: "text.primary" },
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 15 }} />
              Cancel and return to login · إلغاء والعودة لتسجيل الدخول
            </Link>
          </Stack>
        </Box>

      </Container>

      <Box sx={{ mx: 6, my: 4, px: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 3 }}>
          <Typography variant="caption" sx={{ fontSize: "10px", letterSpacing: 1, }}>
            REF: LUM-SEC-092-A
          </Typography>
          •
          <Box>
            <VerifiedUserOutlinedIcon fontSize="xsmall" sx={{ color: mode == 'light' ? 'primary.dark' : 'primary.main', fontSize: "14px", mx: 1 }} />
            <Typography variant="caption" sx={{ fontSize: "10px", letterSpacing: 1, }}>
              256-BIT CLIENT ENCRYPTION
            </Typography>
          </Box>

        </Box>

        <Box component="footer" sx={{ mt: 1.5, px: 1, display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "space-between", alignItems: "center" }} >
          <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "10px", letterSpacing: 0.8 }}> © LUMINA MAISON. ALL RIGHTS RESERVED.• </Typography>

          <Stack direction="row" spacing={2}>
            <Link component={RouterLink} to="/privacy" variant="caption" underline="none" sx={{ fontSize: "10px", fontWeight: 600, color: "text.primary" }}>
              PRIVACY CONCIERGE •
            </Link>

            <Link component={RouterLink} to="/support" variant="caption" underline="none" sx={{ fontSize: "10px", fontWeight: 600, color: "text.primary" }}>
              CLIENT CARE
            </Link>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}