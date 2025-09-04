import React from 'react';
import BannerImage from '../../Assets/home-banner-child-image.png';
import BannerBackground from '../../Assets/home-banner-background.png';
import { ErrorMessage, Field, Form, FormikProvider } from 'formik';
import Header from '../Header';
import { FiArrowRight } from 'react-icons/fi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';


const LoginPage = () => {

  const navigate = useNavigate();

  const validation = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),

    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: validation,
    onSubmit: async (values) => {

      try {
        const response = await axios.post("http://localhost:2525/jwt-security/auth/login", values);

        const { detail, status } = response?.data;

        if (status === 200) {

          const jwtTokenData = jwtDecode(JSON.stringify(response?.data?.token));

          localStorage.setItem("accessToken", response?.data?.token);
          localStorage.setItem("expiresIn", response?.data?.expiresIn);
          localStorage.setItem("tokenData", JSON.stringify(jwtTokenData));

          Swal.fire({
            text: detail,
            icon: "success"
          });

          navigate("/StaffReport");
        }
      } catch (error) {

        if (error.response) {

          if (error.response.status === 401) {
            Swal.fire({
              text: error?.response?.data?.description,
              icon: "info"
            });
          } else {

          }
        } else {

        }
      }

    },
    validateOnChange: true,
    validateOnBlur: true,
  });

  return (
    <div>
      <Header />
      <div className="login-container">
        <div className="home-image-section">
          <img src={BannerImage} alt="Banner" className="banner-image" />
        </div>

        <div className="form-container">
          <FormikProvider value={formik}>
            <div className="form-login">
              <Form className="login-form" onSubmit={formik.handleSubmit}>
                <h6 className="login-heading">Admin Login</h6>

                <div className="form-group">
                  <Field
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter Email"
                    autoComplete="email"
                  />
                  <ErrorMessage name="email" component="div" className="text-error" />
                </div>

                <div className="form-group">
                  <Field
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Password"
                    autoComplete="password"
                  />
                  <ErrorMessage name="password" component="div" className="text-error" />
                </div>

                <button className="secondary-button" type="submit">
                  Log In <FiArrowRight />
                </button>
              </Form>
            </div>
          </FormikProvider>
        </div>
      </div>

      <div className="home-bannerImage-container">
        <img src={BannerBackground} alt="Banner Background" />
      </div>
    </div>
  );
};

export default LoginPage;
