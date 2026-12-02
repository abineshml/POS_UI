// import { useEffect, useState } from "react"
// import { useDispatch, useSelector } from "react-redux"
// import { addBill, getBill } from "../../slice/billSlice"
// import { getAllItem } from "../../slice/itemSlice";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "react-toastify";

// export default function NewBilling() {
//     // const dispatch = useDispatch();
//     // const Navigate = useNavigate();
//     // const { nextBillId } = useParams();
//     // console.log(nextBillId)
//     // const { item: itemData } = useSelector((state) => state.item);
//     // const { bill } = useSelector((state) => state.bill)
//     // console.log('bills: ', bill)

//     // const [grandTotal, setGrandTotal] = useState(0);

//     // const [header, setHeader] = useState({
//     //     billId: "",
//     //     billDate: new Date().toISOString().split("T")[0],
//     //     phoneNumber: ""
//     // })

//     // const [items, setItems] = useState([]);

//     // const [item, setItem] = useState({
//     //     itemCode: "",
//     //     itemName: "",
//     //     oneUnitPrice: "",
//     //     totalQuantity: "",
//     //     total: ""
//     // })

//     // const handleHeaderChange = (e) => {
//     //     setHeader({
//     //         ...header,
//     //         [e.target.name]: e.target.value,
//     //     });
//     // };

//     // const handleItemChange = (e) => {
//     //     const { name, value } = e.target;

//     //     if (name === "itemName") {
//     //         const selected = itemData.find((Item) => Item.itemName === value);

//     //         setItem({
//     //             ...item,
//     //             itemName: value,
//     //             itemCode: selected?.itemCode || "",
//     //             oneUnitPrice: selected?.itemPrice || ""
//     //         });
//     //     } else if (name === "totalQuantity") {
//     //         const quantity = Number(value);
//     //         const price = Number(item.oneUnitPrice);

//     //         const total = quantity * price;
//     //         setItem({
//     //             ...item,
//     //             totalQuantity: value,
//     //             total: total
//     //         });
//     //     } else {
//     //         setItem({
//     //             ...item,
//     //             [name]: value,
//     //         });
//     //     }
//     // }

//     // const addItem = () => {
//     //     if (!item.itemName || !item.oneUnitPrice || !item.totalQuantity || !item.total) {
//     //         alert("Enter All Item Details")
//     //         return;
//     //     }
//     //     const itemTotal = Number(item.total);
//     //     setItems((prevItems) => [
//     //         ...prevItems,
//     //         {
//     //             itemCode: item.itemCode,
//     //             itemName: item.itemName,
//     //             oneUnitPrice: Number(item.oneUnitPrice),
//     //             totalQuantity: Number(item.totalQuantity),
//     //             total: Number(item.total),
//     //         },
//     //     ]);
//     //     setGrandTotal((prevTotal) => prevTotal + itemTotal);
//     //     setItem({
//     //         itemCode: "",
//     //         itemName: "",
//     //         oneUnitPrice: "",
//     //         totalQuantity: "",
//     //         total: "",
//     //     });
//     // };

//     // const resetBill = () => {
//     //     setItem({
//     //         itemCode: "",
//     //         itemName: "",
//     //         oneUnitPrice: "",
//     //         totalQuantity: "",
//     //         total: "",
//     //     });
//     // }

//     // const submitBill = async (e) => {
//     //     e.preventDefault();
//     //     const bill = {
//     //         ...header,
//     //         items: items,
//     //         grandTotal: grandTotal
//     //     }
//     //     if (!header.phoneNumber.trim()) {
//     //         toast.error("Please enter phone number");
//     //         return;
//     //     }

//     //     if (!/^\d{10}$/.test(header.phoneNumber)) {
//     //         toast.error("Please enter a valid 10 digit phone number");
//     //         return;
//     //     }

//     //     try {
//     //         await dispatch(addBill(bill)).unwrap();
//     //         dispatch(getBill())
//     //         Navigate('/Transactions')
//     //     } catch (error) {
//     //         toast.error(error?.message || "Failed");
//     //     }
//     // }


//     // useEffect(() => {
//     //     dispatch(getBill())
//     // }, [dispatch])


//     // useEffect(() => {
//     //     dispatch(getAllItem())
//     // }, [dispatch])


//     return (
//         <>
//             <div className="container mt-4">
//                 <i
//                     className="bi bi-arrow-left-circle-fill"
//                     onClick={() => Navigate("/Transactions")}
//                     style={{ cursor: "pointer" }}
//                 ></i>
//                 <h3>Billing</h3>
//                 <form onSubmit={submitBill}>
//                     <div className="row">

