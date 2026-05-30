import { useFormik } from "formik";
import Button from "../Components/UI/Button";
import Card from "../Components/UI/Card";
import Input from "../Components/UI/Input";
import * as yup from "yup";
import { useState } from "react";
import { useLogin } from "../hooks/useAuthMutations";
import { Link, replace, useLocation, useNavigate } from "react-router-dom";
export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location?.state?.from?.pathname || '/';
  const [generalError, setGeneralError] = useState(null);
  const loginMutation = useLogin();

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Please Enter Email Valid")
      .required("Email is required"),
    password: yup
      .string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
        "Please enter letter uppercase and lowercase and 6 digit",
      )
      .required("This input is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  async function handleSubmit(form) {
    try {
      await loginMutation.mutateAsync(form);
      navigate(redirectTo, {replace: true});
    } catch (err) {
      setGeneralError(err.message);
    }
  }

  return (
    <>
      <div className="max-w-2xl mx-auto py-12 bg-white dark:bg-gray-900 rounded-xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Sign in to your account
          </p>
        </div>
        <Card className="p-6">
          <form action="#" className="space-y-4" onSubmit={formik.handleSubmit}>
            {generalError && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-lg">
                {generalError}
              </div>
            )}
            <Input
              label="Enter Your Email Address"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
              type="email"
              placeholder="Enter Your Email Address"
            />
            <Input
              label="Enter Your Password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && formik.errors.password}
              type="password"
              placeholder="Enter Your Password"
            />
            <Button type="submit" className="w-full">
              Log In
            </Button>
          </form>
        </Card>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">Don't have an account <Link to='/register' className="text-blue-600 dark:text-blue-400 hover:underline">Register</Link></p>
      </div>
    </>
  );
}
