import { useFormik, yupToFormErrors } from "formik";
import Button from "../Components/UI/Button";
import Card from "../Components/UI/Card";
import Input from "../Components/UI/Input";
import Select from "../Components/UI/Select";
import * as yup from "yup";
import { useState } from "react";
import { useRegister } from "../hooks/useAuthMutations";
import { Link, useNavigate } from "react-router-dom";
export default function RegisterPage() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [generalError, setGeneralError] = useState(null);

  const validationSchema = yup.object().shape({
    name: yup.string().required("Full Name is requierd."),
    email: yup
      .string()
      .email("Pleasd Enter Eamil Valid")
      .required("Email is required"),
    password: yup
      .string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
        "Please enter letter uppercase and lowercase and 6 digit",
      )
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .oneOf(
        [yup.ref("password")],
        "Please confirm password match with password",
      )
      .required("This input is required"),
    role: yup.string().required("Confirm password is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "jobseeker",
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  async function handleSubmit(forms) {
    try {
      await registerMutation.mutateAsync(forms);
      navigate('/');
    } catch (err) {
      setGeneralError(err.message);
    }
  }

  return (
    <>
      <div className="max-w-2xl mx-auto py-12 bg-white dark:bg-gray-900 rounded-xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create New Account
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Join thousands of developers
          </p>
        </div>
        <Card className="p-6">
          {generalError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-lg">
              {generalError}
            </div>
          )}
          <form action="#" className="space-y-4" onSubmit={formik.handleSubmit}>
            <Input
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && formik.errors.name}
              label="Enter Your Full Name"
              name="name"
              type="text"
              placeholder="Enter Your Full Name"
            />
            <Input
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
              label="Enter Your Email Address"
              name="email"
              type="email"
              placeholder="Enter Your Email Address"
            />
            <Input
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && formik.errors.password}
              label="Enter Your Password"
              name="password"
              type="password"
              placeholder="Enter Your Password"
            />
            <Input
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmPassword && formik.errors.confirmPassword
              }
              label="Enter Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Enter Confirm Password"
            />
            <Select
              value={formik.values.role}
              onChange={(value) => formik.setFieldValue("role", value)}
              onBlur={() => formik.setFieldTouched("role", true)}
              error={formik.touched.role && formik.errors.role}
              name="role"
              label="I am a..."
              options={[
                { value: "jobseeker", label: "Job Seeker - Looking For Work" },
                { value: "employer", label: "Employer - Hiring Developers" },
              ]}
            />
            <Button type="submit" className="w-full">
              Creaate Account
            </Button>
          </form>
        </Card>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Already Have an account?
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
}