//                         <div className="col-md-3">
//                             <label>Bill Id</label>
//                             <input className="form-control" name="billId" value={header.billId} onChange={handleHeaderChange} />
//                         </div>

//                         <div className="col-md-3">
//                             <label>Date</label>
//                             <input type="date" className="form-control" name="billDate" value={header.billDate} onChange={handleHeaderChange} />
//                         </div>

//                         <div className="col-md-3">
//                             <label>Phone Number</label>
//                             <input className="form-control" name="phoneNumber" value={header.phoneNumber} onChange={handleHeaderChange} />
//                         </div>
//                         <div className="col-md-3">
//                             <button type="button" className="btn btn-success" style={{ cursor: "pointer" }} data-bs-toggle="modal" data-bs-target="#addBillingModal">Add Item</button>
//                         </div>
//                     </div>
//                     <hr />

//                     <div
//                         className="modal fade"
//                         id="addBillingModal"
//                         tabIndex="-1"
//                         aria-labelledby="addBillingModalLabel"
//                         aria-hidden="true"
//                     >
//                         <div className="modal-dialog">
//                             <div className="modal-content">

//                                 <div className="modal-header">
//                                     <h5 className="modal-title" id="addBillingModalLabel">
//                                         Add Billing
//                                     </h5>
//                                     <button
//                                         type="button"
//                                         className="btn-close"
//                                         data-bs-dismiss="modal"
//                                         onClick={resetBill}
//                                     ></button>
//                                 </div>

//                                 <div className="modal-body">

//                                     <div className="mb-3">
//                                         <label className="form-label">Item Code</label>
//                                         <input type="text" className="form-control" disabled name="itemCode" placeholder="Enter Item Code" value={item.itemCode} onChange={handleItemChange} />
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label">Item Name</label>
//                                         <select
//                                             name="itemName"
//                                             className="form-select"
//                                             value={item.itemName}
//                                             onChange={handleItemChange}
//                                         >
//                                             <option value="">-- Select Item name --</option>

//                                             {itemData.map((item) => (
//                                                 <option key={item.itemName} value={item.itemName}>
//                                                     {item.itemName}
//                                                 </option>
//                                             ))}
//                                         </select>
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label">1 Unit Price</label>
//                                         <input type="text" className="form-control" name="oneUnitPrice" placeholder="Enter oneUnit Price" value={item.oneUnitPrice} onChange={handleItemChange} />
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label">Total Quantity</label>
//                                         <input type="text" className="form-control" name="totalQuantity" placeholder="Enter total quantity" value={item.totalQuantity} onChange={handleItemChange} />
//                                     </div>

//                                     <div className="mb-3">
//                                         <label className="form-label">Total</label>
//                                         <input type="text" className="form-control" name="total" placeholder="Enter Price" value={item.total} onChange={handleItemChange} />
//                                     </div>

//                                 </div>

//                                 <div className="modal-footer">
//                                     <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" onClick={resetBill}> Close</button>

//                                     <button
//                                         type="button"
//                                         className="btn btn-success"
//                                         onClick={addItem}
//                                         data-bs-dismiss="modal" > Add Bill</button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <br />

//                     <table className="table table-bordered">
//                         <thead>
//                             <tr>
//                                 <th>#</th>
//                                 <th>Item Code</th>
//                                 <th>Item Name</th>
//                                 <th>1 unit price</th>
//                                 <th>Total Quantity</th>
//                                 <th>Total</th>
//                             </tr>
//                         </thead>

//                         <tbody>

//                             {items.map((x, index) => (
//                                 <tr key={index}>
//                                     <td>{index + 1}</td>
//                                     <td>{x.itemCode}</td>
//                                     <td>{x.itemName}</td>
//                                     <td>{x.oneUnitPrice}</td>
//                                     <td>{x.totalQuantity}</td>
//                                     <td>{x.total}</td>
//                                 </tr>
//                             ))}

//                         </tbody>
//                     </table>
//                     <h3>Grand Total:₹{grandTotal}</h3>
//                     <button className="btn btn-success me-5">
//                         Submit Bill
//                     </button>
//                     <button type="button" className="btn btn-danger" onClick={() => Navigate("/Transactions")}
//                         style={{ cursor: "pointer" }}> Complete
//                     </button>
//                 </form>
//             </div>
//         </>
//     )
// }