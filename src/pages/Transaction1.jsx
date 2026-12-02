
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getallbill } from "../Slice/billSlice";
import "../../src/App.css";

export default function Transaction1() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { bill } = useSelector((state) => state.bill);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getallbill());
  }, [dispatch]);

  const goto = () => {
    navigate("/Transaction2");
  };

  const viewBill = (billId) => {
    navigate(`/ViewPage/${billId}`);
  };

  // Search Transactions
  const filteredBills = Array.isArray(bill)
    ? bill.filter((item) => {

        const searchValue = search.toLowerCase();

        return (
          String(item.billId || "").toLowerCase().includes(searchValue) ||
          String(item.grandTotal || "").toLowerCase().includes(searchValue) ||
          String(item.billDate || "").toLowerCase().includes(searchValue) ||
          String(item.phoneNumber || "").toLowerCase().includes(searchValue)
        );

      })
    : [];

  return (

    <div className="common-page">

      

      <h1 className="styleitem">
        Transactions
      </h1>


     

      <div className="common-toolbar">

        <div className="search-box">

          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="button" aria-label="Search">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>

          </button>

        </div>


        <button
          type="button"
          className="common-add-btn"
          onClick={goto}
        >
          + New Billing
        </button>

      </div>


     

      <div className="common-list">

        {filteredBills.length > 0 ? (

          filteredBills.map((item) => (

            <div
              className="common-card"
              key={item.billId}
            >

              

              <div className="common-card-header">

                <h3>
                  Bill #{item.billId}
                </h3>

                <button
                  type="button"
                  className="common-view-btn"
                  onClick={() => viewBill(item.billId)}
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                  </svg>

                  View

                </button>

              </div>


              

              <div className="common-card-body">

                <div className="common-detail">

                  <span>Bill Amount</span>

                  <p>
                    ₹ {item.grandTotal}
                  </p>

                </div>


                <div className="common-detail">

                  <span>Bill Date</span>

                  <p>
                    {item.billDate}
                  </p>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="common-empty">

            <h3>No Transactions Found</h3>

            <p>
              There are no transactions matching your search.
            </p>

          </div>

        )}

      </div>

    </div>

  );

}