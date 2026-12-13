import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {editstock,resetSearchStockByName,SearchStockByName,getallstocks,getbystockbycode} from "../../src/Slice/stocksslice";

import "../../src/App.css";

export default function Stock() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    ItemCode: "",
    ItemName: "",
    AvailableQuantity: ""
  });

  const { ItemCode, ItemName, AvailableQuantity } = formData;

  const { stockbycode, allstocks } = useSelector(
    (state) => state.stocks
  );

  useEffect(() => {
    dispatch(getallstocks());
  }, [dispatch]);

  useEffect(() => {
    if (stockbycode) {
      setFormData({
        ItemCode: stockbycode.ItemCode || "",
        ItemName: stockbycode.ItemName || "",
        AvailableQuantity: stockbycode.AvailableQuantity || ""
      });
    }
  }, [stockbycode]);

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    dispatch(
      editstock({
        ItemCode,
        ItemName,
        AvailableQuantity
      })
    );
  };

  const onclicks = (i) => {
    dispatch(getbystockbycode(i));
  };

  const open = () => {
    navigate("/AddStock");
  };

  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {

    const value = e.target.value;

    setSearchText(value);

    if (value.trim().length > 2) {
      dispatch(SearchStockByName(value));
    }
    else if (value.trim().length === 0) {
      dispatch(resetSearchStockByName());
      dispatch(getallstocks());
    }
  };

  return (
    <div className="stocks-page">

      

      <div className="stocks-heading">

        <h1 className="styleitem">
          Stocks
        </h1>

      </div>


      

      <div className="stocks-toolbar">

        <div className="stocks-search">

          <input
            value={searchText}
            onChange={handleSearch}
            id="search"
            name="search"
            type="text"
            placeholder="Search by item name or code..."
            aria-label="Search Stocks"
          />

          <button
            type="button"
            onClick={() => {
              if (searchText.trim().length > 2) {
                dispatch(SearchStockByName(searchText));
              }
            }}
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>

          </button>

        </div>


        <button
          className="stocks-add-btn"
          type="button"
          onClick={open}
        >
          + Add Stock
        </button>

      </div>


     

      <div className="stocks-list">

        {allstocks?.map((i) => (

          <div
            className="stocks-card"
            key={i.ItemCode}
          >

            

            <div className="stocks-card-header">

              <h3>
                {i.ItemCode}
              </h3>

              <div className="stocks-card-actions">

                {(Number(i.AvailableQuantity) || 0) === 0 ? (

                  <span className="stock-status out-of-stock">
                    Out of stock
                  </span>

                ) : (

                  <span className="stock-status stock-available">
                    Stocks Available
                  </span>

                )}

                <button
                  type="button"
                  className="stock-edit-btn"
                  onClick={() => onclicks(i)}
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal"
                  title="Edit Stock"
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >

                    <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />

                    <path
                      fillRule="evenodd"
                      d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 1 1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 1 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                    />

                  </svg>

                </button>

              </div>

            </div>


            

            <div className="stocks-card-body">

              <div className="stocks-detail">

                <span>Item Code</span>

                <p>{i.ItemCode}</p>

              </div>


              <div className="stocks-detail">

                <span>Item Name</span>

                <p>{i.ItemName}</p>

              </div>


              <div className="stocks-detail">

                <span>Available Quantity</span>

                <p>{i.AvailableQuantity ?? 0}</p>

              </div>

            </div>

          </div>

        ))}

      </div>


     

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >

        <div className="modal-dialog">

          <div className="modal-content">

            <div className="modal-header">

              <h5
                className="modal-title"
                id="exampleModalLabel"
              >
                Update Stock
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>

            </div>


            <form onSubmit={onSubmit}>

              <div className="modal-body">

                <label>ItemCode</label>

                <input
                  type="text"
                  name="ItemCode"
                  className="form-control border border-success"
                  placeholder="enter ItemCode"
                  value={formData.ItemCode}
                  disabled
                />


                <label>ItemName</label>

                <input
                  type="text"
                  name="ItemName"
                  className="form-control border border-success"
                  placeholder="enter ItemName"
                  value={formData.ItemName}
                  disabled
                />


                <label>AvailableQuantity</label>

                <input
                  type="number"
                  name="AvailableQuantity"
                  className="form-control border border-success"
                  placeholder="enter AvailableQuantity"
                  value={formData.AvailableQuantity}
                  onChange={onChange}
                />

              </div>


              <div className="modal-footer">

                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>

                <button
                  type="submit"
                  className="btn btn-success"
                  data-bs-dismiss="modal"
                >
                  Update
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}