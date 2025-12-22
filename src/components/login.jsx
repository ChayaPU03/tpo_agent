import React, { useState, useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Logo from "../assets/loginDLogo.svg";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/config";
import { useSnackbar } from "../providers/SnackbarContext";

// Validation schema
const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().required("Required"),
  remember: Yup.boolean(),
});

function Login({ name: welcomeText }) {
  const { showSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const [errormessage, setErrormessage] = useState("");
  const [typedWelcome, setTypedWelcome] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTypedWelcome(welcomeText.slice(0, i));
      if (i >= welcomeText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);
  

  const loginUser = async (email, password) => {
    const formData = new FormData();
    formData.append("username", email);
    formData.append("password", password);
    // setTimeout(() => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showSnackbar(data?.message || "Login failed", "error");
        throw new Error(data.message || "Login failed");
      }
      showSnackbar(data?.message || "Login Successful", "success");
      return data;
    } catch (error) {
      throw error;
    }
    // }, 3000)
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100wh",
        display: "flex",
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "60%",
          backgroundColor: "black",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={Logo}
          alt="Logo"
          style={{ maxWidth: "30%", maxHeight: "auto" }}
        />
      </Box>
      {/* Login Card */}
      <Box
        sx={{
          width: "40%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <Typography variant="h5" fontWeight="bold" ml={2}>
            {typedWelcome}
          </Typography>
          <Card sx={{ maxWidth: 325, boxShadow: "none" }}>
            <CardContent>
              <Typography variant="h5" fontWeight="medium" mb={1}>
                Login
              </Typography>
              <Formik
                initialValues={{
                  email: "",
                  password: "",
                  remember: false,
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, { setSubmitting, setErrors }) => {
                  try {
                    setLoading(true);
                    await new Promise((resolve) => setTimeout(resolve, 2000));
                    const data = await loginUser(
                      values?.email,
                      values?.password
                    );
                    console.log("data", data);
                    // localStorage.setItem("status", data?.status);
                    // localStorage.setItem("user", values?.email);
                    if (data?.status === "success") {
                      Object.entries(data).forEach(([key, value]) => {
                        localStorage.setItem(
                          key,
                          typeof value === "object"
                            ? JSON.stringify(value)
                            : value
                        );
                      });
                      // window.location.href = "/home";
                      navigate("/dashboard");
                    } else {
                      setErrormessage(data?.message);
                    }
                  } catch (error) {
                    console.error("Login error:", error);
                    setErrors({ password: error?.message });
                  } finally {
                    setLoading(false);
                    setSubmitting(false);
                  }
                }}
              >
                {({
                  values,
                  handleChange,
                  handleBlur,
                  touched,
                  errors,
                  handleSubmit,
                }) => (
                  <form onSubmit={handleSubmit}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Email ID"
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email && Boolean(errors.email)}
                      helperText={touched.email && errors.email}
                      margin="dense"
                    />
                    <TextField
                      fullWidth
                      size="small"
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.password && Boolean(errors.password)}
                      helperText={touched.password && errors.password}
                      margin="dense"
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={togglePasswordVisibility}
                              edge="end"
                              aria-label="toggle password visibility"
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      size="medium"
                      disabled={loading}
                      sx={{
                        mt: "10px",
                        textTransform: "capitalize",
                        backgroundColor: "black",
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: "white" }} />
                      ) : (
                        "Login"
                      )}
                    </Button>
                  </form>
                )}
              </Formik>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}

export default Login;
