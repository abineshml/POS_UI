
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  DeleteSupplier,
  getallSupplier,
  resetDeleteSupplier
} from "../Slice/SupplierSlice";

import "../../src/App.css";

export default function SupplierRegister() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [deleteName, setdeleteName] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const suppliersPerPage = 4;

  const {
    Supplier,
    isgetSupplierLoading,
    isgetSupplierError,
    isDeleteSupplierLoading,
    isDeleteSupplierSuccess,
    isDeleteSupplierError,
    DelSupMessage
  } = useSelector((state) => state.Supplier);


  
  useEffect(() => {

    dispatch(getallSupplier());

  }, [dispatch]);



  useEffect(() => {

    if (isDeleteSupplierSuccess) {

      if (DelSupMessage) {
        toast.success(DelSupMessage);
      }

      dispatch(resetDeleteSupplier());

      dispatch(getallSupplier());

      setdeleteName("");

    }

  }, [isDeleteSupplierSuccess, DelSupMessage, dispatch]);


  
  useEffect(() => {

    if (isDeleteSupplierError) {

      toast.error("Supplier Deletion Failed");

      dispatch(resetDeleteSupplier());

    }

  }, [isDeleteSupplierError, dispatch]);


  
  useEffect(() => {

    if (isgetSupplierError) {

      toast.error("Failed to fetch suppliers");

    }

  }, [isgetSupplierError]);


  
  const filteredSuppliers = (Supplier || []).filter((supplier) => {

    const searchValue = search.toLowerCase();

    return (
      supplier.SupplierName?.toLowerCase().includes(searchValue) ||
      supplier.SupplierID?.toLowerCase().includes(searchValue) ||
      supplier.SupplierAddress?.toLowerCase().includes(searchValue)
    );

  });


  
  const totalPages = Math.ceil(
    filteredSuppliers.length / suppliersPerPage
  );

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safePage - 1) * suppliersPerPage;

  const currentSuppliers = filteredSuppliers.slice(
    startIndex,
    startIndex + suppliersPerPage
  );


 
  const goto = () => {

    navigate("/SupplierEntry");

  };


  
  const editSupplier = (supplier) => {

    navigate(
      `/UpdateSupplier/${encodeURIComponent(supplier.SupplierName)}`
    );

  };


 
  const openDeleteModal = (supplierName) => {

    setdeleteName(supplierName);

  };


  
  const confirmDelete = () => {

    if (!deleteName) {

      toast.error("Supplier not selected");

      return;

    }

    dispatch(DeleteSupplier(deleteName));

  };


  return (

    <div className="item-register-page">


      <h1 className="styleitem">
        Supplier
      </h1>


      <div className="item-toolbar">

        <div className="item-search">

          <input
            type="text"
            placeholder="Search Supplier"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <button
            type="button"
            className="search-icon-btn"
            aria-label="Search suppliers"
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
          type="button"
          className="add-item-btn"
          onClick={goto}
        >
          + Add Supplier
        </button>

      </div>


      <div className="item-list">

        {isgetSupplierLoading ? (

          <div className="no-items">

            <h3>Loading Suppliers...</h3>

          </div>

        ) : currentSuppliers.length > 0 ? (

          currentSuppliers.map((supplier) => (

            <div
              className="item-card"
              key={supplier.SupplierID}
            >


              <div className="item-card-header">

                <h3>
                  {supplier.SupplierName}
                </h3>

                <div className="item-actions">


                  <button
                    type="button"
                    className="icon-btn edit-icon"
                    title="Edit Supplier"
                    onClick={() => editSupplier(supplier)}
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                      <path
                        fillRule="evenodd"
                        d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                      />
                    </svg>

                  </button>


                  <button
                    type="button"
                    className="icon-btn delete-icon"
                    title="Delete Supplier"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    onClick={() => openDeleteModal(supplier.SupplierName)}
                    disabled={isDeleteSupplierLoading}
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

                  <span>Supplier ID</span>

                  <p>
                    {supplier.SupplierID}
                  </p>

                </div>


                <div className="item-detail">

                  <span>Supplier Address</span>

                  <p>
                    {supplier.SupplierAddress}
                  </p>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="no-items">

            <h3>
              No Suppliers Found
            </h3>

            <p>
              Add a new supplier 
            </p>

          </div>

        )}

      </div>


      {totalPages > 1 && (

        <div className="item-pagination">

          <button
            type="button"
            className="pagination-arrow"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(safePage - 1)}
          >
            Previous
          </button>


          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <button
              type="button"
              key={page}
              className={`pagination-number ${
                safePage === page ? "active" : ""
              }`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>

          ))}


          <button
            type="button"
            className="pagination-arrow"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(safePage + 1)}
          >
            Next
          </button>

        </div>

      )}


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
                Delete Supplier
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />

            </div>


            <div className="modal-body">

              Are you sure you want to delete
              <strong> {deleteName}</strong>?

            </div>


            <div className="modal-footer">

              <button
                type="button"
                className="secondary-button"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-confirm-btn"
                data-bs-dismiss="modal"
                onClick={confirmDelete}
                disabled={isDeleteSupplierLoading}
              >
                {isDeleteSupplierLoading
                  ? "Deleting..."
                  : "Delete Supplier"}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}
