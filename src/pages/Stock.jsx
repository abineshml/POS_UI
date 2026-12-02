import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getallitem } from "../Slice/ItemSlice";
import { editstock, reseteditstock } from "../Slice/stocksslice";
import { toast } from "react-toastify";
import "../../src/App.css";

export default function StocksPage1() {
  const dispatch = useDispatch();

  const { Item } = useSelector((state) => state.Items);

  const {
    editstockSucceesMessage,
    iseditstocksuccess,
  } = useSelector((state) => state.stocks);

  const [search, setSearch] = useState("");

  const [formdata, setFormData] = useState({
    ItemCode: "",
    MinimumQuantity: "",
    AvailableQuantity: "",
  });

  useEffect(() => {
    dispatch(getallitem());
  }, [dispatch]);


  const openModal = (item) => {
    setFormData({
      ItemCode: item.ItemCode || "",
      MinimumQuantity: item.MinimumQuantity ?? "",
      AvailableQuantity: item.AvailableQuantity ?? 0,
    });
  };

 
  const onchange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  
  const onsubmit = (e) => {
    e.preventDefault();

    if (
      formdata.ItemCode === "" ||
      formdata.MinimumQuantity === "" ||
      formdata.AvailableQuantity === ""
    ) {
      toast.error("Please fill all the fields");
      return;
    }

    if (Number(formdata.AvailableQuantity) < 0) {
      toast.error("Quantity cannot be negative");
      return;
    }

    const data = {
      ItemCode: formdata.ItemCode,
      MinimumQuantity: formdata.MinimumQuantity,
      AvailableQuantity: formdata.AvailableQuantity,
    };

    dispatch(editstock(data));
  };

  
  useEffect(() => {
    if (iseditstocksuccess && editstockSucceesMessage) {
      toast.success(editstockSucceesMessage);

      dispatch(reseteditstock());
      dispatch(getallitem());

      const modalElement = document.getElementById("updateStockModal");

      if (modalElement && window.bootstrap) {
        const modal =
          window.bootstrap.Modal.getInstance(modalElement);

        modal?.hide();
      }

      setFormData({
        ItemCode: "",
        MinimumQuantity: "",
        AvailableQuantity: "",
      });
    }
  }, [
    dispatch,
    iseditstocksuccess,
    editstockSucceesMessage,
  ]);

  
  const filteredItems = Item?.filter((item) => {
    const searchValue = search.toLowerCase();

    return (
      String(item.ItemName || "").toLowerCase().includes(searchValue) ||
      String(item.ItemCode || "").toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="stocks-page">

      

      <div className="stocks-heading">
        <div>
          <h1 className="styleitem">Stocks</h1>
          
        </div>
      </div>

     

      <div className="stocks-toolbar">

        <div className="stocks-search">

          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="19"
            height="19"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>

        </div>

      </div>

      

      <div className="stocks-list">

        {filteredItems?.length > 0 ? (

          filteredItems.map((item) => {

            const availableQuantity =
              Number(item.AvailableQuantity) || 0;

            const minimumQuantity =
              Number(item.MinimumQuantity) || 0;

            const isOutOfStock = availableQuantity === 0;

            const isLowStock =
              availableQuantity > 0 &&
              availableQuantity <= minimumQuantity;

            return (
              <div className="stocks-card" key={item.ItemCode}>

                

                <div className="stocks-card-header">

                  <h3>{item.ItemName}</h3>

                  <div className="stocks-card-actions">

                    <span
                      className={`stock-status ${
                        isOutOfStock
                          ? "out-of-stock"
                          : isLowStock
                          ? "low-stock"
                          : "stock-available"
                      }`}
                    >
                      {isOutOfStock
                        ? "Out of stock"
                        : isLowStock
                        ? "Low stock"
                        : "Stocks Available"}
                    </span>

                    <button
                      type="button"
                      className="stock-edit-btn"
                      title="Update Stock"
                      data-bs-toggle="modal"
                      data-bs-target="#updateStockModal"
                      onClick={() => openModal(item)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="19"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                        <path d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                      </svg>
                    </button>

                  </div>

                </div>

                

                <div className="stocks-card-body">

                  <div className="stocks-detail">
                    <span>Item Code</span>
                    <p>{item.ItemCode}</p>
                  </div>

                  <div className="stocks-detail">
                    <span>Minimum Quantity</span>
                    <p>{minimumQuantity}</p>
                  </div>

                  <div className="stocks-detail">
                    <span>Available Quantity</span>
                    <p>{availableQuantity}</p>
                  </div>

                </div>

              </div>
            );
          })

        ) : (

          <div className="stocks-empty">
            <h3>No Items Found</h3>
            <p>There are no items matching your search.</p>
          </div>

        )}

      </div>

      

      <div
        className="modal fade"
        id="updateStockModal"
        tabIndex="-1"
        aria-labelledby="updateStockModalLabel"
        aria-hidden="true"
      >

        <div className="modal-dialog modal-dialog-centered stocks-modal-dialog">

          <form onSubmit={onsubmit}>

            <div className="modal-content stocks-modal">

              

              <div className="modal-header stocks-modal-header">

                <h5
                  className="modal-title"
                  id="updateStockModalLabel"
                >
                  Update Stocks
                </h5>

                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>

              </div>

              

              <div className="modal-body stocks-modal-body">

                <div className="stocks-form-group">

                  <label htmlFor="ItemCode">
                    Item Code
                  </label>

                  <input
                    type="text"
                    id="ItemCode"
                    name="ItemCode"
                    value={formdata.ItemCode}
                    disabled
                  />

                </div>

                <div className="stocks-form-group">

                  <label htmlFor="MinimumQuantity">
                    Minimum Quantity
                  </label>

                  <input
                    type="number"
                    id="MinimumQuantity"
                    name="MinimumQuantity"
                    value={formdata.MinimumQuantity}
                    disabled
                  />

                </div>

                <div className="stocks-form-group">

                  <label htmlFor="AvailableQuantity">
                    Available Quantity
                  </label>

                  <input
                    type="number"
                    id="AvailableQuantity"
                    name="AvailableQuantity"
                    placeholder="Enter available quantity"
                    value={formdata.AvailableQuantity}
                    onChange={onchange}
                    min="0"
                  />

                </div>

              </div>

              

              <div className="modal-footer stocks-modal-footer">

                <button
                  type="button"
                  className="stocks-cancel-btn"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="stocks-update-btn"
                >
                  Update Stock
                </button>

              </div>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}