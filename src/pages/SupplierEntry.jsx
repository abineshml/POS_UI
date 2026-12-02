
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerSupplier } from "../Slice/SupplierSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export default function SupplierEntry() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formdata, setformdata] = useState({
    SupplierID: "",
    SupplierName: "",
    SupplierAddress: ""
  });

  const { SupplierID, SupplierName, SupplierAddress } = formdata;

  const onchange = (e) => {
    setformdata((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  const onsubmit = async (e) => {
    e.preventDefault();

    if (!SupplierID.trim()) {
      toast.error("Enter Supplier ID");
      return;
    }

    if (!SupplierName.trim()) {
      toast.error("Enter Supplier Name");
      return;
    }

    if (!SupplierAddress.trim()) {
      toast.error("Enter Supplier Address");
      return;
    }

    const data = {
      SupplierID: SupplierID.trim(),
      SupplierName: SupplierName.trim(),
      SupplierAddress: SupplierAddress.trim()
    };

    try {

      await dispatch(registerSupplier(data)).unwrap();

      toast.success("Supplier Registered Successfully!");

      setformdata({
        SupplierID: "",
        SupplierName: "",
        SupplierAddress: ""
      });

      navigate("/SupplierRegister");

    } catch (error) {

      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Supplier Registration Failed"
      );

    }
  };

  const back = () => {
    navigate("/SupplierRegister");
  };

  return (

    <div className="page-container">

      <h1 className="page-title">
        Add Supplier
      </h1>

      <form
        className="form-container"
        onSubmit={onsubmit}
      >

        <div className="form-group">

          <label htmlFor="SupplierID">
            Supplier ID
          </label>

          <input
            type="text"
            id="SupplierID"
            name="SupplierID"
            className="form-input"
            placeholder="Enter Supplier ID"
            value={SupplierID}
            onChange={onchange}
          />

        </div>

        <div className="form-group">

          <label htmlFor="SupplierName">
            Supplier Name
          </label>

          <input
            type="text"
            id="SupplierName"
            name="SupplierName"
            className="form-input"
            placeholder="Enter Supplier Name"
            value={SupplierName}
            onChange={onchange}
          />

        </div>

        <div className="form-group">

          <label htmlFor="SupplierAddress">
            Supplier Address
          </label>

          <input
            type="text"
            id="SupplierAddress"
            name="SupplierAddress"
            className="form-input"
            placeholder="Enter Supplier Address"
            value={SupplierAddress}
            onChange={onchange}
          />

        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="primary-button"
          >
            Submit
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={back}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>

  );
}
