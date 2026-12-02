import { configureStore } from "@reduxjs/toolkit";
import  SupplierSlice from"../Slice/SupplierSlice";
import  ItemSlice  from "../Slice/ItemSlice";
import PurchaseSlice from "../Slice/PurchaseSlice";
import billSlice from "../Slice/billSlice"
import  stocksslice  from "../Slice/stocksslice";
import loginSlice from "../Slice/LoginSlice";

const store = configureStore({
    reducer:{
        Items:ItemSlice,
        Supplier:SupplierSlice,
        Purchase:PurchaseSlice,
        bill:billSlice,
        stocks : stocksslice,
        Login:loginSlice
        
    }
})

export default store