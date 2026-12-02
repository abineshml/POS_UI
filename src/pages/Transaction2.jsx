
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerbill, getallbill } from "../Slice/billSlice";
import { getallitem } from "../Slice/ItemSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Transaction2() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { Item = [] } = useSelector((state) => state.Items);
    const { isregisterSuccess } = useSelector((state) => state.bill);

    const [grandTotal, setGrandTotal] = useState(0);

    const [header, setHeader] = useState({
        billDate: new Date().toISOString().split("T")[0],
        phoneNumber: ""
    });

    const [Items, setItems] = useState([]);

    const [item, setItem] = useState({
        itemCode: "",
        itemName: "",
        oneUnitPrice: "",
        totalQuantity: "",
        total: ""
    });


   

    useEffect(() => {

        dispatch(getallitem());
        dispatch(getallbill());

    }, [dispatch]);


   

    const handleHeaderChange = (e) => {

        const { name, value } = e.target;

        setHeader((prev) => ({
            ...prev,
            [name]: value
        }));

    };


   

    const handleItemChange = (e) => {

        const { name, value } = e.target;

        if (name === "itemCode") {

            const selectedItem = Item.find(
                (x) => String(x.ItemCode) === value
            );

            if (!selectedItem) {

                setItem({
                    itemCode: "",
                    itemName: "",
                    oneUnitPrice: "",
                    totalQuantity: "",
                    total: ""
                });

                return;
            }

           
            const price =
                selectedItem.ItemPrice ??
                selectedItem.UnitPrice ??
                selectedItem.Price ??
                selectedItem.itemPrice ??
                "";

            setItem({
                itemCode: selectedItem.ItemCode || "",
                itemName: selectedItem.ItemName || "",
                oneUnitPrice: price,
                totalQuantity: "",
                total: ""
            });

        }

        else if (name === "totalQuantity") {

            const quantity = value;
            const price = Number(item.oneUnitPrice);

            const total =
                quantity === "" || Number(quantity) <= 0
                    ? ""
                    : Number(quantity) * price;

            setItem((prev) => ({
                ...prev,
                totalQuantity: quantity,
                total: total
            }));

        }

    };


    // RESET ITEM

    const resetBill = () => {

        setItem({
            itemCode: "",
            itemName: "",
            oneUnitPrice: "",
            totalQuantity: "",
            total: ""
        });

    };


   

    const addItem = () => {

        if (!item.itemName) {

            toast.error("Please select an item");
            return;

        }

        if (
            item.totalQuantity === "" ||
            Number(item.totalQuantity) <= 0
        ) {

            toast.error("Please enter a valid quantity");
            return;

        }

        const itemTotal = Number(item.total);

        const newItem = {

            itemCode: item.itemCode,
            itemName: item.itemName,
            oneUnitPrice: Number(item.oneUnitPrice),
            totalQuantity: Number(item.totalQuantity),
            total: itemTotal

        };

        setItems((prevItems) => [
            ...prevItems,
            newItem
        ]);

        setGrandTotal((prevTotal) =>
            prevTotal + itemTotal
        );

        resetBill();

        toast.success("Item added successfully");

    };


    

    const removeItem = (index) => {

        const selectedItem = Items[index];

        setItems((prevItems) =>
            prevItems.filter((_, i) => i !== index)
        );

        setGrandTotal((prevTotal) =>
            prevTotal - Number(selectedItem.total)
        );

        toast.success("Item removed successfully");

    };


   

    const submitBill = async (e) => {

        e.preventDefault();

        if (!header.phoneNumber.trim()) {

            toast.error("Please enter phone number");
            return;

        }

        if (!/^\d{10}$/.test(header.phoneNumber)) {

            toast.error("Please enter a valid 10 digit phone number");
            return;

        }

        if (Items.length === 0) {

            toast.error("Please add at least one item");
            return;

        }

        const billData = {

            ...header,
            items: Items,
            grandTotal: grandTotal

        };

        try {

            await dispatch(registerbill(billData)).unwrap();

            toast.success("Bill registered successfully");

            dispatch(getallbill());

            navigate("/Transaction1");

        }

        catch (error) {

            toast.error(
                error?.message ||
                error ||
                "Failed to register bill"
            );

        }

    };


    

    const completeBill = () => {

        navigate("/Transaction1");

    };


    return (

        <div className="container mt-4">

            <button
                type="button"
                className="btn btn-outline-secondary mb-3"
                onClick={() => navigate("/Transaction1")}
            >

                <i className="bi bi-arrow-left"></i> Back

            </button>


            <h1 className="styleitem">
                Billing
            </h1>


            <form onSubmit={submitBill}>


               

                <div className="card mb-4">

                    <div className="card-header">

                        <h5 className="mb-0">
                            Bill Details
                        </h5>

                    </div>


                    <div className="card-body">

                        <div className="row g-3">


                            <div className="col-md-4">

                                <label className="form-label">
                                    Bill Date
                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="billDate"
                                    value={header.billDate}
                                    onChange={handleHeaderChange}
                                    required
                                />

                            </div>


                            <div className="col-md-4">

                                <label className="form-label">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    className="form-control"
                                    name="phoneNumber"
                                    placeholder="Enter 10 digit phone number"
                                    maxLength="10"
                                    value={header.phoneNumber}
                                    onChange={handleHeaderChange}
                                    required
                                />

                            </div>


                            <div className="col-md-4 d-flex align-items-end">

                                <button
                                    type="button"
                                    className="btn btn-success w-100"
                                    data-bs-toggle="modal"
                                    data-bs-target="#addBillingModal"
                                >

                                    <i className="bi bi-plus-circle me-2"></i>
                                    Add Item

                                </button>

                            </div>


                        </div>

                    </div>

                </div>



                

                <div
                    className="modal fade"
                    id="addBillingModal"
                    tabIndex="-1"
                    aria-labelledby="addBillingModalLabel"
                    aria-hidden="true"
                >

                    <div className="modal-dialog modal-dialog-centered">

                        <div className="modal-content">


                            <div className="modal-header">

                                <h5
                                    className="modal-title"
                                    id="addBillingModalLabel"
                                >
                                    Add Billing Item
                                </h5>


                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    onClick={resetBill}
                                ></button>

                            </div>



                            <div className="modal-body">


                               

                                <div className="mb-3">

                                    <label className="form-label">
                                        Item Name
                                    </label>

                                    <select
                                        name="itemCode"
                                        className="form-select"
                                        value={item.itemCode}
                                        onChange={handleItemChange}
                                    >

                                        <option value="">
                                            Select Item Name
                                        </option>


                                        {Item.map((x) => (

                                            <option
                                                key={x.ItemID}
                                                value={x.ItemCode}
                                            >
                                                {x.ItemName}
                                            </option>

                                        ))}


                                    </select>

                                </div>



                               

                                <div className="mb-3">

                                    <label className="form-label">
                                        Item Code
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={item.itemCode}
                                        placeholder="Item Code"
                                        readOnly
                                    />

                                </div>



                               

                                <div className="mb-3">

                                    <label className="form-label">
                                        One Unit Price
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={item.oneUnitPrice}
                                        placeholder="Unit Price"
                                        readOnly
                                    />

                                </div>



                              

                                <div className="mb-3">

                                    <label className="form-label">
                                        Total Quantity
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="totalQuantity"
                                        placeholder="Enter quantity"
                                        min="1"
                                        value={item.totalQuantity}
                                        onChange={handleItemChange}
                                    />

                                </div>



                               

                                <div className="mb-3">

                                    <label className="form-label">
                                        Total Amount
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        value={item.total}
                                        placeholder="Total Amount"
                                        readOnly
                                    />

                                </div>


                            </div>



                            

                            <div className="modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                    onClick={resetBill}
                                >
                                    Close
                                </button>


                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={addItem}
                                    data-bs-dismiss={
                                        item.itemName &&
                                        item.totalQuantity !== "" &&
                                        Number(item.totalQuantity) > 0 &&
                                        Number(item.oneUnitPrice) > 0
                                            ? "modal"
                                            : undefined
                                    }
                                >
                                    Add Item
                                </button>

                            </div>


                        </div>

                    </div>

                </div>



               

                <div className="card mb-4">

                    <div className="card-header d-flex justify-content-between align-items-center">

                        <h5 className="mb-0">
                            Billing Items
                        </h5>

                        <span className="badge bg-primary">
                            {Items.length} Items
                        </span>

                    </div>


                    <div className="card-body">

                        <div className="table-responsive">

                            <table className="table table-striped table-hover align-middle">

                                <thead>

                                    <tr>

                                        <th>#</th>
                                        <th>Item Code</th>
                                        <th>Item Name</th>
                                        <th>Unit Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th>Action</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {Items.length > 0 ? (

                                        Items.map((x, index) => (

                                            <tr key={index}>

                                                <td>
                                                    {index + 1}
                                                </td>

                                                <td>
                                                    {x.itemCode}
                                                </td>

                                                <td>
                                                    {x.itemName}
                                                </td>

                                                <td>
                                                    ₹{x.oneUnitPrice}
                                                </td>

                                                <td>
                                                    {x.totalQuantity}
                                                </td>

                                                <td>
                                                    ₹{x.total}
                                                </td>

                                                <td>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => removeItem(index)}
                                                        title="Remove Item"
                                                    >

                                                        <i className="bi bi-trash"></i>

                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="7"
                                                className="text-center text-muted py-4"
                                            >
                                                No items added yet
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>



               

                <div className="card mb-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                            <h5 className="mb-0">
                                Total Items: {Items.length}
                            </h5>

                            <h4 className="mb-0 text-success">
                                Grand Total: ₹{grandTotal.toFixed(2)}
                            </h4>

                        </div>

                    </div>

                </div>



              

                <div className="d-flex justify-content-end flex-wrap gap-3 mb-4">

                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={completeBill}
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        className="btn btn-success"
                        disabled={Items.length === 0}
                    >

                        <i className="bi bi-check-circle me-2"></i>
                        Submit Bill

                    </button>

                </div>


            </form>

        </div>

    );

}
