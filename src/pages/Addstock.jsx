import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Addstock } from "../../src/Slice/stocksslice";
import "../../src/App.css";

export default function AddStock() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isregisterstockssuccess } = useSelector(
    (state) => state.stocks
  );

  const [formdata, setformdata] = useState({
    ItemCode: "",
    ItemName: "",
    AvailableQuantity: ""
  });

  const { ItemCode, ItemName, AvailableQuantity } = formdata;

 
  const onchange = (e) => {
    setformdata((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  
  const onsubmit = (e) => {

    e.preventDefault();

    if (
      ItemCode.trim() === "" ||
      ItemName.trim() === "" ||
      AvailableQuantity === ""
    ) {
      toast.error("Please fill all the fields");
      return;
    }

    const data = {
      ItemCode,
      ItemName,
      AvailableQuantity
    };

    dispatch(Addstock(data));

  };

  
  useEffect(() => {

    if (isregisterstockssuccess) {
      navigate("/Stock");
    }

  }, [isregisterstockssuccess, navigate]);

  return (
    <div className="add-stock-page">

      <form
        className="add-stock-form"
        onSubmit={onsubmit}
      >

        <h2>New Stock</h2>

        <div className="add-stock-field">

          <label htmlFor="ItemCode">
            Item Code <span>*</span>
          </label>

          <input
            type="text"
            id="ItemCode"
            name="ItemCode"
            placeholder="Enter Item Code"
            value={ItemCode}
            onChange={onchange}
          />

        </div>

        <div className="add-stock-field">

          <label htmlFor="ItemName">
            Item Name <span>*</span>
          </label>

          <input
            type="text"
            id="ItemName"
            name="ItemName"
            placeholder="Enter Item Name"
            value={ItemName}
            onChange={onchange}
          />

        </div>

        <div className="add-stock-field">

          <label htmlFor="AvailableQuantity">
            Available Quantity <span>*</span>
          </label>

          <input
            type="number"
            id="AvailableQuantity"
            name="AvailableQuantity"
            placeholder="Enter Available Quantity"
            value={AvailableQuantity}
            onChange={onchange}
          />

        </div>

        <div className="add-stock-buttons">

          <button
            type="submit"
            className="add-stock-create"
          >
            Create
          </button>

          <button
            type="button"
            className="add-stock-cancel"
            onClick={() => navigate("/Stock")}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );

}