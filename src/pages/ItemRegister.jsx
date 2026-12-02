import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../src/App.css";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

import {
  Deleteitem,
  getallitem,
  resetDeleteItem
} from "../Slice/ItemSlice";

export default function ItemRegister() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [deleteName, setDeleteName] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const {
    Item,
    isDeleteitemSuccess,
    DelMessage
  } = useSelector((state) => state.Items);


  
  useEffect(() => {
    dispatch(getallitem());
  }, [dispatch]);


 
  useEffect(() => {

    if (isDeleteitemSuccess && DelMessage) {

      toast.success(DelMessage);

      dispatch(resetDeleteItem());
      dispatch(getallitem());

      setDeleteName("");
    }

  }, [isDeleteitemSuccess, DelMessage, dispatch]);


  
  const filteredItems = (Item || []).filter((item) => {

    const itemName = item.ItemName || "";
    const itemCode = item.ItemCode || "";

    return (
      itemName.toLowerCase().includes(search.toLowerCase()) ||
      itemCode.toLowerCase().includes(search.toLowerCase())
    );

  });


  
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const indexOfLastItem = safeCurrentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = filteredItems.slice(
    indexOfFirstItem,
    indexOfLastItem
  );


  
  const handleAdd = () => {
    navigate("/ItemEntry");
  };


  
  const handleEdit = (item) => {
    navigate(`/UpdateItem/${encodeURIComponent(item.ItemName)}`);
  };


  
  const handleSearch = (e) => {

    setSearch(e.target.value);
    setCurrentPage(1);

  };


  
  const handleDelete = () => {

    if (!deleteName) {
      toast.warning("Please select an item");
      return;
    }

    dispatch(Deleteitem(deleteName));

  };


  
  const Pagination = () => {

    if (totalPages <= 1) {
      return null;
    }

    return (

      <div className="item-pagination">

        <button
          type="button"
          className="pagination-arrow"
          disabled={safeCurrentPage === 1}
          onClick={() => setCurrentPage(safeCurrentPage - 1)}
          aria-label="Previous page"
        >
          &lsaquo;
        </button>


        {Array.from({ length: totalPages }, (_, index) => {

          const pageNumber = index + 1;

          return (

            <button
              type="button"
              key={pageNumber}
              className={`pagination-number ${
                safeCurrentPage === pageNumber ? "active" : ""
              }`}
              onClick={() => setCurrentPage(pageNumber)}
              aria-current={
                safeCurrentPage === pageNumber ? "page" : undefined
              }
            >
              {pageNumber}
            </button>

          );

        })}


        <button
          type="button"
          className="pagination-arrow"
          disabled={safeCurrentPage === totalPages}
          onClick={() => setCurrentPage(safeCurrentPage + 1)}
          aria-label="Next page"
        >
          &rsaquo;
        </button>

      </div>

    );

  };


  return (

    <div className="item-register-page">

      

      <h1 className="styleitem">
        Item
      </h1>


     

      <div className="item-toolbar">

        <div className="item-search">

          <input
            type="text"
            placeholder="Search by item name or code..."
            value={search}
            onChange={handleSearch}
            aria-label="Search items by name or code"
          />

          <button
            type="button"
            className="search-icon-btn"
            aria-label="Search items"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

          </button>

        </div>


        <button
          className="add-item-btn"
          type="button"
          onClick={handleAdd}
        >
          + Add Item
        </button>

      </div>


     

      <Pagination />


      

      <div className="item-list">

        {currentItems.length > 0 ? (

          currentItems.map((item) => (

            <div
              className="item-card"
              key={item.id || item.ItemCode}
            >

              

              <div className="item-card-header">

                <h3>
                  {item.ItemName}
                </h3>


                <div className="item-actions">

                  

                  <button
                    type="button"
                    className="icon-btn edit-icon"
                    title="Edit Item"
                    aria-label={`Edit ${item.ItemName}`}
                    onClick={() => handleEdit(item)}
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0zM13.752 4.146l-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12z" />
                      <path d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                    </svg>

                  </button>


                  

                  <button
                    type="button"
                    className="icon-btn delete-icon"
                    title="Delete Item"
                    aria-label={`Delete ${item.ItemName}`}
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    onClick={() => setDeleteName(item.ItemName)}
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                      <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                    </svg>

                  </button>

                </div>

              </div>


              

              <div className="item-card-body">

                <div className="item-detail">

                  <span>Item Code</span>

                  <p>
                    {item.ItemCode}
                  </p>

                </div>


                <div className="item-detail">

                  <span>Item Price</span>

                  <p>
                    {item.ItemPrice}
                  </p>

                </div>


                <div className="item-detail">

                  <span>Minimum Quantity</span>

                  <p>
                    {item.MinimumQuantity}
                  </p>

                </div>


                <div className="item-detail">

                  <span>Item Unit</span>

                  <p>
                    {item.ItemUnit}
                  </p>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="no-items">

            <h3>
              No Items Found
            </h3>

            <p>
              Try searching with a different item name or code.
            </p>

          </div>

        )}

      </div>


     

      <Pagination />


      

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >

        <div className="modal-dialog modal-dialog-centered">

          <div className="modal-content">

            <div className="modal-header">

              <h5
                className="modal-title"
                id="exampleModalLabel"
              >
                Delete Item
              </h5>


              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => setDeleteName("")}
              />

            </div>


            <div className="modal-body">

              Are you sure you want to delete

              <strong>
                {" "}{deleteName}{" "}
              </strong>

              ?

            </div>


            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={() => setDeleteName("")}
              >
                Cancel
              </button>


              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={handleDelete}
              >
                Delete Item
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}