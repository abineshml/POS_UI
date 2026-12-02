import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getallbill } from "../Slice/billSlice";
import "../../src/App.css";

export default function ViewPage() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { billId } = useParams();

    const { bill } = useSelector((state) => state.bill);

    useEffect(() => {
        dispatch(getallbill());
    }, [dispatch]);

    
    const selectedBill = useMemo(() => {

        if (!Array.isArray(bill)) return [];

        return bill.filter(
            (item) => String(item.billId ?? item.billID) === String(billId)
        );

    }, [bill, billId]);

    
    const billInfo = selectedBill.length > 0
        ? selectedBill[0]
        : null;

    
    const handlePrint = () => {
        window.print();
    };

   
    const handleBack = () => {
        navigate("/Transaction1");
    };

    
    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

    };

    
    const totalQuantity = selectedBill.reduce(
        (total, item) => total + Number(item.totalQuantity || 0),
        0
    );

    return (

        <div className="common-page transaction-details-page">

           

            <div className="transaction-page-header">

                <div>

                    <h1 className="styleitem">
                        Transaction #{billId}
                    </h1>

                    <p className="transaction-subtitle">
                        View complete billing information
                    </p>

                </div>

                <div className="transaction-actions">

                    <button
                        type="button"
                        className="transaction-back-btn"
                        onClick={handleBack}
                    >
                        ← Back to Transactions
                    </button>

                    {billInfo && (

                        <button
                            type="button"
                            className="print-btn"
                            onClick={handlePrint}
                        >
                            🖨 Print Bill
                        </button>

                    )}

                </div>

            </div>


            {!billInfo ? (

                <div className="common-empty">

                    <h3>Bill Not Found</h3>

                    <p>
                        Unable to find the requested transaction.
                    </p>

                    <button
                        type="button"
                        className="common-add-btn"
                        onClick={handleBack}
                    >
                        Back to Transactions
                    </button>

                </div>

            ) : (

                <div className="print-area">

                    

                    <div className="receipt-header">

                        <h1>UTHIRA POS</h1>

                        <p>Sales Invoice</p>

                        <div className="receipt-divider"></div>

                    </div>


                    

                    <div className="transaction-info-card">

                        <div className="transaction-card-header">

                            <h3>Bill Information</h3>

                            <span className="completed-badge">
                                Completed
                            </span>

                        </div>

                        <div className="transaction-info-grid">

                            <div className="transaction-info-item">

                                <span>Bill Number</span>

                                <h3>#{billId}</h3>

                            </div>

                            <div className="transaction-info-item">

                                <span>Customer Phone Number</span>

                                <h3>
                                    {billInfo.phoneNumber || "-"}
                                </h3>

                            </div>

                            <div className="transaction-info-item">

                                <span>Bill Date</span>

                                <h3>
                                    {formatDate(billInfo.billDate)}
                                </h3>

                            </div>

                            <div className="transaction-info-item">

                                <span>Grand Total</span>

                                <h2 className="transaction-grand-total">
                                    ₹ {Number(billInfo.grandTotal || 0).toFixed(2)}
                                </h2>

                            </div>

                        </div>

                    </div>


                    

                    <div className="transaction-items-card">

                        <div className="transaction-card-header">

                            <h3>Purchased Items</h3>

                            <span className="items-badge">
                                {selectedBill.length} Items
                            </span>

                        </div>


                        <div className="transaction-table-wrapper">

                            <table className="transaction-table">

                                <thead>

                                    <tr>
                                        <th>S.No</th>
                                        <th>Item Code</th>
                                        <th>Item Name</th>
                                        <th>Unit Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {selectedBill.map((item, index) => (

                                        <tr key={item.id || index}>

                                            <td>{index + 1}</td>

                                            <td>{item.itemCode}</td>

                                            <td>{item.itemName}</td>

                                            <td>
                                                ₹ {Number(item.oneUnitPrice || 0).toFixed(2)}
                                            </td>

                                            <td>
                                                {item.totalQuantity}
                                            </td>

                                            <td className="table-total">
                                                ₹ {Number(item.total || 0).toFixed(2)}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>


                    

                    <div className="transaction-summary">

                        <div className="summary-row">

                            <span>Total Items</span>

                            <strong>
                                {selectedBill.length}
                            </strong>

                        </div>

                        <div className="summary-row">

                            <span>Total Quantity</span>

                            <strong>
                                {totalQuantity}
                            </strong>

                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row summary-grand-total">

                            <span>Grand Total</span>

                            <strong>
                                ₹ {Number(billInfo.grandTotal || 0).toFixed(2)}
                            </strong>

                        </div>

                    </div>


                    

                    <div className="receipt-footer">

                        <div className="receipt-divider"></div>

                        <h3>Thank You For Your Purchase!</h3>

                        <p>
                            Visit Again
                        </p>

                        <small>
                            Generated by UTHIRA POS
                        </small>

                    </div>

                </div>

            )}

        </div>

    );

}