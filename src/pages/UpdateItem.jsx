import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
    getItemByName,
    edititem,
    resetUpdateItem
} from "../Slice/ItemSlice";

import { toast } from "react-toastify";

export default function UpdateItem() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        selectedItem,
        isedititemSuccess,
        UpdateMessage
    } = useSelector((state) => state.Items);

    const { ItemName: name } = useParams();

    const [formData, setFormData] = useState({
        ItemCode: "",
        ItemName: "",
        ItemPrice: "",
        MinimumQuantity: "",
        ItemUnit: ""
    });

    const {
        ItemCode,
        ItemName,
        ItemPrice,
        MinimumQuantity,
        ItemUnit
    } = formData;


   

    useEffect(() => {
        dispatch(getItemByName(name));
    }, [dispatch, name]);


    

    useEffect(() => {

        if (selectedItem) {

            setFormData({
                ItemCode: selectedItem.ItemCode || "",
                ItemName: selectedItem.ItemName || "",
                ItemPrice: selectedItem.ItemPrice || "",
                MinimumQuantity: selectedItem.MinimumQuantity || "",
                ItemUnit: selectedItem.ItemUnit || ""
            });

        }

    }, [selectedItem]);


   

    const onChange = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));

    };


    

    useEffect(() => {

        if (isedititemSuccess && UpdateMessage) {

            toast.success(UpdateMessage);

            dispatch(resetUpdateItem());

            navigate("/ItemRegister");

        }

    }, [isedititemSuccess, UpdateMessage, dispatch, navigate]);


    

    const onSubmit = (e) => {

        e.preventDefault();

        dispatch(
            edititem({
                ItemCode,
                ItemName,
                ItemPrice,
                MinimumQuantity,
                ItemUnit
            })
        );

    };


    return (

        <div className="update-item-page">

            <div className="update-item-container">

                <h3 className="update-item-title">
                    Update Item
                </h3>


                <form onSubmit={onSubmit}>

                    

                    <div className="update-item-group">

                        <label htmlFor="ItemName">
                            Item Name
                        </label>

                        <input
                            type="text"
                            id="ItemName"
                            name="ItemName"
                            value={ItemName}
                            disabled
                            className="update-item-input"
                            placeholder="Enter Item Name"
                        />

                    </div>


                    

                    <div className="update-item-group">

                        <label htmlFor="ItemCode">
                            Item Code
                        </label>

                        <input
                            type="text"
                            id="ItemCode"
                            name="ItemCode"
                            value={ItemCode}
                            onChange={onChange}
                            className="update-item-input"
                            placeholder="Enter Item Code"
                            required
                        />

                    </div>


                   

                    <div className="update-item-group">

                        <label htmlFor="ItemPrice">
                            Item Price
                        </label>

                        <input
                            type="number"
                            id="ItemPrice"
                            name="ItemPrice"
                            value={ItemPrice}
                            onChange={onChange}
                            className="update-item-input"
                            placeholder="Enter Item Price"
                            min="0"
                            required
                        />

                    </div>


                    

                    <div className="update-item-group">

                        <label htmlFor="MinimumQuantity">
                            Minimum Quantity
                        </label>

                        <input
                            type="number"
                            id="MinimumQuantity"
                            name="MinimumQuantity"
                            value={MinimumQuantity}
                            onChange={onChange}
                            className="update-item-input"
                            placeholder="Enter Minimum Quantity"
                            min="0"
                            required
                        />

                    </div>


                   

                    <div className="update-item-group">

                        <label htmlFor="ItemUnit">
                            Item Unit
                        </label>

                        <input
                            type="text"
                            id="ItemUnit"
                            name="ItemUnit"
                            value={ItemUnit}
                            onChange={onChange}
                            className="update-item-input"
                            placeholder="Enter Item Unit"
                            required
                        />

                    </div>


                    

                    <div className="update-item-actions">

                        <button
                            type="submit"
                            className="update-item-button"
                        >
                            Update Item
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}