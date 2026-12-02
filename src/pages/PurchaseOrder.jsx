import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getallPurchase, registerPurchase, resetRegisterPurchase } from "../Slice/PurchaseSlice";
import "../../src/App.css";
import { getallSupplier } from "../Slice/SupplierSlice";

export default function PurchaseOrder() {

  const dispatch = useDispatch();

  const { Purchase, PurchaseMessage, isregisterSuccess } = useSelector(
    (state) => state.Purchase
  );
   const {Supplier} = useSelector((state) => state.Supplier
  );

  const [search, setSearch] = useState("");

  const [formdata, setformdata] = useState({
    ItemCode: "",
    ItemName: "",
    CurrentStock: "",
    QuantityToOrder: "",
    UnitPrice: "",
    EstimateCost: "",
    SupplierName:''
  });

  const {
    ItemCode,
    ItemName,
    CurrentStock,
    QuantityToOrder,
    UnitPrice,
    EstimateCost,
    SupplierName
    
  } = formdata;


  
  useEffect(() => {
    dispatch(getallPurchase());
  }, [dispatch]);

    useEffect(() => {
    dispatch(getallSupplier());
  }, [dispatch]);


  
  const onchange = (e) => {

    const { name, value } = e.target;

    setformdata((prevState) => {

      const updatedData = {
        ...prevState,
        [name]: value,
      };

      
      if (name === "QuantityToOrder" || name === "UnitPrice") {

        const quantity = Number(
          name === "QuantityToOrder" ? value : prevState.QuantityToOrder
        );

        const price = Number(
          name === "UnitPrice" ? value : prevState.UnitPrice
        );

        updatedData.EstimateCost = quantity * price;
      }

      return updatedData;
    });
  };


  
  const resetForm = () => {

    setformdata({
      ItemCode: "",
      ItemName: "",
      CurrentStock: "",
      QuantityToOrder: "",
      UnitPrice: "",
      EstimateCost: "",
      SupplierName: "",
    });

  };


  
  const onsubmit = (e) => {

    e.preventDefault();

    if (
      !ItemCode.trim() ||
      !ItemName.trim() ||
      CurrentStock === "" ||
      QuantityToOrder === "" ||
      UnitPrice === "" ||
      !SupplierName
    ) {
      toast.error("Please fill all the fields");
      return;
    }

    if (
      Number(CurrentStock) < 0 ||
      Number(QuantityToOrder) <= 0 ||
      Number(UnitPrice) < 0
    ) {
      toast.error("Please enter valid quantities and prices");
      return;
    }

    const data = {
      ItemCode,
      ItemName,
      CurrentStock,
      QuantityToOrder,
      UnitPrice,
      EstimateCost,
      SupplierName,
    };

    dispatch(registerPurchase(data));

  };


  
  useEffect(() => {

    if (isregisterSuccess && PurchaseMessage) {

      toast.success(PurchaseMessage);

      dispatch(resetRegisterPurchase());

      dispatch(getallPurchase());

      resetForm();

      
      const modalElement = document.getElementById("purchaseModal");

      if (modalElement && window.bootstrap) {

        const modal = window.bootstrap.Modal.getInstance(modalElement);

        if (modal) {
          modal.hide();
        }

      }

    }

  }, [dispatch, isregisterSuccess, PurchaseMessage]);


  
  const filteredPurchase = Purchase?.filter((item) => {

    const searchValue = search.toLowerCase();

    return (
      String(item.ItemCode || "").toLowerCase().includes(searchValue) ||
      String(item.ItemName || "").toLowerCase().includes(searchValue) ||
      String(item.SupplierName || "").toLowerCase().includes(searchValue) ||
      String(item.ItemID || "").toLowerCase().includes(searchValue)
    );

  });


  return (

    <div className="purchase-page">

      {/* Page Heading */}

      <h1 className="styleitem">
        Purchase Order
      </h1>


      

      <div className="purchase-toolbar">

        <div className="purchase-search">

          <input
            type="text"
            placeholder="Search purchase orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="button" aria-label="Search">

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
          type="button"
          className="purchase-add-btn"
          data-bs-toggle="modal"
          data-bs-target="#purchaseModal"
        >

          + Place Order

        </button>

      </div>


      

      <div className="purchase-list">

        {filteredPurchase?.length > 0 ? (

          filteredPurchase.map((item) => (

            <div className="purchase-card" key={item.ItemID}>

              

              <div className="purchase-card-header">

                <div className="purchase-order-number">

                  <span className="purchase-number-label">
                    PURCHASE ORDER
                  </span>

                  <h3>
                    #{item.ItemID}
                  </h3>

                </div>

                <span className="purchase-status">
                  Order Placed
                </span>

              </div>


              

              <div className="purchase-card-body">

                <div className="purchase-detail">

                  <span>Item Code</span>

                  <p>{item.ItemCode}</p>

                </div>


                <div className="purchase-detail">

                  <span>Item Name</span>

                  <p>{item.ItemName}</p>

                </div>


                <div className="purchase-detail">

                  <span>Ordered Quantity</span>

                  <p>{item.QuantityToOrder}</p>

                </div>


                <div className="purchase-detail">

                  <span>Cost Estimate</span>

                  <p className="purchase-cost">
                    ₹ {item.EstimateCost}
                  </p>

                </div>


                <div className="purchase-detail">

                  <span>Supplier</span>

                  <p>{item.Supplier || "Not Assigned"}</p>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="purchase-empty">

            <div className="purchase-empty-icon">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1.5 7A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.49-.402L1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.3 6h8.193l1.286-6z" />
                <path d="M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m6 1a2 2 0 1 0 0 0 2 2 0 0 0 0 0m0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
              </svg>

            </div>

            <h3>No Purchase Orders Found</h3>

            <p>
              There are no purchase orders matching your search.
            </p>

          </div>

        )}

      </div>


      

      <div
        className="modal fade"
        id="purchaseModal"
        tabIndex="-1"
        aria-labelledby="purchaseModalLabel"
        aria-hidden="true"
      >

        <div className="modal-dialog modal-dialog-centered">

          <form onSubmit={onsubmit}>

            <div className="modal-content purchase-modal-content">


              

              <div className="modal-header">

                <div>

                  <h5
                    className="modal-title"
                    id="purchaseModalLabel"
                  >
                    Place Purchase Order
                  </h5>

                  <p className="purchase-modal-subtitle">
                    Enter the item and supplier details.
                  </p>

                </div>

                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>

              </div>


              

              <div className="modal-body">

                <div className="purchase-form-group">

                  <label htmlFor="ItemCode">
                    Item Code <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="ItemCode"
                    name="ItemCode"
                    className="form-control"
                    placeholder="Enter item code"
                    value={ItemCode}
                    onChange={onchange}
                  />

                </div>


                <div className="purchase-form-group">

                  <label htmlFor="ItemName">
                    Item Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="ItemName"
                    name="ItemName"
                    className="form-control"
                    placeholder="Enter item name"
                    value={ItemName}
                    onChange={onchange}
                  />

                </div>


                <div className="purchase-form-row">

                  <div className="purchase-form-group">

                    <label htmlFor="CurrentStock">
                      Current Stock <span>*</span>
                    </label>

                    <input
                      type="number"
                      id="CurrentStock"
                      name="CurrentStock"
                      className="form-control"
                      placeholder="Current stock"
                      min="0"
                      value={CurrentStock}
                      onChange={onchange}
                    />

                  </div>


                  <div className="purchase-form-group">

                    <label htmlFor="QuantityToOrder">
                      Quantity To Order <span>*</span>
                    </label>

                    <input
                      type="number"
                      id="QuantityToOrder"
                      name="QuantityToOrder"
                      className="form-control"
                      placeholder="Order quantity"
                      min="1"
                      value={QuantityToOrder}
                      onChange={onchange}
                    />

                  </div>

                </div>


                <div className="purchase-form-row">

                  <div className="purchase-form-group">

                    <label htmlFor="UnitPrice">
                      Unit Price <span>*</span>
                    </label>

                    <input
                      type="number"
                      id="UnitPrice"
                      name="UnitPrice"
                      className="form-control"
                      placeholder="Enter unit price"
                      min="0"
                      value={UnitPrice}
                      onChange={onchange}
                    />

                  </div>


                  <div className="purchase-form-group">

                    <label htmlFor="EstimateCost">
                      Estimated Cost
                    </label>

                    <input
                      type="number"
                      id="EstimateCost"
                      name="EstimateCost"
                      className="form-control purchase-estimate-input"
                      value={EstimateCost}
                      readOnly
                    />

                  </div>

                </div>


                <div className="purchase-form-group">

                  <label htmlFor="Supplier">
                    Supplier <span>*</span>
                  </label>

                    <select
                      id="SupplierName"
                    name="SupplierName"
                    className="form-select"
                    value={formdata.SupplierName}
                    onChange={onchange} 
                                    >

                                        <option value="">
                                            Select Supplier
                                        </option>


                                        {Supplier.map((x) => (

                                            <option
                                                key={x.SupplierName}
                                                value={x.SupplierName}
                                            >
                                                {x.SupplierName}
                                            </option>

                                        ))}


                                    </select>

                  
{/*                     
                    id="Supplier"
                    name="Supplier"
                    className="form-select"
                    value={Supplier}
                    onChange={onchange} */}
                  


                </div>

              </div>


              

              <div className="modal-footer">

                <button
                  type="button"
                  className="purchase-cancel-btn"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="purchase-submit-btn"
                  data-bs-dismiss="modal"
                >
                  Place Order
                </button>

              </div>

            </div>

          </form>

        </div>

      </div>

    </div>

  );

}