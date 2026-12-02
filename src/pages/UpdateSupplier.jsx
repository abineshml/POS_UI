
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
    editSupplier,
    getSupplierByName,
    resetUpdateSupplier
} from "../Slice/SupplierSlice";

import { toast } from "react-toastify";


export default function UpdateSupplier() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { name } = useParams();

    const {
        selectedSupplier,
        iseditSupplierLoading,
        iseditSupplierSuccess,
        iseditSupplierError,
        isgetSupplierByNameError,
        UpdateMessage
    } = useSelector((state) => state.Supplier);


    const [formData, setFormData] = useState({
        SupplierID: "",
        SupplierName: "",
        SupplierAddress: ""
    });


    const {
        SupplierName,
        SupplierID,
        SupplierAddress
    } = formData;


    
    useEffect(() => {

        dispatch(getSupplierByName(name));

    }, [dispatch, name]);


    
    useEffect(() => {

        if (selectedSupplier && !Array.isArray(selectedSupplier)) {

            setFormData({
                SupplierName: selectedSupplier.SupplierName || "",
                SupplierID: selectedSupplier.SupplierID || "",
                SupplierAddress: selectedSupplier.SupplierAddress || ""
            });

        }

    }, [selectedSupplier]);


    
    useEffect(() => {

        if (isgetSupplierByNameError) {

            toast.error("Supplier Not Found");

            navigate("/SupplierRegister");

        }

    }, [isgetSupplierByNameError, navigate]);


    
    const onChange = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };


    
    useEffect(() => {

        if (iseditSupplierSuccess && UpdateMessage) {

            toast.success(UpdateMessage);

            dispatch(resetUpdateSupplier());

            navigate("/SupplierRegister");

        }

    }, [
        iseditSupplierSuccess,
        UpdateMessage,
        dispatch,
        navigate
    ]);


   
    useEffect(() => {

        if (iseditSupplierError) {

            toast.error("Supplier Update Failed");

            dispatch(resetUpdateSupplier());

        }

    }, [iseditSupplierError, dispatch]);


    
    const onSubmit = (e) => {

        e.preventDefault();

        if (!SupplierID.trim()) {
            toast.error("Enter Supplier ID");
            return;
        }

        if (!SupplierAddress.trim()) {
            toast.error("Enter Supplier Address");
            return;
        }

        dispatch(
            editSupplier({
                SupplierName,
                SupplierID: SupplierID.trim(),
                SupplierAddress: SupplierAddress.trim()
            })
        );

    };


    return (

        <div className="update-supplier-page">

            <div className="update-supplier-container">

                <h3 className="update-supplier-title">
                    Update Supplier
                </h3>


                <form onSubmit={onSubmit}>


                    <div className="update-supplier-group">

                        <label htmlFor="SupplierName">
                            Supplier Name
                        </label>

                        <input
                            type="text"
                            id="SupplierName"
                            name="SupplierName"
                            value={SupplierName}
                            disabled
                            className="update-supplier-input"
                            placeholder="Enter Supplier Name"
                        />

                    </div>


                    <div className="update-supplier-group">

                        <label htmlFor="SupplierID">
                            Supplier ID
                        </label>

                        <input
                            type="text"
                            id="SupplierID"
                            name="SupplierID"
                            value={SupplierID}
                            onChange={onChange}
                            className="update-supplier-input"
                            placeholder="Enter Supplier ID"
                            required
                        />

                    </div>


                    <div className="update-supplier-group">

                        <label htmlFor="SupplierAddress">
                            Supplier Address
                        </label>

                        <input
                            type="text"
                            id="SupplierAddress"
                            name="SupplierAddress"
                            value={SupplierAddress}
                            onChange={onChange}
                            className="update-supplier-input"
                            placeholder="Enter Supplier Address"
                            required
                        />

                    </div>


                    <div className="update-supplier-actions">

                        <button
                            type="submit"
                            className="update-supplier-button"
                            disabled={iseditSupplierLoading}
                        >
                            {iseditSupplierLoading
                                ? "Updating..."
                                : "Update Supplier"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}
