import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useCreateJob, useJobs } from "../hooks/useJobs";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import Card from "../Components/UI/Card";
import Input from "../Components/UI/Input";
import Select from "../Components/UI/Select";
import Textarea from "../Components/UI/Textarea";
import Button from "../Components/UI/Button";
export default function CraeteJobPage() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const createMutation = useCreateJob();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const validationSchema = yup.object().shape({
    title: yup.string().required("Please Enter Title Jobs"),
    company: yup.string().required("Please Enter Company"),
    location: yup.string().required("Please Enter Location Job"),
    type: yup.string().required("Please Enter Type Job"),
    workMode: yup.string().required("Please Enter Work Mode"),
    level: yup.string().required("Please Enter Level Job"),
    salary: yup.string().required("Please Enter Salary Job"),
    stack: yup.string().required("Please Enter Stack Or Tech Job"),
    description: yup.string().required("Please Enter Description Job"),
    requirements: yup.string().required("Please Enter Requirements Job"),
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      company: "",
      location: "",
      type: "Full-time",
      workMode: "",
      level: "Junior",
      salary: "",
      stack: "",
      description: "",
      requirements: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  async function handleSubmit(form) {
    const stackArr = form.stack
      .split(",")
      .map((s) => s.trim()).filter(Boolean);
    const reqArr = form.requirements
      .split("\n")
      .map((r) => r.trim()).filter(Boolean);

    try {
      const newJob = await createMutation.mutateAsync({
        ...form,
        stack: stackArr,
        requirements: reqArr,
        companyId: user.id,
      });
      setSuccess(true);
      setTimeout(() => navigate(`/jobs/${newJob.id}`));
    } catch (e) {
      setError(e.message);
    }
  }
  if (success) {
    return (
      <>
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold">
            <FontAwesomeIcon
              icon={faCheck}
              className="text-green-500 text-2xl"
            />
            Job Posted
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Redirecting To Your Job...
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Post A Job
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Fill in the details to attract the best candidates
          </p>
        </div>
        <Card className="p-6">
          <form action="#" onSubmit={formik.handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2">
              <Input
                label={`Job Title *`}
                name={"title"}
                placeholder="Frontend Developer"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && formik.errors.title}
              />
              <Input
                label={`Company *`}
                name={"company"}
                placeholder="Instabug"
                value={formik.values.company}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.company && formik.errors.company}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2">
              <Input
                label={`Location*`}
                name={"location"}
                placeholder="Cairo,Egypt"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.location && formik.errors.location}
              />
              <Input
                label={`Salary *`}
                name={"salary"}
                placeholder="$3000 - $5000"
                value={formik.values.salary}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.salary && formik.errors.salary}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2">
              <Select
                value={formik.values.type}
                name={"type"}
                label={"Type"}
                onChange={(value) => formik.setFieldValue("type", value)}
                onBlur={() => formik.setFieldTouched("type", true)}
                error={formik.errors.type && formik.touched.type}
                options={[
                  {
                    value: "Full-time",
                    label: "Full-time",
                  },
                  {
                    value: "Part-time",
                    label: "Part-time",
                  },
                  {
                    value: "Freelance",
                    label: "Freelance",
                  },
                ]}
              />
              <Select
                value={formik.values.workMode}
                name={"workMode"}
                label={"Work Mode"}
                onChange={(value) => formik.setFieldValue("workMode", value)}
                onBlur={() => formik.setFieldTouched("workMode", true)}
                error={formik.errors.workMode && formik.touched.workMode}
                options={[
                  {
                    value: "Remote",
                    label: "Remote",
                  },
                  {
                    value: "On-site",
                    label: "On-site",
                  },
                  {
                    value: "Hybrid",
                    label: "Hybrid",
                  },
                ]}
              />
            </div>
            <Select
              value={formik.values.level}
              name={"level"}
              label={"Level"}
              onChange={(value) => formik.setFieldValue("level", value)}
              onBlur={() => formik.setFieldTouched("level", true)}
              error={formik.errors.level && formik.touched.level}
              options={[
                {
                  value: "Junior",
                  label: "Junior",
                },
                {
                  value: "Mid",
                  label: "Mid",
                },
                {
                  value: "Senior",
                  label: "Senior",
                },
              ]}
            />
            <Input
              label={`Tech Stack (comma-separated) *`}
              name={"stack"}
              placeholder="React, TypeScript, Tailwind"
              value={formik.values.stack}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.stack && formik.errors.stack}
            />
            <Textarea
              label={"Job Description *"}
              name={"description"}
              placeholder="Describe the role, team, and what the candidate will work on..."
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && formik.errors.description}
            />
            <Textarea
              label={"Requirements (one per line"}
              name={"requirements"}
              placeholder="2+ years React experience\nTypeScript required\nGit proficiency"
              value={formik.values.requirements}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.requirements && formik.errors.requirements}
                      />
                      <div className="flex gap-3 pt-2">
                          <Button type='submit' loading={createMutation.isPending}>Post Job</Button>
                          <Button type='button' variant="secondary" onClick={()=> navigate('/jobs')}>Cancel</Button>
                      </div>
          </form>
        </Card>
      </div>
    </>
  );
}
