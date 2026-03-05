import React, { useReducer, useState } from "react";
import { formReducer, initialState } from "../reducer/formReducer";
import InputField from "./InputField";

function Form() {

  const [state, dispatch] = useReducer(formReducer, initialState);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!state.name) newErrors.name = "Name is required";
    if (!state.email.includes("@")) newErrors.email = "Valid email required";
    if (state.phone.length < 10) newErrors.phone = "Phone must be 10 digits";
    if (!state.city) newErrors.city = "City required";
    if (!state.country) newErrors.country = "Country required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log(state);
      setSubmittedData(state);

      dispatch({ type: "RESET_FORM" });
    }
  };

  return (
    <div className="form-container">

      <form onSubmit={handleSubmit}>

        <InputField
          label="Name"
          type="text"
          name="name"
          value={state.name}
          onChange={handleChange}
          error={errors.name}
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          value={state.email}
          onChange={handleChange}
          error={errors.email}
        />

        <InputField
          label="Phone"
          type="text"
          name="phone"
          value={state.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <InputField
          label="Address"
          type="text"
          name="address"
          value={state.address}
          onChange={handleChange}
        />

        <InputField
          label="City"
          type="text"
          name="city"
          value={state.city}
          onChange={handleChange}
          error={errors.city}
        />

        <InputField
          label="State"
          type="text"
          name="state"
          value={state.state}
          onChange={handleChange}
        />

        <InputField
          label="Country"
          type="text"
          name="country"
          value={state.country}
          onChange={handleChange}
          error={errors.country}
        />

        <InputField
          label="Zip Code"
          type="text"
          name="zip"
          value={state.zip}
          onChange={handleChange}
        />

        <InputField
          label="Date of Birth"
          type="date"
          name="dob"
          value={state.dob}
          onChange={handleChange}
        />

        <div className="input-group">
          <label>Gender</label>

          <select
            name="gender"
            value={state.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <button type="submit">Submit</button>

      </form>

      {submittedData && (
        <div className="result">
          <h3>Submitted Data</h3>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}

    </div>
  );
}

export default Form;