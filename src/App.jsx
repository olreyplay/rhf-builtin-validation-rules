import React from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  const onSubmit = (data) => {
    console.log("Submitted data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Register</h2>

      {/* Username */}
      <div>
        <input
          placeholder="Username"
          {...register("username", {
            required: "Username is required",
            minLength: {
              value: 4,
              message: "Username must be at least 4 characters",
            },
            pattern: {
              value: /^[A-Za-z0-9]+$/,
              message: "Only letters and numbers are allowed",
            },
          })}
        />
        {errors.username && (
          <p style={{ color: "red" }}>{errors.username.message}</p>
        )}
      </div>

      {/* Age */}
      <div>
        <input
          type="number"
          placeholder="Age"
          {...register("age", {
            required: "Age is required",
            min: {
              value: 18,
              message: "You must be at least 18",
            },
            max: {
              value: 99,
              message: "Age must be less than 100",
            },
          })}
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
      </div>

      <button type="submit" disabled={!isValid}>
        Submit
      </button>
    </form>
  );
}
